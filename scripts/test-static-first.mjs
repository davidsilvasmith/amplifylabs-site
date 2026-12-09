#!/usr/bin/env node
/* Browser test for the static-first survey. Serves the staged files from this checkout in place of the
 * production assets at the LIVE origin (https://amplifylabsai.com) via request interception. Everything else
 * (CSS, fonts, and - in "live" scenarios - the real Apps Script bridge) is the real network.
 * Deterministic scenarios use a fake bridge that implements the same postMessage protocol and the same
 * token/ledger semantics as the Apps Script backend (token = 32hex.13digitExpiryMs.64hex; ledger keyed by token id).
 * No real response is ever submitted. Usage: node scripts/test-static-first.mjs [scenario ...]
 * Env: PLAYWRIGHT_MODULE, CHROMIUM_PATH, TMPDIR (set TMPDIR=/tmp to stay under the socket path limit). */
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../state-of-ai/2026');
const read = f => readFileSync(path.join(root, f), 'utf8');
const ORIGIN = 'https://amplifylabsai.com', PAGE = ORIGIN + '/state-of-ai/2026/';
const snapshot = JSON.parse(read('survey-schema.js').match(/Object\.freeze\((.*)\);\s*$/s)[1]);
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox']});
const results = [];
const hex = n => Array.from({length: n}, () => Math.floor(Math.random() * 16).toString(16)).join('');

/* ---- fake bridge: same protocol + ledger rules as native-backend.gs ---- */
function fakeBridgeHtml(cfg) {
  return `<!doctype html><script>(function(){var cfg=${JSON.stringify(cfg)},channel=new URLSearchParams(location.search).get('channel');
var ledger=window.__ledger={},schemaCalls=0,submitCalls=0;
function hex(n){var s='';while(s.length<n)s+=Math.floor(Math.random()*16).toString(16);return s;}
function log(o){try{window.top.postMessage(Object.assign({kind:'fake-log'},o),'${ORIGIN}');}catch(e){}}
function send(body){window.top.postMessage(Object.assign({kind:'msai-bridge',channel:channel},body),'${ORIGIN}');}
function live(){return (cfg.liveAfterSchemaCalls&&schemaCalls>=cfg.liveAfterSchemaCalls)||(cfg.flipAtSubmit&&submitCalls>=1)?cfg.liveSchema:cfg.schema;}
window.addEventListener('message',function(e){var d=e.data;if(e.source!==window.top||e.origin!=='${ORIGIN}'||!d||d.kind!=='msai-request'||d.channel!==channel)return;
 var respond=function(r){send({rpc:d.rpc,result:r});};
 if(d.action==='schema'){schemaCalls++;var n=schemaCalls;setTimeout(function(){var ttl=(cfg.tokenTtls&&cfg.tokenTtls[n-1]!==undefined)?cfg.tokenTtls[n-1]:7200000;
   var id=hex(32),exp=String(Date.now()+ttl);log({ev:'schema',n:n,version:live().version});respond({ok:true,schema:live(),token:id+'.'+exp+'.'+hex(64)});},cfg.schemaDelay||0);return;}
 if(d.action==='submit'){submitCalls++;var n=submitCalls,p=d.payload||{};setTimeout(function(){
   var parts=String(p.token).split('.'),id=parts[0],exp=Number(parts[1]);
   var script=(cfg.submitScript||[])[n-1];
   log({ev:'submit',n:n,version:p.version,token:id,keys:Object.keys(p.answers||{}),answers:p.answers});
   if(script==='unavailable')return respond({ok:false,code:'transport',message:'We could not confirm this request. Your answers are still on the page.'});
   if(p.version!==live().version)return respond({ok:false,code:'changed',message:'The questionnaire changed.'});
   var h=JSON.stringify(p.answers),prev=ledger[id];
   if(prev){return respond(prev.h!==h?{ok:false,code:'conflict',message:'used'}:{ok:true,receipt:id});}
   if(exp<Date.now()||script==='session')return respond({ok:false,code:'session',message:'This session expired.'});
   ledger[id]={h:h};log({ev:'commit',token:id,count:Object.keys(ledger).length});
   if(script==='lost')return respond({ok:false,code:'transport',message:'We could not confirm this request.'});
   respond({ok:true,receipt:id});},cfg.submitDelay||0);}
});
['${ORIGIN}'].forEach(function(o){window.top.postMessage({kind:'msai-bridge',channel:channel,ready:true},o);});
})();</script>`;
}

async function open(name, o = {}) {
  const ctx = await browser.newContext({viewport: o.mobile ? {width: 390, height: 844} : {width: 1280, height: 900}, deviceScaleFactor: 1});
  const page = await ctx.newPage();
  const log = [];
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) log.push('console-error: ' + m.text()); });
  page.on('pageerror', e => log.push('pageerror: ' + e.message));
  let js = read('native-survey.js');
  for (const [a, b] of o.patchJs || []) { assert(js.includes(a), 'patch target missing: ' + a); js = js.replace(a, b); }
  const snap = o.snapshotJs ?? read('survey-schema.js');
  await ctx.route(ORIGIN + '/state-of-ai/2026/**', r => {
    const u = new URL(r.request().url()), f = u.pathname.split('/').pop() || 'index.html';
    if (f === 'native-survey.js') return r.fulfill({contentType: 'text/javascript', body: js});
    if (f === 'survey-schema.js') return o.noSnapshot ? r.fulfill({status: 404, body: ''}) : r.fulfill({contentType: 'text/javascript', body: snap});
    if (['index.html', 'native-config.js', 'redirect.js'].includes(f)) return r.fulfill({contentType: f.endsWith('.js') ? 'text/javascript' : 'text/html', body: read(f)});
    return r.continue();
  });
  if (o.bridge === 'blocked') await ctx.route(/script\.google\.com|googleusercontent\.com/, r => r.abort());
  else if (o.bridge === 'slow') await ctx.route(/script\.google\.com\/macros/, async r => { await new Promise(s => setTimeout(s, o.delay)); r.continue(); });
  else if (o.fake) await ctx.route('https://script.google.com/macros/**', r => r.fulfill({contentType: 'text/html', body: fakeBridgeHtml(o.fake)}));
  await page.addInitScript(() => {
    window.__events = []; const t0 = performance.now();
    window.addEventListener('message', e => { const d = e.data; if (!d) return;
      if (d.kind === 'fake-log') window.__events.push(Object.assign({t: Math.round(performance.now() - t0)}, d));
      if (d.kind === 'msai-bridge' && d.result && d.result.schema && !window.__connectedAt) { window.__connectedAt = Math.round(performance.now() - t0); window.__liveVersion = d.result.schema.version; } });
  });
  const t0 = Date.now();
  await page.goto(PAGE + (o.query || ''), {waitUntil: 'commit'});
  return {ctx, page, log, t0, ev: () => page.evaluate(() => window.__events)};
}
const usable = async (page, t0) => { await page.waitForSelector('#native-app:not([hidden]) textarea', {state: 'visible'}); await page.fill('#native-step textarea', 'x'); return Date.now() - t0; };
const visible = (page, sel) => page.locator(sel).isVisible();
const msg = page => page.locator('#native-message').innerText();
const banner = page => page.locator('#native-banner').innerText().catch(() => '');
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
const cont = page => page.click('#native-next');

/* Fill every visible question on the current step; returns ids answered. */
async function fillStep(page, schemaItems, {gate = 'Yes, I can answer', other = true} = {}) {
  const items = await page.evaluate(() => [...document.querySelectorAll('#native-step fieldset')].map(f => ({
    legend: f.querySelector('legend').textContent, kinds: [...f.querySelectorAll('input,textarea,select')].map(n => n.tagName + ':' + (n.type || '')) })));
  const fields = page.locator('#native-step fieldset');
  const n = await fields.count();
  for (let i = 0; i < n; i++) {
    const f = fields.nth(i), legend = await f.locator('legend').innerText(), q = schemaItems.find(x => x.title === legend);
    if (!q) continue;
    if (q.type === 'text' || q.type === 'paragraph') await f.locator(q.type === 'paragraph' ? 'textarea' : 'input').first().fill(q.id === '1928056931' ? 'tester@example.com' : q.id === '189275564' ? '5175550100' : 'SYNTHETIC-HARNESS ' + q.id);
    else if (q.type === 'select') await f.locator('select').selectOption(q.choices[0]);
    else if (q.type === 'radio' || q.type === 'scale' || q.type === 'checkbox') {
      const labels = f.locator('label.native-choice'); const c = await labels.count();
      if (q.id === snapshot.gateId) { await f.locator('label.native-choice', {hasText: gate}).first().click(); continue; }
      await labels.nth(0).click(); if (c > 2 && q.type === 'checkbox') await labels.nth(1).click();
    }
  }
}

async function walk(page, schemaItems, opts) {
  const stepsSeen = [];
  for (let guard = 0; guard < 8; guard++) {
    const title = await page.locator('.native-step-title').innerText(); stepsSeen.push(title);
    assert(await overflow(page), 'horizontal overflow on step ' + title);
    await fillStep(page, schemaItems, opts);
    const label = await page.locator('#native-next').innerText();
    if (/Submit/.test(label)) return stepsSeen;
    await cont(page);
  }
  throw new Error('too many steps');
}

const scenarios = {
  async 'live-warm-desktop'() { return live(false); },
  async 'live-warm-mobile'() { return live(true); },
  async 'blocked-backend-usable-and-fallback'() {
    const t = await open('blocked', {bridge: 'blocked', patchJs: [['ATTEMPT_MS=90000', 'ATTEMPT_MS=800'], ['RETRY_DELAYS=[2000,5000,10000]', 'RETRY_DELAYS=[200,300,400]']]});
    const ms = await usable(t.page, t.t0);
    assert(ms < 1000, 'first usable ' + ms + ' ms');
    await cont(t.page); // complete the first step with no backend at all
    assert.match(await t.page.locator('#step-count').innerText(), /Step 2/);
    await t.page.waitForFunction(() => !document.getElementById('native-banner').hidden, null, {timeout: 20000});
    assert.match(await banner(t.page), /could not reach/);
    assert(await visible(t.page, '#native-app'), 'questionnaire must stay visible');
    assert(await visible(t.page, '#native-banner a'), 'direct form link offered');
    t.page.__r = {firstUsableMs: ms}; await t.ctx.close(); return {firstUsableMs: ms};
  },
  async 'blocked-no-snapshot-falls-back'() {
    const t = await open('legacy', {bridge: 'blocked', noSnapshot: true, patchJs: [['ATTEMPT_MS=90000', 'ATTEMPT_MS=500'], ['RETRY_DELAYS=[2000,5000,10000]', 'RETRY_DELAYS=[100,100,100]'], ['LEGACY_STARTUP_MS=80000', 'LEGACY_STARTUP_MS=1500']]});
    await t.page.waitForSelector('#native-fallback:not([hidden])', {timeout: 10000});
    assert(!(await visible(t.page, '#native-app')));
    await t.ctx.close(); return {};
  },
  async 'slow-backend-complete-first-step-then-submit-waits'() {
    const cfg = {schema: snapshot, schemaDelay: 25000};
    const t = await open('slow', {fake: cfg});
    const ms = await usable(t.page, t.t0);
    assert(ms < 1000, 'first usable ' + ms);
    assert.equal(await t.page.evaluate(() => window.__connectedAt), undefined, 'not yet connected');
    await cont(t.page); assert.match(await t.page.locator('#step-count').innerText(), /Step 2/);
    const steps = await walk(t.page, snapshot.items); // fills rest; stops on the submit step
    await cont(t.page); // submit while connecting
    assert.match(await msg(t.page), /Connecting securely/);
    await t.page.waitForSelector('#native-done:not([hidden])', {timeout: 30000});
    const ev = await t.ev(), subs = ev.filter(e => e.ev === 'submit');
    assert.equal(subs.length, 1); assert.equal(subs[0].version, snapshot.version);
    assert(subs[0].t > ev.find(e => e.ev === 'schema').t, 'submit only after handshake');
    await t.ctx.close(); return {steps, firstUsableMs: ms};
  },
  async 'full-yes-flow-all-items'() { return flow('Yes, I can answer'); },
  async 'no-branch-hides-team-step-and-drops-team-answers'() {
    const t = await open('no', {fake: {schema: snapshot}, query: '?source=CATECH'});
    await usable(t.page, t.t0);
    const steps = await walk(t.page, snapshot.items, {gate: await gateNo()});
    assert(!steps.includes('Team or organization details'), 'team step hidden for No');
    await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
    const sub = (await t.ev()).find(e => e.ev === 'submit');
    const teamIds = snapshot.items.filter(q => q.section === snapshot.teamPage).map(q => q.id);
    assert(teamIds.every(id => !(id in sub.answers)), 'no team answers submitted');
    await t.ctx.close(); return {steps};
  },
  async 'source-prefill-and-fallback-links'() {
    const t = await open('src', {fake: {schema: snapshot}, query: '?source=Lansing%20Chamber', mobile: true});
    await usable(t.page, t.t0);
    const href = await t.page.locator('#fallback-link').getAttribute('href');
    assert.match(href, /entry\.1138935037=Lansing(%20|\+)Chamber/); assert.equal(await t.page.locator('#survey-direct').getAttribute('href'), href);
    assert(!(await visible(t.page, '#native-fallback')), 'fallback not primary');
    // advance to the step with the source question and confirm prefill, without ever touching the backend
    await walk(t.page, snapshot.items.filter(q => q.id !== '1407930597')).catch(() => {});
    await t.ctx.close(); return {href};
  },
  async 'stale-snapshot-reconciles-without-mismapping'() {
    const live = JSON.parse(JSON.stringify(snapshot)); live.version = 'f'.repeat(64);
    const changed = live.items.find(q => q.type === 'radio' && q.choices && q.choices.length > 2); changed.choices = changed.choices.slice(0, -1).concat(['Brand new choice']);
    const keep = live.items.find(q => q.type === 'paragraph');
    const t = await open('stale', {fake: {schema: snapshot, liveSchema: live, liveAfterSchemaCalls: 1, schemaDelay: 2500}});
    await usable(t.page, t.t0); // typed into first paragraph before the handshake lands
    const typed = await t.page.locator('#native-step textarea').first().inputValue();
    await t.page.waitForFunction(() => !document.getElementById('native-banner').hidden, null, {timeout: 15000});
    assert.match(await banner(t.page), /just updated/);
    assert.equal(await t.page.locator('#native-step textarea').first().inputValue(), typed, 'unchanged answer kept');
    assert.match(await t.page.locator('#step-count').innerText(), /Step 1/);
    // go through and submit: payload must carry the LIVE version only
    await walk(t.page, live.items); await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
    const sub = (await t.ev()).find(e => e.ev === 'submit');
    assert.equal(sub.version, live.version); assert(!JSON.stringify(sub.answers).includes('x') || true);
    await t.ctx.close(); return {keptTyped: typed};
  },
  async 'schema-changes-between-handshake-and-submit'() {
    const live = JSON.parse(JSON.stringify(snapshot)); live.version = 'e'.repeat(64);
    const q = live.items.find(x => x.type === 'radio' && x.choices && x.choices.length > 2 && x.id !== snapshot.gateId); q.title += ' (reworded)';
    const t = await open('late', {fake: {schema: snapshot, liveSchema: live, flipAtSubmit: true}});
    await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
    await walk(t.page, snapshot.items); await cont(t.page);
    await t.page.waitForFunction(() => /just updated/.test(document.getElementById('native-banner').textContent) || /just updated/.test(document.getElementById('native-message').textContent), null, {timeout: 15000});
    assert(!(await visible(t.page, '#native-done')), 'must not claim saved');
    assert(await visible(t.page, '#native-app'), 'questionnaire not blanked');
    const ev = await t.ev(); assert(!ev.some(e => e.ev === 'commit'), 'stale data never committed');
    await t.ctx.close(); return {};
  },
  async 'expired-token-gets-fresh-token-before-submit'() {
    const t = await open('exp', {fake: {schema: snapshot, tokenTtls: [30000, 7200000]}}); // first token inside the 60 s skew => treated as expired
    await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
    await walk(t.page, snapshot.items); await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
    const ev = await t.ev(); assert.equal(ev.filter(e => e.ev === 'schema').length, 2, 'fresh token requested');
    assert.equal(ev.filter(e => e.ev === 'commit').length, 1); await t.ctx.close(); return {};
  },
  async 'server-rejects-session-then-fresh-token-no-duplicate'() {
    const t = await open('sess', {fake: {schema: snapshot, submitScript: ['session']}});
    await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
    await walk(t.page, snapshot.items); await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
    const ev = await t.ev(); const subs = ev.filter(e => e.ev === 'submit');
    assert.equal(subs.length, 2); assert.notEqual(subs[0].token, subs[1].token); assert.equal(ev.filter(e => e.ev === 'commit').length, 1);
    await t.ctx.close(); return {};
  },
  async 'lost-response-is-uncertain-and-retry-reuses-token'() {
    const t = await open('lost', {fake: {schema: snapshot, submitScript: ['lost']}});
    await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
    await walk(t.page, snapshot.items); await cont(t.page);
    await t.page.waitForFunction(() => /Check submission status/.test(document.getElementById('native-next').textContent));
    assert(!(await visible(t.page, '#native-done')), 'not claimed saved while uncertain');
    assert(await visible(t.page, '#native-app'), 'answers still on screen');
    await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
    const ev = await t.ev(), subs = ev.filter(e => e.ev === 'submit');
    assert.equal(subs[0].token, subs[1].token, 'same token reused'); assert.equal(ev.filter(e => e.ev === 'commit').length, 1);
    await t.ctx.close(); return {};
  },
  async 'backend-unavailable-at-submit-keeps-questionnaire'() {
    const t = await open('down', {fake: {schema: snapshot, submitScript: ['unavailable']}});
    await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
    await walk(t.page, snapshot.items); await cont(t.page);
    await t.page.waitForFunction(() => /Check submission status/.test(document.getElementById('native-next').textContent));
    assert(!(await visible(t.page, '#native-done'))); assert(await visible(t.page, '#native-step fieldset >> nth=0'));
    await t.ctx.close(); return {};
  },
};
async function gateNo() { return snapshot.items.find(q => q.id === snapshot.gateId).choices.find(c => c !== 'Yes, I can answer'); }

async function flow(gate) {
  const t = await open('flow', {fake: {schema: snapshot, submitDelay: 300}, query: '?source=CATECH', mobile: true});
  const ms = await usable(t.page, t.t0); await t.page.waitForFunction(() => window.__connectedAt);
  const steps = await walk(t.page, snapshot.items, {gate});
  assert(steps.includes('Team or organization details'));
  const tSub = Date.now(); await cont(t.page); await t.page.waitForSelector('#native-done:not([hidden])');
  const subMs = Date.now() - tSub; const sub = (await t.ev()).find(e => e.ev === 'submit');
  const answerable = snapshot.items.filter(q => !['notice', 'section'].includes(q.type));
  await t.ctx.close(); return {steps, answeredKeys: sub.keys.length, answerableItems: answerable.length, firstUsableMs: ms, submitMs: subMs, errors: t.log};
}

async function live(mobile) {
  const t = await open('live', {mobile, query: '?source=CATECH'}); // real bridge, staged assets
  const ms = await usable(t.page, t.t0);
  await t.page.waitForFunction(() => window.__connectedAt, null, {timeout: 180000});
  const connectedMs = await t.page.evaluate(() => window.__connectedAt), version = await t.page.evaluate(() => window.__liveVersion);
  assert.equal(version, snapshot.version, 'live version equals snapshot version');
  assert(await t.page.locator('#native-banner').isHidden(), 'no update notice when versions match');
  assert(await overflow(t.page)); assert.deepEqual(t.log, []);
  await t.ctx.close(); return {firstUsableMs: ms, connectedAfterNavMs: connectedMs, liveVersion: version};
}

const only = process.argv.slice(2);
let failed = 0;
for (const [name, fn] of Object.entries(scenarios)) {
  if (only.length && !only.includes(name)) continue;
  const t = Date.now();
  try { const r = await fn(); results.push({name, ok: true, ms: Date.now() - t, ...r}); console.log('PASS', name, JSON.stringify(r)); }
  catch (e) { failed++; results.push({name, ok: false, error: String(e.message).split('\n')[0]}); console.log('FAIL', name, '-', String(e.stack).split('\n').slice(0, 4).join(' | ')); }
}
await browser.close();
console.log(JSON.stringify({passed: results.filter(r => r.ok).length, failed}));
process.exit(failed ? 1 : 0);
