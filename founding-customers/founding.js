/* Founding Customer Program page controller & private waitlist bridge. */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const cfg = window.AMPLIFY_FOUNDING_CONFIG || {};
  const mode = ['waitlist_only', 'open', 'closed_cap'].includes(cfg.mode) ? cfg.mode : 'waitlist_only';
  const validStripeUrl = typeof cfg.checkoutUrl === 'string' && /^https:\/\/(?:buy|checkout)\.stripe\.com\/[A-Za-z0-9_/?=&.-]+$/.test(cfg.checkoutUrl);
  const checkoutLive = mode === 'open' && cfg.checkoutEnabled === true && validStripeUrl;
  const maxDeposits = Number.isInteger(cfg.maxTotalDeposits) && cfg.maxTotalDeposits > 0 ? cfg.maxTotalDeposits : 20;

  const statusBody = $('fc-status-body');
  const statusAction = $('fc-status-action');
  const heroPrimaryCta = $('fc-hero-primary');

  // The default page is a free waitlist, including when no configuration loads.
  if (checkoutLive) {
    statusBody.textContent = 'Refundable $500 reservations are open. We accept ' + maxDeposits + ' deposits total across all editions. Joining the waitlist is still free.';
    statusAction.href = cfg.checkoutUrl;
    statusAction.textContent = 'Reserve with a $500 deposit ↗';
    statusAction.rel = 'noopener';
    heroPrimaryCta.href = cfg.checkoutUrl;
    heroPrimaryCta.textContent = 'Reserve with a $500 deposit ↗';
    heroPrimaryCta.rel = 'noopener';
    $('fc-payment-note').textContent = 'Fully refundable deposit';
  } else if (mode === 'closed_cap') {
    statusBody.textContent = 'All ' + maxDeposits + ' reservations are taken. Join the free waitlist to hear if a spot opens.';
  }

  // Without JavaScript every example is shown in reading order.
  const tablist = document.querySelector('.fc-tabs');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  function selectTab(active) {
    for (const tab of tabs) {
      const selected = tab === active;
      const panel = $(tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
    }
  }
  tabs.forEach((tab, index) => {
    const panel = $(tab.getAttribute('aria-controls'));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });
  selectTab(tabs[0]);
  tablist.hidden = false;

  document.querySelectorAll('[data-select-edition]').forEach((btn) => {
    btn.addEventListener('click', () => {
      // Follow the native #waitlist link so Back returns to the edition comparison.
      const select = $('wl-edition');
      if (select && !select.disabled) select.value = btn.dataset.selectEdition;
    });
  });

  const form = $('wl-form');
  const frame = $('wl-bridge');
  const submitBtn = $('wl-submit');
  const msgEl = $('wl-message');
  const connEl = $('wl-conn');
  const confirmation = $('wl-confirmation');

  if (!form || !frame) return;

  // Keep the public article tags and the private waitlist's source list in sync.
  const guideSources = [
    'customize-phone-with-voice', 'iphone-android-linux-phone-alternatives',
    'omamobile-installation-concierge', 'omamobile-pixel-11-pro-xl',
    'siri-calls-wrong-person', 'stop-phone-notifications', 'switch-iphone-to-omamobile',
    'teaser-making-of'
  ];
  const allowedSources = [
    'direct', 'home', 'mobile-research', 'film', 'services', 'blog',
    'qr', 'email', 'linkedin', 'x', ...guideSources
  ];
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
    showMessage('Online waitlist registration is temporarily unavailable here. Please email dave@amplifylabsai.com with your first name and a request to join the waitlist.', true);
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
      showUnavailable();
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
            submitBtn.disabled = true;
          } else {
            showUnavailable();
          }
          return;
        }
        clearTimeout(attemptTimer);
        token = res.token;
        // A rollback of the web app must not silently reject an email-only signup.
        $('wl-phone').required = !res.optionalPhone;
        $('wl-phone-status').textContent = res.optionalPhone ? '(optional)' : '(required)';
        submitBtn.disabled = false;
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
    if ((!phone && phoneEl.required) ||
        (phone && (phone.length > 40 || !/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 18))) {
      phoneEl.setAttribute('aria-invalid', 'true');
      showMessage(phoneEl.required ? 'Please enter a phone number with an area code.' : 'Please include the area code or leave the phone number blank.', true);
      phoneEl.focus();
      return null;
    }

    const edition = editionEl.value.trim() || 'Undecided / help me choose';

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
      submitBtn.disabled = on || !connected;
      submitBtn.textContent = on ? 'Saving waitlist entry…' : 'Join the free waitlist →';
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
        const doneEl = confirmation.content.firstElementChild.cloneNode(true);
        doneEl.querySelector('#wl-receipt').textContent = 'Confirmation reference ' + res.receipt;
        confirmation.after(doneEl);
        doneEl.focus({ preventScroll: true });
        doneEl.scrollIntoView({ block: 'center' });
        return;
      }

      showMessage((res && res.message) || 'We could not confirm your waitlist submission. Please try again or email dave@amplifylabsai.com.', true);
    } catch (_) {
      showMessage('We could not confirm whether your entry finished saving. Please wait a moment or email dave@amplifylabsai.com before resubmitting.', true);
    } finally {
      if (!submitted) setBusy(false);
    }
  });

  setConn('Connecting to the waitlist…');
  connect();
})();
