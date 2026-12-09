/* study-timer.js
 * Floating study timer for French Notes (index.html and plan.html):
 *  - Study clock: counts UP from 0:00:00 to 12:00:00, pause / resume / reset.
 *  - Countdown timer: 5, 10, 20 min presets or a custom number of minutes.
 *  - A short chime every 5 minutes (study clock: every 5 min elapsed;
 *    countdown: every 5 min left) and an alarm when a countdown ends.
 *
 * Works in a background tab:
 *  - Time is computed from timestamps, never by counting ticks, so it is
 *    always right when you come back.
 *  - The chimes are scheduled ahead on the AUDIO clock (Web Audio), which
 *    keeps playing in a background tab even when the page's own timers are
 *    throttled. A near-silent hum keeps the tab "playing audio", so the
 *    browser does not freeze or discard it.
 *  - The tab title shows the time while something runs.
 * Browsers only allow sound after one tap on the page. If sound is not
 * unlocked yet the pill shows a muted bell; tap anywhere to unlock.
 * State lives in localStorage (timer_*), so a refresh or a second tab keeps
 * the same time.
 */
(function () {
  'use strict';
  if (window.__studyTimerLoaded) return;
  window.__studyTimerLoaded = true;

  var K_SW = 'timer_sw', K_CD = 'timer_cd', K_SND = 'timer_snd', K_CH = 'timer_chime', K_OWN = 'timer_owner';
  var MIN = 60000, H = 3600000, SW_MAX = 12 * H, STEP = 5 * MIN;
  var tabId = Math.random().toString(36).slice(2);

  /* ---------- storage (every access guarded: it can throw or be empty) ---------- */
  function rd(k) {
    try { var s = localStorage.getItem(k); return s === null ? null : JSON.parse(s); } catch (e) { return null; }
  }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function num(v, lo, hi, d) { return (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi) ? v : d; }

  var sw = (function () {
    var s = rd(K_SW) || {};
    return { base: num(s.base, 0, SW_MAX, 0), start: num(s.start, 1, 9e15, null) };
  })();
  var cd = (function () {
    var s = rd(K_CD) || {};
    var dur = num(s.dur, MIN, 600 * MIN, 10 * MIN);
    return { dur: dur, rem: num(s.rem, 0, 600 * MIN, dur), end: num(s.end, 1, 9e15, null) };
  })();
  var soundOn = true;
  try { soundOn = localStorage.getItem(K_SND) !== '0'; } catch (e) {}

  /* ---------- time maths ---------- */
  function swElapsed() {
    var e = sw.base + (sw.start !== null ? Math.max(0, Date.now() - sw.start) : 0);
    return Math.min(SW_MAX, e);
  }
  function cdRemaining() {
    return cd.end !== null ? Math.max(0, cd.end - Date.now()) : cd.rem;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtUp(ms) {
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 3600) + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60);
  }
  function fmtDown(ms) {
    var s = Math.ceil(ms / 1000);
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return h > 0 ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x);
  }

  var swIdx = Math.floor(swElapsed() / STEP);           // last 5-min mark already handled
  var cdK = Math.ceil(cdRemaining() / STEP);            // last 5-min-left mark already handled
  var cdDone = false;

  // A page that was closed while a timer ran past its end: finish quietly.
  if (sw.start !== null && swElapsed() >= SW_MAX) { sw.base = SW_MAX; sw.start = null; saveSw(); }
  if (cd.end !== null && cdRemaining() <= 0) { cd.rem = 0; cd.end = null; cdDone = true; saveCd(); }

  function saveSw() { wr(K_SW, sw); }
  function saveCd() { wr(K_CD, cd); }
  function running() { return sw.start !== null || cd.end !== null; }

  /* ---------- which tab makes the sound (two open tabs must not both chime) ---------- */
  function isOwner() {
    try { var o = localStorage.getItem(K_OWN); return !o || o === tabId; } catch (e) { return true; }
  }
  function claimOwner() {
    try { if (localStorage.getItem(K_OWN) !== tabId) localStorage.setItem(K_OWN, tabId); } catch (e) {}
  }
  window.addEventListener('pagehide', function () {
    try { if (localStorage.getItem(K_OWN) === tabId) localStorage.removeItem(K_OWN); } catch (e) {}
  });

  /* ---------- sound (Web Audio, no files; needs one tap to unlock) ---------- */
  var ac = null, busSw = null, busCd = null, keep = null, schedSwAt = 0, schedCdAt = 0;
  function audioReady() { return !!ac && ac.state === 'running'; }
  function ensureAudio() {
    try {
      if (!ac) {
        var C = window.AudioContext || window.webkitAudioContext;
        if (C) {
          ac = new C();
          ac.onstatechange = function () { syncAudio(false); render(); };
        }
      }
      if (ac && ac.state === 'suspended') ac.resume();
    } catch (e) {}
  }
  function tone(freq, at, len, vol, dest) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(dest || ac.destination);
    o.start(at); o.stop(at + len + 0.05);
  }
  function playKind(kind, t, dest) {
    var i;
    if (kind === 'five') {                       // soft two-note chime
      tone(880, t, 0.35, 0.25, dest); tone(1320, t + 0.22, 0.5, 0.22, dest);
    } else if (kind === 'hour') {                // rising three-note chime
      tone(660, t, 0.4, 0.28, dest); tone(880, t + 0.25, 0.4, 0.28, dest); tone(1320, t + 0.5, 0.8, 0.28, dest);
    } else if (kind === 'alarm') {               // countdown finished: 3 x 3 beeps
      for (i = 0; i < 9; i++) tone(1000, t + Math.floor(i / 3) * 1.1 + (i % 3) * 0.28, 0.2, 0.3, dest);
    } else if (kind === 'done') {                // 12 hours reached
      [523, 659, 784, 1047, 784, 1047].forEach(function (f, j) { tone(f, t + j * 0.3, 0.5, 0.28, dest); });
    }
  }
  // Play right now (test button, or a tick that found the audio clock not scheduled).
  function sound(kind) {
    if (!soundOn) return;
    ensureAudio();
    if (!ac) return;
    try { playKind(kind, ac.currentTime + 0.03); } catch (e) {}
  }
  function claim(key) {
    try {
      if (localStorage.getItem(K_CH) === key) return false;
      localStorage.setItem(K_CH, key);
    } catch (e) {}
    return true;
  }
  function chime(kind, key) {
    if (!isOwner() || !audioReady()) return;
    if (claim(key)) sound(kind);
  }
  function swSched() { return !!busSw && audioReady(); }
  function cdSched() { return !!busCd && audioReady(); }

  // Near-silent hum while something runs: keeps the tab "playing audio" so the
  // browser does not throttle, freeze or discard it. About -58 dBFS at 60 Hz.
  function startKeep() {
    if (keep || !audioReady()) return;
    try {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = 60; g.gain.value = 0.0012;
      o.connect(g); g.connect(ac.destination); o.start();
      keep = { o: o, g: g };
    } catch (e) {}
  }
  function stopKeep() {
    if (!keep) return;
    try { keep.o.stop(); keep.g.disconnect(); } catch (e) {}
    keep = null;
  }
  // One schedule per timer, so one finishing (or pausing) never cuts the other's sound.
  function cancelSw() { if (busSw) { try { busSw.disconnect(); } catch (e) {} busSw = null; } }
  function cancelCd() { if (busCd) { try { busCd.disconnect(); } catch (e) {} busCd = null; } }
  function canSound() { return soundOn && audioReady() && isOwner(); }
  // Put the upcoming chimes on the audio clock (it keeps time in a background tab).
  function scheduleSw() {
    cancelSw();
    if (!canSound() || sw.start === null) return;
    try {
      busSw = ac.createGain(); busSw.gain.value = 1; busSw.connect(ac.destination);
      var nowMs = Date.now(), a0 = ac.currentTime, n = 0, i = Math.floor(swElapsed() / STEP) + 1;
      schedSwAt = nowMs;
      while (n < 36 && i * STEP <= SW_MAX) {
        var when = sw.start + (i * STEP - sw.base);
        playKind(i * STEP === SW_MAX ? 'done' : (i % 12 === 0 ? 'hour' : 'five'), a0 + (when - nowMs) / 1000, busSw);
        i++; n++;
      }
    } catch (e) {}
  }
  function scheduleCd() {
    cancelCd();
    if (!canSound() || cd.end === null) return;
    try {
      busCd = ac.createGain(); busCd.gain.value = 1; busCd.connect(ac.destination);
      var nowMs = Date.now(), a0 = ac.currentTime, n = 0, k = Math.ceil(cdRemaining() / STEP) - 1;
      schedCdAt = nowMs;
      while (k >= 1 && n < 24) { playKind('five', a0 + (cd.end - k * STEP - nowMs) / 1000, busCd); k--; n++; }
      playKind('alarm', a0 + (cd.end - nowMs) / 1000, busCd);
    } catch (e) {}
  }
  // force=true: rebuild from the current state (a button, another tab, sound switch).
  // force=false: only build what is missing; a timer that just finished keeps its
  // finishing sound playing.
  function syncAudio(force) {
    var ok = audioReady() && isOwner();
    if (ok && running()) startKeep(); else stopKeep();
    if (!ok || !soundOn) { cancelSw(); cancelCd(); return; }
    if (force) { scheduleSw(); scheduleCd(); return; }
    if (sw.start !== null && !busSw) scheduleSw();
    if (cd.end !== null && !busCd) scheduleCd();
  }
  function unlock() { claimOwner(); ensureAudio(); if (audioReady()) syncAudio(false); }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, unlock, { passive: true });
  });

  /* ---------- keep the screen awake while something is running ---------- */
  var wl = null, wlBusy = false;
  function syncLock() {
    try {
      if (!navigator.wakeLock) return;
      if (running() && !wl && !wlBusy && document.visibilityState === 'visible') {
        wlBusy = true;
        navigator.wakeLock.request('screen').then(function (l) {
          wl = l; wlBusy = false;
          l.addEventListener('release', function () { wl = null; });
        }).catch(function () { wlBusy = false; });
      } else if (!running() && wl) {
        wl.release().catch(function () {}); wl = null;
      }
    } catch (e) { wlBusy = false; }
  }

  /* ---------- actions ---------- */
  function changed() { render(); syncLock(); syncAudio(true); }
  function swStart() {
    claimOwner(); ensureAudio();
    if (swElapsed() >= SW_MAX) return;
    sw.start = Date.now(); swIdx = Math.floor(sw.base / STEP);
    saveSw(); changed();
  }
  function swPause() {
    sw.base = swElapsed(); sw.start = null;
    saveSw(); changed();
  }
  // "2:06:45" (H:MM:SS), "2:06" (H:MM) or digits only "20645" (last two = seconds, then minutes, then hours).
  function parseHMS(str) {
    var s = String(str || '').trim(), h, m, x, parts;
    if (!s) return null;
    if (/^\d+$/.test(s)) {
      if (s.length > 6) return null;
      s = ('000000' + s).slice(-6);
      h = +s.slice(0, 2); m = +s.slice(2, 4); x = +s.slice(4, 6);
    } else {
      parts = s.split(':');
      if (parts.length < 2 || parts.length > 3 || !parts.every(function (q) { return /^\d{1,2}$/.test(q); })) return null;
      h = +parts[0]; m = +parts[1]; x = parts.length === 3 ? +parts[2] : 0;
    }
    if (m > 59 || x > 59) return null;
    var ms = ((h * 60 + m) * 60 + x) * 1000;
    return ms > SW_MAX ? null : ms;
  }
  // Jump the study clock to any time and carry on from there (keeps running if it was running).
  function swSet(ms) {
    var was = sw.start !== null && ms < SW_MAX;
    sw.base = ms; sw.start = was ? Date.now() : null; swIdx = Math.floor(ms / STEP);
    saveSw(); changed();
  }
  function swReset() {
    if (swElapsed() > 60000 && !window.confirm('Reset the study clock to 0:00:00?')) return;
    sw.base = 0; sw.start = null; swIdx = 0;
    saveSw(); changed();
  }
  function cdStart(mins) {
    claimOwner(); ensureAudio();
    if (typeof mins === 'number') { cd.dur = mins * MIN; cd.rem = cd.dur; }
    else if (cd.rem <= 0) cd.rem = cd.dur;
    cd.end = Date.now() + cd.rem; cdK = Math.ceil(cd.rem / STEP); cdDone = false;
    saveCd(); changed();
  }
  function cdPause() {
    cd.rem = cdRemaining(); cd.end = null;
    saveCd(); changed();
  }
  function cdReset() {
    cd.end = null; cd.rem = cd.dur; cdDone = false; cdK = Math.ceil(cd.rem / STEP);
    saveCd(); changed();
  }

  /* ---------- tick (display, bookkeeping, and a fallback chime) ---------- */
  function tick() {
    var el;
    if (sw.start !== null) {
      el = swElapsed();
      if (el >= SW_MAX) {
        sw.base = SW_MAX; sw.start = null; saveSw();
        if (!swSched()) chime('done', 'sw:done:' + Math.floor(Date.now() / 1000));
        syncLock(); syncAudio(false);
      } else {
        var idx = Math.floor(el / STEP);
        if (idx > swIdx) {
          swIdx = idx;
          if (!swSched()) chime(idx % 12 === 0 ? 'hour' : 'five', 'sw:' + idx + ':' + sw.start);
        }
      }
    }
    if (cd.end !== null) {
      var rem = cdRemaining();
      if (rem <= 0) {
        cd.rem = 0; cd.end = null; cdDone = true; saveCd();
        if (!cdSched()) chime('alarm', 'cd:end:' + Math.floor(Date.now() / 1000));
        syncLock(); syncAudio(false);
      } else {
        var k = Math.ceil(rem / STEP);
        if (k < cdK) {
          cdK = k;
          if (k >= 1 && !cdSched()) chime('five', 'cd:' + k + ':' + cd.end);
        }
      }
    }
    // Re-sync the audio schedule every 30 minutes (clock drift, sleep).
    if (busSw && sw.start !== null && Date.now() - schedSwAt > 30 * MIN) scheduleSw();
    if (busCd && cd.end !== null && Date.now() - schedCdAt > 30 * MIN) scheduleCd();
    render();
  }

  /* ---------- UI ---------- */
  var CSS = [
    '#stPill,#stPanel,#stPanel *{box-sizing:border-box}',
    '#stPill{position:fixed;right:18px;bottom:18px;z-index:70;display:flex;align-items:center;gap:12px;',
    'background:#1b2a3a;color:#fff;border:0;border-radius:999px;padding:12px 26px;font:700 34px/1 "Segoe UI",system-ui,sans-serif;',
    'font-variant-numeric:tabular-nums;box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer;min-height:60px}',
    '#stPill.run{background:#1a4d8f}#stPill.ring{background:#c62828}',
    '#stPill .cd{opacity:.9;border-left:1px solid rgba(255,255,255,.4);padding-left:12px}',
    '#stPill .mute{font-size:.6em;opacity:.95}',
    '#stPanel{position:fixed;right:14px;bottom:90px;z-index:71;width:min(340px,calc(100vw - 28px));',
    'max-height:calc(100vh - 80px);overflow-y:auto;background:#fff;color:#222;border:1px solid #e0e0e0;border-radius:14px;',
    'padding:12px 14px 12px;box-shadow:0 10px 32px rgba(0,0,0,.28);font:14px/1.4 "Segoe UI",system-ui,sans-serif}',
    '#stPanel[hidden],#stPill [hidden]{display:none!important}',
    '#stPanel .st-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;color:#1a4d8f;font-size:16px}',
    '#stPanel .st-x{background:none;border:0;font-size:20px;cursor:pointer;color:#555;padding:4px 8px;min-height:36px}',
    '#stPanel .st-sec{border-top:1px solid #eee;padding:10px 0}',
    '#stPanel .st-lab{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#666}',
    '#stPanel .st-big{font-size:38px;font-weight:700;text-align:center;color:#1a4d8f;font-variant-numeric:tabular-nums;margin:2px 0}',
    '#stPanel .st-bar{height:8px;background:#e8edf5;border-radius:99px;overflow:hidden}',
    '#stPanel .st-bar i{display:block;height:100%;width:0;background:#1a4d8f;transition:width .4s}',
    '#stPanel .st-sub{font-size:12px;color:#666;text-align:center;margin-top:4px;min-height:16px}',
    '#stPanel .st-warn{font-size:12px;color:#8a4b00;background:#fff3e0;border-radius:8px;padding:6px 8px;margin-top:6px}',
    '#stPanel .st-row{display:flex;gap:8px;margin-top:8px}',
    '#stPanel .st-btn{flex:1;min-height:42px;border:1px solid #c9d3e6;background:#eef2fa;color:#1a4d8f;border-radius:10px;font:600 14px "Segoe UI",system-ui,sans-serif;cursor:pointer}',
    '#stPanel .st-btn.pri{background:#1a4d8f;border-color:#1a4d8f;color:#fff}',
    '#stPanel .st-chips{display:flex;gap:8px;margin:6px 0}',
    '#stPanel .st-chips button{flex:1;min-height:40px;border:1px solid #c9d3e6;background:#fff;color:#1a4d8f;border-radius:10px;font:600 14px "Segoe UI",system-ui,sans-serif;cursor:pointer}',
    '#stPanel .st-chips button.on{background:#eef2fa;border-color:#1a4d8f}',
    '#stPanel .st-custom{display:flex;gap:8px}',
    '#stPanel .st-custom input{flex:1;min-width:0;min-height:42px;border:1px solid #c9d3e6;border-radius:10px;padding:0 10px;font:14px "Segoe UI",system-ui,sans-serif}',
    '#stPanel .st-custom .st-btn{flex:0 0 76px}',
    '#stPanel .st-foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #eee;padding-top:8px;font-size:13px}',
    '#stPanel .st-foot label{display:flex;gap:6px;align-items:center;cursor:pointer}',
    '#stPanel .st-link{background:none;border:0;color:#1a4d8f;text-decoration:underline;cursor:pointer;font-size:13px;padding:6px}',
    '@media (max-width:700px){#stPill{bottom:64px;font-size:24px;padding:10px 18px;min-height:50px;gap:8px}#stPanel{bottom:122px}}'
  ].join('');

  var $ = {};
  function el(id) { return document.getElementById(id); }
  var baseTitle = '';

  function build() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    baseTitle = document.title;
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<button id="stPill" type="button" aria-expanded="false" aria-controls="stPanel" aria-label="Open study timer">' +
        '<span>⏱</span><span id="stPillSw">0:00:00</span><span id="stPillCd" class="cd" hidden></span>' +
        '<span id="stPillMute" class="mute" hidden title="Tap anywhere on the page to turn the sound on">🔇</span></button>' +
      '<div id="stPanel" role="dialog" aria-label="Study timer" hidden>' +
        '<div class="st-head"><strong>Study timer</strong><button id="stClose" class="st-x" type="button" aria-label="Close">✕</button></div>' +
        '<section class="st-sec" style="border-top:0;padding-top:0">' +
          '<div class="st-lab">Study clock · goal 12 hours</div>' +
          '<div id="stSwTime" class="st-big">0:00:00</div>' +
          '<div class="st-bar"><i id="stSwBar"></i></div>' +
          '<div id="stSwSub" class="st-sub"></div>' +
          '<div class="st-row"><button id="stSwGo" class="st-btn pri" type="button">▶ Start</button>' +
          '<button id="stSwReset" class="st-btn" type="button">↺ Reset</button></div>' +
          '<div class="st-custom" style="margin-top:8px"><input id="stSwSet" type="text" autocomplete="off" placeholder="Start from… e.g. 2:06:45" aria-label="Set the study clock to a time, hours minutes seconds">' +
          '<button id="stSwSetGo" class="st-btn" type="button">Set</button></div>' +
        '</section>' +
        '<section class="st-sec">' +
          '<div class="st-lab">Countdown timer</div>' +
          '<div id="stCdTime" class="st-big">10:00</div>' +
          '<div id="stChips" class="st-chips"><button type="button" data-m="5">5 min</button>' +
          '<button type="button" data-m="10">10 min</button><button type="button" data-m="20">20 min</button></div>' +
          '<div class="st-custom"><input id="stCustom" type="number" min="1" max="600" step="1" inputmode="numeric" placeholder="Custom minutes" aria-label="Custom minutes">' +
          '<button id="stCustomGo" class="st-btn" type="button">Start</button></div>' +
          '<div class="st-row"><button id="stCdGo" class="st-btn pri" type="button">▶ Start</button>' +
          '<button id="stCdReset" class="st-btn" type="button">↺ Reset</button></div>' +
          '<div id="stCdSub" class="st-sub"></div>' +
        '</section>' +
        '<div id="stWarn" class="st-warn" hidden>🔇 Sound is off until you tap or click anywhere on this page once.</div>' +
        '<div class="st-foot"><label><input id="stSnd" type="checkbox"> 🔔 Sound</label>' +
        '<button id="stTest" class="st-link" type="button">Test sound</button></div>' +
      '</div>';
    document.body.appendChild(wrap);
    ['stPill', 'stPillSw', 'stPillCd', 'stPillMute', 'stPanel', 'stClose', 'stSwTime', 'stSwBar', 'stSwSub', 'stSwGo',
      'stSwReset', 'stSwSet', 'stSwSetGo', 'stCdTime', 'stChips', 'stCustom', 'stCustomGo', 'stCdGo', 'stCdReset', 'stCdSub', 'stWarn', 'stSnd', 'stTest'
    ].forEach(function (id) { $[id] = el(id); });

    $.stSnd.checked = soundOn;
    $.stPill.addEventListener('click', function () { togglePanel(); });
    $.stClose.addEventListener('click', function () { togglePanel(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') togglePanel(false); });
    $.stSwGo.addEventListener('click', function () { if (sw.start === null) swStart(); else swPause(); });
    $.stSwReset.addEventListener('click', swReset);
    function setFromBox() {
      var ms = parseHMS($.stSwSet.value);
      if (ms === null) { $.stSwSet.focus(); $.stSwSub.textContent = 'Use H:MM:SS up to 12:00:00, for example 2:06:45.'; return; }
      swSet(ms); $.stSwSet.value = '';
    }
    $.stSwSetGo.addEventListener('click', setFromBox);
    $.stSwSet.addEventListener('keydown', function (e) { if (e.key === 'Enter') setFromBox(); });
    $.stCdGo.addEventListener('click', function () { if (cd.end === null) cdStart(); else cdPause(); });
    $.stCdReset.addEventListener('click', cdReset);
    $.stChips.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-m]') : null;
      if (b) cdStart(parseInt(b.getAttribute('data-m'), 10));
    });
    function startCustom() {
      var m = parseFloat($.stCustom.value);
      if (!isFinite(m) || m < 1 || m > 600) { $.stCustom.focus(); $.stCdSub.textContent = 'Enter 1 to 600 minutes.'; return; }
      cdStart(Math.round(m));
    }
    $.stCustomGo.addEventListener('click', startCustom);
    $.stCustom.addEventListener('keydown', function (e) { if (e.key === 'Enter') startCustom(); });
    $.stSnd.addEventListener('change', function () {
      soundOn = $.stSnd.checked;
      try { localStorage.setItem(K_SND, soundOn ? '1' : '0'); } catch (e) {}
      syncAudio(true); render();
    });
    $.stTest.addEventListener('click', function () {
      var was = soundOn; soundOn = true; claimOwner(); ensureAudio(); sound('five'); soundOn = was;
    });
    render();
  }

  function togglePanel(force) {
    var open = typeof force === 'boolean' ? force : $.stPanel.hidden;
    $.stPanel.hidden = !open;
    $.stPill.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function setTitle() {
    var cur = document.title;
    if (cur.charAt(0) !== '⏱' && cur.charAt(0) !== '⏳') baseTitle = cur;   // a page script changed it
    var parts = [];
    if (sw.start !== null) parts.push('⏱ ' + fmtUp(swElapsed()));
    if (cd.end !== null) parts.push('⏳ ' + fmtDown(cdRemaining()));
    // Only while the tab is hidden: a visible window keeps a steady title, so OBS window capture can find it.
    var want = (parts.length && document.visibilityState === 'hidden') ? parts.join(' · ') + ' | ' + baseTitle : baseTitle;
    if (document.title !== want) document.title = want;
  }

  function render() {
    if (!$.stPill) return;
    var e = swElapsed(), r = cdRemaining();
    var swRun = sw.start !== null, cdRun = cd.end !== null;

    $.stPillSw.textContent = fmtUp(e);
    $.stPill.className = cdDone ? 'ring' : (swRun || cdRun ? 'run' : '');
    if (cdRun || cdDone) { $.stPillCd.hidden = false; $.stPillCd.textContent = '⏳ ' + (cdDone ? '0:00' : fmtDown(r)); }
    else $.stPillCd.hidden = true;
    var muted = (swRun || cdRun) && soundOn && !audioReady();
    $.stPillMute.hidden = !muted;
    $.stWarn.hidden = !muted;

    $.stSwTime.textContent = fmtUp(e);
    $.stSwBar.style.width = (e / SW_MAX * 100).toFixed(2) + '%';
    var done = e >= SW_MAX;
    $.stSwGo.textContent = swRun ? '❚❚ Pause' : (e > 0 && !done ? '▶ Resume' : '▶ Start');
    $.stSwGo.disabled = done;
    $.stSwSub.textContent = done ? '12 hours done. Great work!' :
      (swRun ? 'Running · chime every 5 min' : (e > 0 ? 'Paused · ' + fmtUp(SW_MAX - e) + ' to go' : 'of 12:00:00 · chime every 5 min'));

    $.stCdTime.textContent = fmtDown(r);
    $.stCdGo.textContent = cdRun ? '❚❚ Pause' : (cdDone ? '▶ Again' : (r < cd.dur ? '▶ Resume' : '▶ Start'));
    $.stCdSub.textContent = cdDone ? "Time's up!" : (cdRun ? 'Chime every 5 min left' : '');
    var chips = $.stChips.children, i;
    for (i = 0; i < chips.length; i++) {
      chips[i].className = (parseInt(chips[i].getAttribute('data-m'), 10) * MIN === cd.dur) ? 'on' : '';
    }
    setTitle();
  }

  // Another tab changed the clock: take its state (and do not chime for marks already passed).
  window.addEventListener('storage', function (ev) {
    if (ev.key === K_SW || ev.key === K_CD) {
      var s = rd(K_SW) || {}, c = rd(K_CD) || {};
      sw = { base: num(s.base, 0, SW_MAX, 0), start: num(s.start, 1, 9e15, null) };
      var dur = num(c.dur, MIN, 600 * MIN, 10 * MIN);
      cd = { dur: dur, rem: num(c.rem, 0, 600 * MIN, dur), end: num(c.end, 1, 9e15, null) };
      swIdx = Math.floor(swElapsed() / STEP); cdK = Math.ceil(cdRemaining() / STEP);
      cdDone = cd.end === null && cd.rem === 0;
      render(); syncLock(); syncAudio(true);
    } else if (ev.key === K_OWN || ev.key === K_SND) {
      if (ev.key === K_SND) { try { soundOn = localStorage.getItem(K_SND) !== '0'; if ($.stSnd) $.stSnd.checked = soundOn; } catch (e) {} }
      syncAudio(true); render();
    }
  });
  document.addEventListener('visibilitychange', function () { tick(); syncLock(); syncAudio(false); });

  /* A Web Worker keeps ticking in a background tab (a plain setInterval is
     throttled to once a minute there), so the display and bookkeeping stay on time. */
  function startTicker() {
    try {
      var url = URL.createObjectURL(new Blob(['setInterval(function(){postMessage(1)},1000)'], { type: 'text/javascript' }));
      var w = new Worker(url);
      w.onmessage = tick;
    } catch (e) {
      setInterval(tick, 1000);
    }
  }

  function init() { build(); startTicker(); syncLock(); tick(); }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);

  window.__studyTimer = { tick: tick };
})();
