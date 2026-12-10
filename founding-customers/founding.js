/* Founding Customer Program page controller & private waitlist bridge. */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const cfg = window.AMPLIFY_FOUNDING_CONFIG || {};
  const mode = ['waitlist_only', 'open', 'closed_cap'].includes(cfg.mode) ? cfg.mode : 'waitlist_only';
  const validStripeUrl = typeof cfg.checkoutUrl === 'string' && /^https:\/\/(?:buy|checkout)\.stripe\.com\/[A-Za-z0-9_/?=&.-]+$/.test(cfg.checkoutUrl);
  const checkoutLive = mode === 'open' && cfg.checkoutEnabled === true && validStripeUrl;
  const maxDeposits = Number.isInteger(cfg.maxTotalDeposits) && cfg.maxTotalDeposits > 0 ? cfg.maxTotalDeposits : 20;

  const statusEyebrow = $('fc-status-eyebrow');
  const statusTitle = $('fc-status-title');
  const statusBody = $('fc-status-body');
  const statusAction = $('fc-status-action');
  const statusMeta = $('fc-status-meta');
  const heroPrimaryCta = $('fc-hero-primary');

  if (checkoutLive) {
    statusEyebrow.textContent = 'Reservations open · ' + maxDeposits + ' total slots max';
    statusTitle.textContent = '$500 refundable priority deposit';
    statusBody.textContent = 'Reserve a place in the conditional January 2027 pilot across any edition. Deposits are capped at ' + maxDeposits + ' completed reservations total across all tiers combined.';
    statusAction.textContent = 'Reserve with $500 refundable deposit ↗';
    statusAction.href = cfg.checkoutUrl;
    statusAction.setAttribute('rel', 'noopener');
    statusMeta.textContent = 'Hosted by Stripe · No automatic balance charge or subscription · Or join the free waitlist below.';
    if (heroPrimaryCta) {
      heroPrimaryCta.textContent = 'Reserve $500 slot ↗';
      heroPrimaryCta.href = cfg.checkoutUrl;
      heroPrimaryCta.setAttribute('rel', 'noopener');
    }
  } else if (mode === 'closed_cap') {
    statusEyebrow.textContent = 'Reservations closed · Cap reached';
    statusTitle.textContent = 'All ' + maxDeposits + ' founding deposit slots are filled';
    statusBody.textContent = 'Paid reservations are currently closed after reaching the ' + maxDeposits + '-deposit limit. Join the free priority waitlist below so we can contact you by email or phone if slots open.';
    statusAction.textContent = 'Join the free priority waitlist ↓';
    statusAction.href = '#waitlist';
    statusMeta.textContent = 'Free priority waitlist open · No payment required · No obligation.';
  } else {
    statusEyebrow.textContent = 'Priority waitlist open · Deposits pending activation';
    statusTitle.textContent = 'Paid checkout is not active yet';
    statusBody.textContent = 'We are finalizing merchant verification and fulfillment readiness before activating the capped $500 refundable deposit link (' + maxDeposits + ' total slots). Join the free priority waitlist now to get first notice.';
    statusAction.textContent = 'Join the free priority waitlist ↓';
    statusAction.href = '#waitlist';
    statusMeta.textContent = 'No payment collected today · Priority email & phone follow-up only with your consent.';
  }

  document.querySelectorAll('[data-select-edition]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const edition = btn.getAttribute('data-select-edition');
      const select = $('wl-edition');
      if (select && edition) {
        select.value = edition;
      }
      const target = $('waitlist');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        $('wl-name')?.focus({ preventScroll: true });
      }
    });
  });

  const form = $('wl-form');
  const frame = $('wl-bridge');
  const submitBtn = $('wl-submit');
  const msgEl = $('wl-message');
  const connEl = $('wl-conn');
  const doneEl = $('wl-done');
  const doneReceipt = $('wl-receipt');

  if (!form || !frame) return;

  const allowedSources = ['direct', 'home', 'mobile-research', 'film', 'services', 'blog', 'qr', 'email', 'linkedin', 'x'];
  const rawSource = new URLSearchParams(location.search).get('source') || '';
  const source = allowedSources.includes(rawSource) ? rawSource : 'direct';

  const endpointValid = location.protocol === 'https:' && /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(cfg.waitlistEndpoint || '');
  const hasCrypto = !!(window.crypto && crypto.getRandomValues);

  const showMessage = (text, isError = false) => {
    msgEl.textContent = text;
    msgEl.classList.toggle('is-error', isError);
    msgEl.hidden = !text;
  };

  const setConn = (text) => {
    if (!connEl) return;
    connEl.textContent = text;
    connEl.hidden = !text;
  };

  const showUnavailable = () => {
    setConn('');
    showMessage('Online waitlist registration is temporarily unavailable here. Please email dave@amplifylabsai.com with your name, phone number, and preferred edition to join the priority waitlist.', true);
    if (submitBtn) submitBtn.disabled = true;
  };

  if (!endpointValid || !hasCrypto) {
    showUnavailable();
    return;
  }

  const rand = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => n.toString(16).padStart(2, '0')).join('');
  const trustedOrigin = (o) => o === 'https://script.google.com' || /^https:\/\/(?:[a-z0-9-]+\.)?googleusercontent\.com$/i.test(o);

  function descendant(w, target, depth = 0) {
    if (w === target) return true;
    if (depth > 5) return false;
    try {
      for (let i = 0; i < Math.min(w.length, 10); i++) {
        if (descendant(w.frames[i], target, depth + 1)) return true;
      }
    } catch (_) {}
    return false;
  }

  const ATTEMPT_MS = 15000;
  const RETRY_DELAYS = [1500, 3000];
  const pending = new Map();
  let channel = null;
  let bridge = null;
  let bridgeOrigin = null;
  let token = null;
  let connected = false;
  let connectFailed = false;
  let attempts = 0;
  let attemptTimer = null;
  let waiters = [];
  let busy = false;
  let submitted = false;

  const flushWaiters = (ok) => {
    const list = waiters;
    waiters = [];
    list.forEach((fn) => fn(ok));
  };

  const whenConnected = () => {
    if (connected) return Promise.resolve(true);
    if (connectFailed) return Promise.resolve(false);
    return new Promise((resolve) => waiters.push(resolve));
  };

  function rpc(action, payload) {
    return new Promise((resolve, reject) => {
      if (!bridge) return reject(new Error('disconnected'));
      const id = rand();
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error('timeout'));
      }, 45000);
      pending.set(id, { resolve, reject, timer });
      bridge.postMessage({ kind: 'flw-request', channel, rpc: id, action, payload }, bridgeOrigin);
    });
  }

  function retryConnect() {
    if (connected) return;
    const delay = RETRY_DELAYS[attempts - 1];
    if (delay === undefined) {
      connectFailed = true;
      setConn('');
      flushWaiters(false);
      return;
    }
    setConn('Connecting securely to the waitlist service…');
    clearTimeout(attemptTimer);
    attemptTimer = setTimeout(connect, delay);
  }

  function connect() {
    channel = rand();
    bridge = null;
    bridgeOrigin = null;
    attempts += 1;
    const url = new URL(cfg.waitlistEndpoint);
    url.searchParams.set('channel', channel);
    frame.src = url.toString();
    clearTimeout(attemptTimer);
    attemptTimer = setTimeout(retryConnect, ATTEMPT_MS);
  }

  window.addEventListener('message', async (e) => {
    const d = e.data;
    if (!d || d.kind !== 'flw-bridge' || !channel || d.channel !== channel || !trustedOrigin(e.origin) || !descendant(frame.contentWindow, e.source)) {
      return;
    }
    if (d.ready && !bridge) {
      bridge = e.source;
      bridgeOrigin = e.origin;
      try {
        const res = await rpc('init');
        if (!res || !res.ok || !res.token) {
          clearTimeout(attemptTimer);
          connectFailed = true;
          setConn('');
          flushWaiters(false);
          if (res && res.code === 'closed') {
            showMessage(res.message || 'The priority waitlist is currently closed.', true);
          }
          return;
        }
        clearTimeout(attemptTimer);
        token = res.token;
        connected = true;
        connectFailed = false;
        setConn('');
        flushWaiters(true);
      } catch (_) {
        bridge = null;
        clearTimeout(attemptTimer);
        retryConnect();
      }
      return;
    }
    if (e.source !== bridge || e.origin !== bridgeOrigin || !pending.has(d.rpc)) return;
    const item = pending.get(d.rpc);
    clearTimeout(item.timer);
    pending.delete(d.rpc);
    item.resolve(d.result);
  });

  function clearInvalid() {
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
  }

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    el.addEventListener('input', () => el.removeAttribute('aria-invalid'));
    el.addEventListener('change', () => el.removeAttribute('aria-invalid'));
  });

  function validateForm() {
    clearInvalid();
    const nameEl = $('wl-name');
    const emailEl = $('wl-email');
    const phoneEl = $('wl-phone');
    const editionEl = $('wl-edition');
    const frustrationEl = $('wl-frustration');
    const consentEl = $('wl-consent');

    const name = nameEl.value.trim();
    if (!name || name.length > 120) {
      nameEl.setAttribute('aria-invalid', 'true');
      showMessage('Please enter your name.', true);
      nameEl.focus();
      return null;
    }

    const email = emailEl.value.trim();
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      emailEl.setAttribute('aria-invalid', 'true');
      showMessage('Please enter a valid email address.', true);
      emailEl.focus();
      return null;
    }

    const phone = phoneEl.value.trim();
    const digits = phone.replace(/\D/g, '');
    if (!phone || phone.length > 40 || !/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 18) {
      phoneEl.setAttribute('aria-invalid', 'true');
      showMessage('Please enter a valid phone number including area code.', true);
      phoneEl.focus();
      return null;
    }

    const edition = editionEl.value.trim();
    if (!edition) {
      editionEl.setAttribute('aria-invalid', 'true');
      showMessage('Please choose your preferred edition.', true);
      editionEl.focus();
      return null;
    }

    const frustration = frustrationEl.value.trim();
    if (frustration.length > 1000) {
      frustrationEl.setAttribute('aria-invalid', 'true');
      showMessage('Please keep your optional note under 1,000 characters.', true);
      frustrationEl.focus();
      return null;
    }

    if (!consentEl.checked) {
      consentEl.setAttribute('aria-invalid', 'true');
      showMessage('Please check the follow-up consent box so we have your permission to contact you about this program.', true);
      consentEl.focus();
      return null;
    }

    return {
      name,
      email,
      phone,
      edition,
      frustration,
      consent: true,
      mode: checkoutLive ? 'open' : mode,
      source,
      honeypot: ($('wl-website') && $('wl-website').value) || ''
    };
  }

  function setBusy(on) {
    busy = on;
    if (submitBtn) {
      submitBtn.disabled = on;
      submitBtn.textContent = on ? 'Saving waitlist entry…' : 'Join the priority waitlist →';
    }
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.disabled = on;
    });
  }

  async function refreshToken() {
    const res = await rpc('init');
    if (!res || !res.ok || !res.token) return false;
    token = res.token;
    return true;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy || submitted) return;
    const data = validateForm();
    if (!data) return;

    setBusy(true);
    showMessage(connected ? 'Saving your waitlist request…' : 'Connecting securely and saving your waitlist request…');

    try {
      const ok = await whenConnected();
      if (!ok || !token) {
        showMessage('We could not reach the waitlist service right now. Your details are still on this page — please try again in a moment or email dave@amplifylabsai.com.', true);
        return;
      }

      let res = await rpc('submit', { ...data, token });
      if (res && res.code === 'session') {
        const refreshed = await refreshToken();
        if (refreshed) {
          res = await rpc('submit', { ...data, token });
        }
      }

      if (res && res.ok === true && res.receipt) {
        submitted = true;
        form.hidden = true;
        showMessage('');
        if (doneReceipt) {
          doneReceipt.textContent = 'Confirmation reference: ' + res.receipt + '. We saved your priority waitlist entry for ' + data.edition + '.';
        }
        if (doneEl) {
          doneEl.hidden = false;
          doneEl.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        }
        return;
      }

      showMessage((res && res.message) || 'We could not confirm your waitlist submission. Please try again or email dave@amplifylabsai.com.', true);
    } catch (_) {
      showMessage('We could not confirm whether your entry finished saving. Please wait a moment or email dave@amplifylabsai.com before resubmitting.', true);
    } finally {
      if (!submitted) setBusy(false);
    }
  });

  connect();
})();
