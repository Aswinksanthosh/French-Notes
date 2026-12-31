/* ==========================================================================
   French-Notes · Voice-First Gamified UI Controller
   Default screen = Voice Studio (Audio Player, Audio Flashcards, Gemini Live).
   Full chapter notes live inside a collapsible dropdown right below.
   Search, Google Sign-In/Sync, Cheat Sheets & extra pages live in ☰ Drawer.
   ========================================================================== */
(function () {
  'use strict';

  const XP_KEY = 'fn_voice_xp_v1';
  const THEME_KEY = 'fn_voice_theme_v1';
  const DAILY_GOAL = 50;
  const SPEEDS = [0.75, 0.9, 1.0, 1.15];

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(XP_KEY) || '{}');
      const today = todayKey();
      const sameDay = raw.lastDay === today;
      return {
        totalXp: Number(raw.totalXp) || 0,
        todayXp: sameDay ? (Number(raw.todayXp) || 0) : 0,
        streak: Number(raw.streak) || 0,
        lastDay: raw.lastDay || ''
      };
    } catch (e) {
      return { totalXp: 0, todayXp: 0, streak: 0, lastDay: '' };
    }
  }

  function saveStats(s) {
    try { localStorage.setItem(XP_KEY, JSON.stringify(s)); } catch (e) {}
  }

  let stats = loadStats();
  let speedIdx = 1; // 0.9x default
  let repeatPauseOn = true;
  let activeMode = 'listen'; // listen | cards | gemini
  let currentClassNum = null;
  let chapterItems = []; // [{ fr, en, type }]
  let playerIdx = 0;
  let isPlaying = false;
  let repeatTimer = null;
  let fcDeck = [];
  let fcIdx = 0;
  let fcDone = 0;
  let fcFlipped = false;
  let toastTimer = null;
  let sheetFilter = 'all';

  // Build chapter catalog from existing #toc links (preserves exact order)
  function collectChapters() {
    const list = [];
    const groups = [
      { sel: '.level-content.a1 a', level: 'A1', cls: 'a1' },
      { sel: '.level-content.a2 a', level: 'A2', cls: 'a2' },
      { sel: '.level-content.b1c a', level: 'B1', cls: 'b1' },
      { sel: '.level-content.b1 a', level: 'B1', cls: 'b1' },
      { sel: '.level-content.ref a', level: 'REF', cls: 'ref' }
    ];
    groups.forEach(g => {
      document.querySelectorAll('#toc ' + g.sel).forEach(a => {
        const m = (a.getAttribute('onclick') || '').match(/goToClass\((\d+)\)/);
        if (!m) return;
        const num = parseInt(m[1], 10);
        const clone = a.cloneNode(true);
        clone.querySelectorAll('.study-time').forEach(s => s.remove());
        const title = clone.textContent.replace(/^📌\s*|^📘\s*/, '').trim();
        list.push({ num, title, level: g.level, cls: g.cls });
      });
    });
    return list;
  }

  function cleanText(s) {
    return (s || '').replace(/\s+/g, ' ').replace(/[🔊🎧📋]/g, '').trim();
  }

  function extractChapterItems(classNum) {
    const items = [];
    const seen = new Set();
    const pushItem = (fr, en, type) => {
      const f = cleanText(fr);
      const e = cleanText(en);
      if (!f || f.length < 2) return;
      const key = f.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ fr: f, en: e, type: type || 'phrase' });
    };

    // 1. Pull scripted speaking chapter drills if speaking-data.js has a match
    if (Array.isArray(window.SPEAKING_CHAPTERS)) {
      const sp = window.SPEAKING_CHAPTERS.find(c => c.ready && Array.isArray(c.covers) && c.covers.includes(classNum));
      if (sp && Array.isArray(sp.drills)) {
        sp.drills.forEach(d => {
          (d.items || []).forEach(it => {
            if (it.fr) pushItem(it.fr, it.en || it.cue || '', 'drill');
          });
        });
      }
    }

    // 2. Extract directly from the active chapter's DOM card
    const card = document.getElementById('class' + classNum);
    if (card) {
      // Table rows with French in a cell and English/meaning in the next cell
      card.querySelectorAll('tr').forEach(tr => {
        const cells = tr.querySelectorAll('td');
        if (cells.length < 2) return;
        const frEl = cells[0].querySelector('.fr') || cells[0];
        const hasFr = !!cells[0].querySelector('.fr');
        if (!hasFr && !cells[1].querySelector('.fr')) return;
        const frText = hasFr ? frEl.textContent : cells[1].querySelector('.fr').textContent;
        const enText = hasFr ? cells[cells.length - 1].textContent : cells[0].textContent;
        if (cleanText(frText) !== cleanText(enText)) {
          pushItem(frText, enText, 'table');
        }
      });

      // Inline .fr spans inside paragraphs / list items
      card.querySelectorAll('li, p').forEach(block => {
        if (block.closest('.checklist') || block.closest('table')) return;
        const frSpans = block.querySelectorAll('.fr');
        if (frSpans.length === 1) {
          const frTxt = cleanText(frSpans[0].textContent);
          const full = cleanText(block.textContent);
          let enTxt = full.replace(frTxt, '').replace(/^[\s\-–—:→=·]+/, '').trim();
          if (enTxt.length > 140) enTxt = enTxt.slice(0, 137) + '...';
          pushItem(frTxt, enTxt, 'inline');
        }
      });

      // Fallback: if very few items, collect standalone .fr spans
      if (items.length < 4) {
        card.querySelectorAll('.fr').forEach(sp => {
          pushItem(sp.textContent, '', 'word');
        });
      }
    }

    if (!items.length) {
      items.push({ fr: 'Bonjour ! Prêt à pratiquer ?', en: 'Open the full notes dropdown below for this reference chapter.', type: 'info' });
    }
    return items.slice(0, 45);
  }

  function buildGeminiPrompt(chap, items) {
    const sample = items.slice(0, 12).map(it => '- ' + it.fr + (it.en ? ' (' + it.en + ')' : '')).join('\n');
    return [
      'Act as my friendly TEF/TCF Canada French voice tutor (A1/A2 spoken focus).',
      'Chapter: ' + chap.level + ' — ' + chap.title,
      '',
      'Rules for our voice session:',
      '1. Speak clearly in natural Canadian/standard French, then give a quick 1-line English hint if I hesitate.',
      '2. Drill me one sentence at a time — wait for my spoken answer before moving on.',
      '3. Correct pronunciation or grammar gently and have me repeat the fixed sentence once.',
      '4. Finish with a 45-second free-speaking mini-challenge using this chapter.',
      '',
      'Key phrases from this chapter to drill:',
      sample
    ].join('\n');
  }

  function stopSpeech() {
    isPlaying = false;
    clearTimeout(repeatTimer);
    repeatTimer = null;
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    updatePlayerUI();
  }

  function speakText(text, lang, rate, onDone) {
    if (!window.speechSynthesis) {
      if (onDone) setTimeout(onDone, 600);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'fr-FR';
      u.rate = rate || SPEEDS[speedIdx];
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (onDone) onDone();
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (onDone) onDone();
    }
  }

  // UI element references
  const ui = {};

  function showToast(msg) {
    if (!ui.toast) return;
    ui.toast.textContent = msg;
    ui.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 2200);
  }

  function awardXp(amount, label) {
    const today = todayKey();
    if (stats.lastDay !== today) {
      // Check if yesterday to increment streak, else start at 1
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yKey = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      stats.streak = (stats.lastDay === yKey) ? (stats.streak + 1) : 1;
      stats.todayXp = 0;
      stats.lastDay = today;
    }
    stats.totalXp += amount;
    stats.todayXp += amount;
    saveStats(stats);
    renderStats();
    showToast('+' + amount + ' XP' + (label ? ' · ' + label : ''));
  }

  function renderStats() {
    if (!ui.streakVal) return;
    ui.streakVal.textContent = String(stats.streak || 0);
    ui.xpVal.textContent = String(stats.totalXp || 0);
    const pct = Math.min(100, Math.round((stats.todayXp / DAILY_GOAL) * 100));
    ui.goalFill.style.width = pct + '%';
    ui.goalVal.textContent = stats.todayXp + ' / ' + DAILY_GOAL + ' XP';
  }

  function updatePlayerUI() {
    if (!ui.stage) return;
    const item = chapterItems[playerIdx] || { fr: '—', en: '' };
    ui.frLine.textContent = item.fr;
    ui.enLine.textContent = item.en || 'Tap Play to listen & repeat';
    ui.playerCount.textContent = (playerIdx + 1) + ' / ' + Math.max(1, chapterItems.length);
    const pct = chapterItems.length ? Math.round(((playerIdx + 1) / chapterItems.length) * 100) : 0;
    ui.playerFill.style.width = pct + '%';

    ui.stage.classList.toggle('playing', isPlaying);
    ui.playBtn.classList.toggle('playing', isPlaying);
    ui.playBtn.textContent = isPlaying ? '⏸ Pause' : '▶ Play Voice';
    if (!isPlaying) {
      ui.stage.classList.remove('repeating');
      ui.cueBadge.textContent = 'Listen & Repeat';
    }
  }

  function playCurrentLine() {
    if (!isPlaying) return;
    const item = chapterItems[playerIdx];
    if (!item) {
      stopSpeech();
      return;
    }
    ui.stage.classList.remove('repeating');
    ui.cueBadge.textContent = '🔊 Listening (French)...';
    updatePlayerUI();

    speakText(item.fr, 'fr-FR', SPEEDS[speedIdx], () => {
      if (!isPlaying) return;
      const afterFrench = () => {
        if (!isPlaying) return;
        const advance = () => {
          if (!isPlaying) return;
          if (playerIdx < chapterItems.length - 1) {
            playerIdx++;
            playCurrentLine();
          } else {
            stopSpeech();
            awardXp(15, 'Voice lesson complete!');
          }
        };

        if (repeatPauseOn) {
          ui.stage.classList.add('repeating');
          ui.cueBadge.textContent = '🎙️ Your turn — say it out loud!';
          repeatTimer = setTimeout(advance, 2400);
        } else {
          repeatTimer = setTimeout(advance, 550);
        }
      };

      if (item.en && item.en.length < 110) {
        ui.cueBadge.textContent = '💬 Meaning (English)...';
        speakText(item.en, 'en-US', Math.min(1.05, SPEEDS[speedIdx] + 0.05), afterFrench);
      } else {
        afterFrench();
      }
    });
  }

  // Flashcards helpers
  function resetFlashcards() {
    fcDeck = chapterItems.filter(it => it.fr && it.en).slice(0, 20);
    if (!fcDeck.length) fcDeck = chapterItems.slice(0, 15);
    fcIdx = 0;
    fcDone = 0;
    fcFlipped = false;
    renderFlashcard(false);
  }

  function renderFlashcard(autoSpeak) {
    if (!ui.fcCard) return;
    if (!fcDeck.length) {
      ui.fcSide.textContent = '🎉 Deck Complete!';
      ui.fcMain.textContent = 'Awesome work! Tap Reset to replay.';
      ui.fcHint.textContent = 'You earned XP for every card.';
      ui.fcCard.classList.remove('flipped');
      ui.fcProgFill.style.width = '100%';
      ui.fcProgCount.textContent = fcDone + ' mastered';
      return;
    }
    const card = fcDeck[0];
    ui.fcCard.classList.toggle('flipped', fcFlipped);
    if (!fcFlipped) {
      ui.fcSide.textContent = '🔊 French · Tap card to reveal meaning';
      ui.fcMain.textContent = card.fr;
      ui.fcHint.textContent = 'Tap to flip';
      if (autoSpeak) speakText(card.fr, 'fr-FR', SPEEDS[speedIdx]);
    } else {
      ui.fcSide.textContent = '💡 Meaning';
      ui.fcMain.textContent = card.en || card.fr;
      ui.fcHint.textContent = card.fr;
      if (autoSpeak && card.en) speakText(card.en, 'en-US', 1.0);
    }
    const total = fcDone + fcDeck.length;
    ui.fcProgFill.style.width = (total ? Math.round((fcDone / total) * 100) : 0) + '%';
    ui.fcProgCount.textContent = fcDone + ' / ' + total;
  }

  function syncAccountStatus() {
    const realAcct = document.getElementById('acctBtn');
    if (!realAcct || !ui.drawerAcctSub) return;
    const title = realAcct.getAttribute('title') || '';
    if (/signed in|sync/i.test(title) && !/sign in with google/i.test(title)) {
      ui.drawerAcctSub.textContent = 'Synced ✓';
    } else {
      ui.drawerAcctSub.textContent = 'Sign in';
    }
  }

  function syncChapter(classNum) {
    stopSpeech();
    currentClassNum = classNum;
    const chapters = ui.chapters || [];
    const chap = chapters.find(c => c.num === classNum) || { num: classNum, title: 'Chapter ' + classNum, level: 'A1', cls: 'a1' };
    const idx = chapters.findIndex(c => c.num === classNum);

    ui.lvlBadge.textContent = chap.level;
    ui.lvlBadge.className = 'v-lvl-badge ' + chap.cls;
    ui.chapName.textContent = chap.title;
    ui.chapPos.textContent = (idx >= 0 ? (idx + 1) + '/' + chapters.length : '');
    ui.prevBtn.disabled = idx <= 0;
    ui.nextBtn.disabled = idx < 0 || idx >= chapters.length - 1;

    // Extract voice items for this chapter
    chapterItems = extractChapterItems(classNum);
    playerIdx = 0;
    updatePlayerUI();
    resetFlashcards();

    // Update Gemini Live prompt
    ui.geminiPromptText = buildGeminiPrompt(chap, chapterItems);
    ui.geminiPreview.textContent = ui.geminiPromptText;

    // Collapse notes dropdown by default when changing chapters so Voice stays first
    document.body.classList.remove('v-notes-open');
    ui.notesToggleText.textContent = '📖 Show Full Chapter Notes (' + chap.title + ')';

    // Keep chapter picker highlight fresh
    renderChapterSheet();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderChapterSheet() {
    if (!ui.sheetList) return;
    ui.sheetList.textContent = '';
    const chapters = (ui.chapters || []).filter(c => sheetFilter === 'all' || c.cls === sheetFilter);
    chapters.forEach(c => {
      const row = el('button', 'v-chap-row' + (c.num === currentClassNum ? ' current' : ''));
      row.type = 'button';
      const badge = el('span', 'v-lvl-badge ' + c.cls, c.level);
      const name = el('span', '', c.title);
      const lists = document.querySelectorAll('.checklist[data-lesson="class' + c.num + '"]');
      let total = 0, checked = 0;
      lists.forEach(l => {
        total += l.querySelectorAll('input[type="checkbox"]').length;
        checked += l.querySelectorAll('input[type="checkbox"]:checked').length;
      });
      const dot = el('span', 'v-done-dot', total > 0 && checked === total ? '✅' : (checked > 0 ? checked + '/' + total : ''));
      row.append(badge, name, dot);
      row.addEventListener('click', () => {
        closeOverlays();
        if (typeof window.showClass === 'function') window.showClass(c.num);
      });
      ui.sheetList.appendChild(row);
    });
  }

  function closeOverlays() {
    ui.backdrop.classList.remove('open');
    ui.drawer.classList.remove('open');
    ui.sheet.classList.remove('open');
  }

  function buildUI() {
    ui.chapters = collectChapters();

    // Apply saved theme
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.add('v-dark');
    }

    const shell = el('div', 'v-shell');
    shell.id = 'voiceAppShell';

    // 1. Sticky Top Bar (Hamburger + Brand + Streak + XP)
    const topbar = el('header', 'v-topbar');
    const left = el('div', 'v-topbar-left');
    const hamBtn = el('button', 'v-hamburger', '☰');
    hamBtn.type = 'button';
    hamBtn.setAttribute('aria-label', 'Open menu');
    const brand = el('div', 'v-brand');
    brand.append(
      el('span', 'v-brand-title', 'French Voice'),
      el('span', 'v-brand-sub', 'TEF · TCF Canada')
    );
    left.append(hamBtn, brand);

    const statsWrap = el('div', 'v-stats');
    const streakPill = el('span', 'v-stat-pill streak');
    streakPill.append('🔥 ', ui.streakVal = el('span', '', '0'));
    const xpPill = el('span', 'v-stat-pill xp');
    xpPill.append('⚡ ', ui.xpVal = el('span', '', '0'), ' XP');
    statsWrap.append(streakPill, xpPill);
    topbar.append(left, statsWrap);

    // 2. Daily Goal Bar
    const goalStrip = el('div', 'v-goal-strip');
    const goalTrack = el('div', 'v-goal-track');
    ui.goalFill = el('div', 'v-goal-fill');
    goalTrack.appendChild(ui.goalFill);
    ui.goalVal = el('span', 'v-goal-val', '0 / 50 XP');
    goalStrip.append(el('span', 'v-goal-label', 'Daily Goal'), goalTrack, ui.goalVal);

    // 3. Chapter Switcher Strip
    const chapStrip = el('div', 'v-chap-strip');
    ui.prevBtn = el('button', 'v-nav-btn', '←');
    ui.prevBtn.type = 'button';
    ui.prevBtn.setAttribute('aria-label', 'Previous chapter');
    ui.nextBtn = el('button', 'v-nav-btn', '→');
    ui.nextBtn.type = 'button';
    ui.nextBtn.setAttribute('aria-label', 'Next chapter');

    const pickerBtn = el('button', 'v-chap-picker-btn');
    pickerBtn.type = 'button';
    const pickerLeft = el('span', 'v-chap-picker-text');
    ui.lvlBadge = el('span', 'v-lvl-badge a1', 'A1');
    ui.chapName = el('span', 'v-chap-name', 'Loading...');
    pickerLeft.append(ui.lvlBadge, ui.chapName);
    ui.chapPos = el('span', 'v-chap-pos', '');
    pickerBtn.append(pickerLeft, ui.chapPos, el('span', '', '▾'));
    chapStrip.append(ui.prevBtn, pickerBtn, ui.nextBtn);

    // 4. Main Voice Studio Card
    const studio = el('section', 'v-studio');
    const tabs = el('div', 'v-mode-tabs');
    const modeDefs = [
      { id: 'listen', ico: '🎧', label: 'Listen' },
      { id: 'cards', ico: '🃏', label: 'Flashcards' },
      { id: 'gemini', ico: '🎙️', label: 'Gemini Live' }
    ];
    const tabBtns = {};
    modeDefs.forEach(m => {
      const b = el('button', 'v-mode-tab' + (m.id === 'listen' ? ' active' : ''));
      b.type = 'button';
      b.append(el('span', 'v-ico', m.ico), el('span', '', m.label));
      b.addEventListener('click', () => {
        stopSpeech();
        activeMode = m.id;
        Object.keys(tabBtns).forEach(k => tabBtns[k].classList.toggle('active', k === m.id));
        Object.keys(panels).forEach(k => panels[k].classList.toggle('active', k === m.id));
        if (m.id === 'cards') renderFlashcard(false);
      });
      tabBtns[m.id] = b;
      tabs.appendChild(b);
    });

    const panels = {};

    // Panel 1: Hands-free Listen & Repeat
    const pListen = el('div', 'v-panel active');
    ui.stage = el('div', 'v-stage');
    const wave = el('div', 'v-wave');
    for (let i = 0; i < 5; i++) wave.appendChild(el('span'));
    ui.cueBadge = el('div', 'v-cue-badge', 'Listen & Repeat');
    ui.frLine = el('p', 'v-fr-line', '—');
    ui.enLine = el('p', 'v-en-line', '');
    ui.stage.append(wave, ui.cueBadge, ui.frLine, ui.enLine);

    const progRow = el('div', 'v-player-prog');
    const pTrack = el('div', 'v-player-track');
    ui.playerFill = el('div', 'v-player-fill');
    pTrack.appendChild(ui.playerFill);
    ui.playerCount = el('span', 'v-player-count', '1 / 1');
    progRow.append(pTrack, ui.playerCount);

    const ctrlRow = el('div', 'v-controls');
    const prevLineBtn = el('button', 'v-btn v-btn-skip', '⏮');
    prevLineBtn.type = 'button';
    prevLineBtn.setAttribute('aria-label', 'Previous line');
    ui.playBtn = el('button', 'v-btn v-btn-play', '▶ Play Voice');
    ui.playBtn.type = 'button';
    const nextLineBtn = el('button', 'v-btn v-btn-skip', '⏭');
    nextLineBtn.type = 'button';
    nextLineBtn.setAttribute('aria-label', 'Next line');
    ctrlRow.append(prevLineBtn, ui.playBtn, nextLineBtn);

    const optRow = el('div', 'v-options-row');
    const speedBtn = el('button', 'v-chip', '⚡ Speed: ' + SPEEDS[speedIdx] + '×');
    speedBtn.type = 'button';
    const pauseBtn = el('button', 'v-chip on', '🎙️ Repeat Pause: ON');
    pauseBtn.type = 'button';
    optRow.append(speedBtn, pauseBtn);
    pListen.append(ui.stage, progRow, ctrlRow, optRow);
    panels.listen = pListen;

    // Panel 2: Audio Flashcards
    const pCards = el('div', 'v-panel');
    const fcProgRow = el('div', 'v-player-prog');
    const fcTrack = el('div', 'v-player-track');
    ui.fcProgFill = el('div', 'v-player-fill');
    fcTrack.appendChild(ui.fcProgFill);
    ui.fcProgCount = el('span', 'v-player-count', '0 / 0');
    fcProgRow.append(fcTrack, ui.fcProgCount);

    ui.fcCard = el('div', 'v-fc-card');
    ui.fcSide = el('div', 'v-fc-side', '🔊 French');
    ui.fcMain = el('p', 'v-fc-main', '—');
    ui.fcHint = el('div', 'v-fc-hint', 'Tap to flip');
    ui.fcCard.append(ui.fcSide, ui.fcMain, ui.fcHint);

    const fcAudioRow = el('div', 'v-fc-audio-row');
    const fcHearBtn = el('button', 'v-chip', '🔊 Hear French');
    fcHearBtn.type = 'button';
    const fcSlowBtn = el('button', 'v-chip', '🐢 Slow 0.7×');
    fcSlowBtn.type = 'button';
    const fcResetBtn = el('button', 'v-chip', '↺ Reset');
    fcResetBtn.type = 'button';
    fcAudioRow.append(fcHearBtn, fcSlowBtn, fcResetBtn);

    const fcActRow = el('div', 'v-fc-actions');
    const againBtn = el('button', 'v-btn v-btn-again', '🔄 Again');
    againBtn.type = 'button';
    const gotItBtn = el('button', 'v-btn v-btn-gotit', '✅ Got It (+5 XP)');
    gotItBtn.type = 'button';
    fcActRow.append(againBtn, gotItBtn);
    pCards.append(fcProgRow, ui.fcCard, fcAudioRow, fcActRow);
    panels.cards = pCards;

    // Panel 3: Gemini Live Prompt
    const pGemini = el('div', 'v-panel');
    const gBox = el('div', 'v-gemini-box');
    gBox.append(
      el('h3', '', '🎙️ 1-Tap Gemini Live Voice Tutor'),
      el('p', '', 'Copy this tailored prompt, paste into Gemini Live, and practice speaking this exact chapter out loud.')
    );
    ui.geminiPreview = el('div', 'v-gemini-preview', '');
    gBox.appendChild(ui.geminiPreview);
    const copyGemBtn = el('button', 'v-btn v-btn-purple', '📋 Copy Gemini Live Prompt (+10 XP)');
    copyGemBtn.type = 'button';
    pGemini.append(gBox, copyGemBtn);
    panels.gemini = pGemini;

    studio.append(tabs, pListen, pCards, pGemini);

    // 5. Collapsible Full Notes Dropdown Button
    const notesBtn = el('button', 'v-notes-toggle');
    notesBtn.type = 'button';
    ui.notesToggleText = el('span', '', '📖 Show Full Chapter Notes');
    const notesChev = el('span', 'v-chev', '▼');
    notesBtn.append(ui.notesToggleText, notesChev);
    notesBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('v-notes-open');
      notesBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    shell.append(topbar, goalStrip, chapStrip, studio, notesBtn);
    document.body.insertBefore(shell, document.body.firstChild);

    // 6. Backdrop + Hamburger Drawer (Clear labeled Search, Login/Sync, Links, Theme)
    ui.backdrop = el('div', 'v-backdrop');
    ui.drawer = el('aside', 'v-drawer');
    ui.drawer.setAttribute('aria-label', 'Navigation menu');

    const dHead = el('div', 'v-drawer-head');
    dHead.append(el('span', 'v-drawer-title', 'Menu'));
    const dClose = el('button', 'v-close-btn', '✕');
    dClose.type = 'button';
    dClose.setAttribute('aria-label', 'Close menu');
    dHead.appendChild(dClose);

    const searchInput = el('input', 'v-drawer-search');
    searchInput.type = 'search';
    searchInput.placeholder = '🔍 Search chapters or French words...';
    const searchResults = el('div', 'v-drawer-results');

    const menuList = el('div', 'v-menu-list');
    // Google Sign-In / Cloud Sync
    const acctItem = el('button', 'v-menu-item');
    acctItem.type = 'button';
    ui.drawerAcctSub = el('span', 'v-mi-sub', 'Sign in');
    acctItem.append(el('span', '', '👤'), el('span', '', 'Google Account & Sync'), ui.drawerAcctSub);
    acctItem.addEventListener('click', () => {
      closeOverlays();
      const realAcct = document.getElementById('acctBtn');
      if (realAcct) realAcct.click();
    });

    // Dark / Light mode toggle
    const themeItem = el('button', 'v-menu-item');
    themeItem.type = 'button';
    const themeSub = el('span', 'v-mi-sub', document.body.classList.contains('v-dark') ? 'Dark' : 'Light');
    themeItem.append(el('span', '', '🌗'), el('span', '', 'Appearance'), themeSub);
    themeItem.addEventListener('click', () => {
      const dark = document.body.classList.toggle('v-dark');
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
      themeSub.textContent = dark ? 'Dark' : 'Light';
    });

    menuList.append(acctItem, themeItem);

    // Quick Study Tools & Pages
    const toolsList = el('div', 'v-menu-list');
    const pageLinks = [
      { ico: '🎙️', label: 'Speaking Practice (Full)', href: 'speaking.html' },
      { ico: '🗣️', label: 'Study Session', href: 'session.html' },
      { ico: '📅', label: 'Study Plan', href: 'plan.html' }
    ];
    pageLinks.forEach(p => {
      const a = el('a', 'v-menu-item');
      a.href = p.href;
      a.append(el('span', '', p.ico), el('span', '', p.label));
      toolsList.appendChild(a);
    });

    // Cheat Sheets quick jump
    const csList = el('div', 'v-menu-list');
    [
      { ico: '🟣', label: 'A1 Cheat Sheet', num: 64 },
      { ico: '🔴', label: 'A2 Cheat Sheet', num: 65 },
      { ico: '📌', label: 'Tenses at a Glance', num: 71 }
    ].forEach(cs => {
      const b = el('button', 'v-menu-item');
      b.type = 'button';
      b.append(el('span', '', cs.ico), el('span', '', cs.label));
      b.addEventListener('click', () => {
        closeOverlays();
        if (typeof window.showClass === 'function') {
          window.showClass(cs.num);
          document.body.classList.add('v-notes-open');
        }
      });
      csList.appendChild(b);
    });

    ui.drawer.append(
      dHead,
      el('div', 'v-drawer-section', 'Search'),
      searchInput,
      searchResults,
      el('div', 'v-drawer-section', 'Account & Theme'),
      menuList,
      el('div', 'v-drawer-section', 'Study Tools'),
      toolsList,
      el('div', 'v-drawer-section', 'Cheat Sheets'),
      csList
    );

    // 7. Chapter Picker Bottom Sheet
    ui.sheet = el('div', 'v-sheet');
    const sHead = el('div', 'v-drawer-head');
    sHead.append(el('span', 'v-drawer-title', '📚 Choose Chapter'));
    const sClose = el('button', 'v-close-btn', '✕');
    sClose.type = 'button';
    sHead.appendChild(sClose);

    const sTabs = el('div', 'v-sheet-tabs');
    [
      { id: 'all', label: 'All' },
      { id: 'a1', label: 'A1' },
      { id: 'a2', label: 'A2' },
      { id: 'b1', label: 'B1' },
      { id: 'ref', label: 'Cheat Sheets' }
    ].forEach(t => {
      const tb = el('button', 'v-chip' + (t.id === 'all' ? ' on' : ''), t.label);
      tb.type = 'button';
      tb.addEventListener('click', () => {
        sheetFilter = t.id;
        sTabs.querySelectorAll('.v-chip').forEach(x => x.classList.remove('on'));
        tb.classList.add('on');
        renderChapterSheet();
      });
      sTabs.appendChild(tb);
    });
    ui.sheetList = el('div', 'v-sheet-list');
    ui.sheet.append(sHead, sTabs, ui.sheetList);

    // 8. Toast
    ui.toast = el('div', 'v-toast');

    document.body.append(ui.backdrop, ui.drawer, ui.sheet, ui.toast);

    // Event bindings
    hamBtn.addEventListener('click', () => {
      syncAccountStatus();
      ui.backdrop.classList.add('open');
      ui.drawer.classList.add('open');
    });
    pickerBtn.addEventListener('click', () => {
      renderChapterSheet();
      ui.backdrop.classList.add('open');
      ui.sheet.classList.add('open');
    });
    ui.backdrop.addEventListener('click', closeOverlays);
    dClose.addEventListener('click', closeOverlays);
    sClose.addEventListener('click', closeOverlays);

    ui.prevBtn.addEventListener('click', () => {
      if (typeof window.previousChapter === 'function') window.previousChapter();
    });
    ui.nextBtn.addEventListener('click', () => {
      if (typeof window.nextChapter === 'function') window.nextChapter();
    });

    // Drawer live search
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      searchResults.textContent = '';
      if (!q) return;
      const matches = [];
      ui.chapters.forEach(c => {
        if (c.title.toLowerCase().includes(q) || c.level.toLowerCase() === q) {
          matches.push(c);
        } else {
          const card = document.getElementById('class' + c.num);
          if (card && card.textContent.toLowerCase().includes(q)) matches.push(c);
        }
      });
      matches.slice(0, 10).forEach(c => {
        const b = el('button', 'v-drawer-res', '[' + c.level + '] ' + c.title);
        b.type = 'button';
        b.addEventListener('click', () => {
          closeOverlays();
          if (typeof window.showClass === 'function') window.showClass(c.num);
        });
        searchResults.appendChild(b);
      });
      if (!matches.length) {
        searchResults.appendChild(el('div', 'v-goal-label', 'No matching chapters'));
      }
    });

    // Audio player controls
    ui.playBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopSpeech();
      } else {
        isPlaying = true;
        playCurrentLine();
      }
    });
    prevLineBtn.addEventListener('click', () => {
      const wasPlaying = isPlaying;
      stopSpeech();
      playerIdx = Math.max(0, playerIdx - 1);
      updatePlayerUI();
      if (wasPlaying) { isPlaying = true; playCurrentLine(); }
    });
    nextLineBtn.addEventListener('click', () => {
      const wasPlaying = isPlaying;
      stopSpeech();
      playerIdx = Math.min(chapterItems.length - 1, playerIdx + 1);
      updatePlayerUI();
      if (wasPlaying) { isPlaying = true; playCurrentLine(); }
    });
    speedBtn.addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      speedBtn.textContent = '⚡ Speed: ' + SPEEDS[speedIdx] + '×';
    });
    pauseBtn.addEventListener('click', () => {
      repeatPauseOn = !repeatPauseOn;
      pauseBtn.classList.toggle('on', repeatPauseOn);
      pauseBtn.textContent = '🎙️ Repeat Pause: ' + (repeatPauseOn ? 'ON' : 'OFF');
    });

    // Flashcard controls
    ui.fcCard.addEventListener('click', () => {
      if (!fcDeck.length) return;
      fcFlipped = !fcFlipped;
      renderFlashcard(true);
    });
    fcHearBtn.addEventListener('click', () => {
      if (fcDeck.length) speakText(fcDeck[0].fr, 'fr-FR', SPEEDS[speedIdx]);
    });
    fcSlowBtn.addEventListener('click', () => {
      if (fcDeck.length) speakText(fcDeck[0].fr, 'fr-FR', 0.7);
    });
    fcResetBtn.addEventListener('click', resetFlashcards);
    againBtn.addEventListener('click', () => {
      if (!fcDeck.length) return;
      const card = fcDeck.shift();
      fcDeck.push(card);
      fcFlipped = false;
      renderFlashcard(true);
    });
    gotItBtn.addEventListener('click', () => {
      if (!fcDeck.length) return;
      fcDeck.shift();
      fcDone++;
      fcFlipped = false;
      awardXp(5, 'Card mastered');
      renderFlashcard(fcDeck.length > 0);
    });

    // Gemini Live Copy button
    copyGemBtn.addEventListener('click', () => {
      const txt = ui.geminiPromptText || '';
      if (!txt) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          awardXp(10, 'Prompt copied! Paste in Gemini Live');
        }).catch(() => showToast('Copy failed — select text above'));
      } else {
        showToast('Copy not supported in this browser');
      }
    });

    // Wrap global showClass so every navigation (Prev/Next/Search/Swipe/Link) updates Voice Studio
    if (typeof window.showClass === 'function') {
      const origShowClass = window.showClass;
      window.showClass = function (classNum, direction) {
        origShowClass(classNum, direction);
        syncChapter(classNum);
      };
    }

    renderStats();
    document.body.classList.add('v-ready');

    // Sync with whichever chapter restoreLastViewedChapter() activated
    const activeCard = document.querySelector('.lesson-card.active');
    const initialNum = activeCard ? parseInt((activeCard.id || '').replace('class', ''), 10) : 1;
    syncChapter(Number.isFinite(initialNum) ? initialNum : 1);
  }

  window.addEventListener('DOMContentLoaded', () => {
    // Run right after index.html's own DOMContentLoaded restoreLastViewedChapter()
    setTimeout(buildUI, 0);
  });
})();
