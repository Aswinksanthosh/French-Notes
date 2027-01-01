/* ==========================================================================
   French-Notes · Gemini Live 5-Min Voice-First UI Controller
   Default screen = Gemini Live ONLY, auto-split into 5-minute parts per chapter.
   Full Notes stay closed behind a drag-handle dropdown button underneath.
   Search, Google Sign-In/Sync, Cheat Sheets & extra pages live in ☰ Menu.
   ========================================================================== */
(function () {
  'use strict';

  const APP_VERSION = 'v17';
  const XP_KEY = 'fn_voice_xp_v1';
  const PARTS_KEY = 'fn_gem_parts_v1';
  const THEME_KEY = 'fn_voice_theme_v1';
  const DAILY_GOAL = 50;
  const ITEMS_PER_5MIN = 8;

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

  function loadDoneParts() {
    try { return JSON.parse(localStorage.getItem(PARTS_KEY) || '{}'); } catch (e) { return {}; }
  }

  function saveDoneParts(map) {
    try { localStorage.setItem(PARTS_KEY, JSON.stringify(map)); } catch (e) {}
  }

  let stats = loadStats();
  let doneParts = loadDoneParts();
  let currentClassNum = null;
  let toastTimer = null;
  let sheetFilter = 'all';

  const ui = {};

  function cleanText(s) {
    return (s || '').replace(/\s+/g, ' ').replace(/[🔊🎧📋]/g, '').trim();
  }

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
        const timeEl = a.querySelector('.study-time');
        const minsMatch = timeEl ? (timeEl.textContent || '').match(/(\d+)\s*min/i) : null;
        const estMinutes = minsMatch ? parseInt(minsMatch[1], 10) : 15;
        const clone = a.cloneNode(true);
        clone.querySelectorAll('.study-time').forEach(s => s.remove());
        const title = clone.textContent.replace(/^📌\s*|^📘\s*/, '').trim();
        list.push({ num, title, level: g.level, cls: g.cls, estMinutes });
      });
    });
    return list;
  }

  function extractChapterData(classNum) {
    const items = [];
    const headings = [];
    const seen = new Set();

    const pushItem = (fr, en) => {
      const f = cleanText(fr);
      const e = cleanText(en);
      if (!f || f.length < 2) return;
      const key = f.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ fr: f, en: e });
    };

    // 1. Pull scripted speaking drills if speaking-data.js covers this chapter
    if (Array.isArray(window.SPEAKING_CHAPTERS)) {
      const sp = window.SPEAKING_CHAPTERS.find(c => c.ready && Array.isArray(c.covers) && c.covers.includes(classNum));
      if (sp && Array.isArray(sp.drills)) {
        sp.drills.forEach(d => {
          if (d.title) headings.push(cleanText(d.title));
          (d.items || []).forEach(it => {
            if (it.fr) pushItem(it.fr, it.en || it.cue || '');
          });
        });
      }
    }

    // 2. Pull subheadings, note sections, & French/English phrases from the chapter DOM
    const card = document.getElementById('class' + classNum);
    const sections = []; // [{ heading, nodes }]
    if (card) {
      let currentSec = { heading: '', nodes: [] };
      Array.from(card.children).forEach(child => {
        if (child.matches('h2, .copy-btn, .copy-hint, .progress-label, .progress-bar-wrap, .checklist, .section-summary-btn')) return;
        if (child.tagName === 'H3') {
          if (currentSec.heading || currentSec.nodes.length) sections.push(currentSec);
          const t = cleanText(child.textContent);
          if (t && !headings.includes(t)) headings.push(t);
          currentSec = { heading: t, nodes: [child] };
        } else {
          currentSec.nodes.push(child);
        }
      });
      if (currentSec.heading || currentSec.nodes.length) sections.push(currentSec);

      card.querySelectorAll('tr').forEach(tr => {
        const cells = tr.querySelectorAll('td');
        if (cells.length < 2) return;
        const frEl = cells[0].querySelector('.fr') || cells[0];
        const hasFr = !!cells[0].querySelector('.fr');
        if (!hasFr && !cells[1].querySelector('.fr')) return;
        const frText = hasFr ? frEl.textContent : cells[1].querySelector('.fr').textContent;
        const enText = hasFr ? cells[cells.length - 1].textContent : cells[0].textContent;
        if (cleanText(frText) !== cleanText(enText)) {
          pushItem(frText, enText);
        }
      });

      card.querySelectorAll('li, p').forEach(block => {
        if (block.closest('.checklist') || block.closest('table')) return;
        const frSpans = block.querySelectorAll('.fr');
        if (frSpans.length === 1) {
          const frTxt = cleanText(frSpans[0].textContent);
          const full = cleanText(block.textContent);
          let enTxt = full.replace(frTxt, '').replace(/^[\s\-–—:→=·]+/, '').trim();
          if (enTxt.length > 130) enTxt = enTxt.slice(0, 127) + '...';
          pushItem(frTxt, enTxt);
        }
      });

      if (items.length < 4) {
        card.querySelectorAll('.fr').forEach(sp => pushItem(sp.textContent, ''));
      }
    }

    return { items: items.slice(0, 48), headings, sections };
  }

  // Split a chapter into focused 5-minute Gemini Live sessions (uses pre-authored A2 data when available,
  // and always builds prompts via the single shared gemini-rules.js file!)
  function splitInto5MinParts(chap, data) {
    const sections = data.sections || [];
    const buildPrompt = (partObj) => {
      if (typeof window.buildGeminiLivePrompt === 'function') {
        return window.buildGeminiLivePrompt(chap, partObj);
      }
      return 'Practice ' + chap.title + ' (Part ' + partObj.index + ' of ' + partObj.total + ')';
    };

    // 1. Use pre-authored 5-minute A2 sessions from a2-gemini-data.js when available
    const pre = window.A2_GEMINI_LIVE && window.A2_GEMINI_LIVE[chap.num];
    if (pre && Array.isArray(pre.parts) && pre.parts.length) {
      const numParts = pre.parts.length;
      return pre.parts.map((p, i) => {
        const secStart = Math.floor((i * sections.length) / numParts);
        const secEnd = Math.floor(((i + 1) * sections.length) / numParts);
        const partSections = sections.slice(secStart, secEnd);
        const partObj = {
          index: p.index || (i + 1),
          total: p.total || numParts,
          focus: p.focus || chap.title,
          teachingStyle: p.teachingStyle || '',
          teachSteps: Array.isArray(p.teachSteps) ? p.teachSteps : [],
          trapAlert: p.trapAlert || '',
          phrases: p.phrases || [],
          challenge: p.challenge || ''
        };
        const styleTag = partObj.teachingStyle ? partObj.teachingStyle.split('—')[0].trim() : '';
        return {
          index: partObj.index,
          total: partObj.total,
          key: 'c' + chap.num + '_p' + partObj.index,
          title: 'Part ' + partObj.index + ' of ' + partObj.total,
          subtitle: partObj.focus,
          styleTag,
          phraseCount: partObj.phrases.length,
          items: partObj.phrases,
          sections: partSections,
          prompt: buildPrompt(partObj)
        };
      });
    }

    // 2. Dynamic 5-min split for A1 / B1 / Reference chapters (also uses gemini-rules.js!)
    const items = data.items;
    const headings = data.headings;

    let numParts = Math.ceil(items.length / ITEMS_PER_5MIN);
    if (numParts < 1) numParts = 1;
    if (items.length >= 10 && numParts < 2) numParts = 2;
    if (chap.estMinutes >= 40 && items.length >= 15 && numParts < 3) numParts = 3;
    if (numParts > 5) numParts = 5;

    const parts = [];
    const perPart = Math.ceil(items.length / numParts) || 0;

    for (let i = 0; i < numParts; i++) {
      const slice = items.slice(i * perPart, (i + 1) * perPart);
      const secStart = Math.floor((i * sections.length) / numParts);
      const secEnd = Math.floor(((i + 1) * sections.length) / numParts);
      const partSections = sections.slice(secStart, secEnd);

      const hStart = Math.floor((i * headings.length) / numParts);
      const hEnd = Math.max(hStart + 1, Math.floor(((i + 1) * headings.length) / numParts));
      const subTopics = partSections.map(s => s.heading).filter(Boolean).slice(0, 2);
      const fallbackTopics = headings.slice(hStart, hEnd).slice(0, 2);
      const chosenTopics = subTopics.length ? subTopics : fallbackTopics;

      const subtitle = chosenTopics.length
        ? chosenTopics.join(' · ')
        : (slice.length ? slice.slice(0, 2).map(x => x.fr).join(' · ') : 'Spoken practice & review');

      const partObj = {
        index: i + 1,
        total: numParts,
        focus: subtitle,
        phrases: slice,
        challenge: i === numParts - 1 ? ('Have me speak for 45–60 seconds in French using patterns from "' + chap.title + '".') : ''
      };

      parts.push({
        index: partObj.index,
        total: partObj.total,
        key: 'c' + chap.num + '_p' + partObj.index,
        title: 'Part ' + partObj.index + ' of ' + partObj.total,
        subtitle,
        phraseCount: slice.length,
        items: slice,
        sections: partSections,
        prompt: buildPrompt(partObj)
      });
    }
    return parts;
  }

  function buildPartNotesContent(part) {
    const frag = document.createDocumentFragment();

    // Show this part's real note sections from the chapter if available
    if (part.sections && part.sections.length) {
      part.sections.forEach(sec => {
        sec.nodes.forEach(node => {
          const clone = node.cloneNode(true);
          // Remove duplicate IDs so page IDs stay unique
          clone.removeAttribute('id');
          clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
          // Wire blue .fr spans to speakFrench if available
          clone.querySelectorAll('.fr').forEach(sp => {
            sp.addEventListener('click', () => {
              if (typeof window.speakFrench === 'function') {
                window.speakFrench(sp.textContent.trim(), sp);
              }
            });
          });
          frag.appendChild(clone);
        });
      });
      return frag;
    }

    // Fallback: crisp French ↔ English table for this part's phrases
    if (part.items && part.items.length) {
      const tbl = el('table');
      const thead = el('thead');
      const htr = el('tr');
      htr.append(el('th', '', 'French (tap to hear)'), el('th', '', 'Meaning'));
      thead.appendChild(htr);
      tbl.appendChild(thead);
      const tbody = el('tbody');
      part.items.forEach(it => {
        const tr = el('tr');
        const tdFr = el('td');
        const sp = el('span', 'fr', it.fr);
        sp.addEventListener('click', () => {
          if (typeof window.speakFrench === 'function') window.speakFrench(it.fr, sp);
        });
        tdFr.appendChild(sp);
        tr.append(tdFr, el('td', '', it.en || '—'));
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      frag.appendChild(tbl);
      return frag;
    }

    frag.appendChild(el('p', '', 'No extra notes for this part.'));
    return frag;
  }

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

  function renderParts(chap, parts) {
    ui.partsList.textContent = '';
    let completedCount = 0;
    parts.forEach(p => { if (doneParts[p.key]) completedCount++; });

    const totalMins = parts.length * 5;
    ui.studioMeta.textContent = parts.length + (parts.length === 1 ? ' session · 5 min' : ' sessions · ' + totalMins + ' min');
    ui.partsCount.textContent = completedCount + ' / ' + parts.length + ' done';
    ui.partsFill.style.width = (parts.length ? Math.round((completedCount / parts.length) * 100) : 0) + '%';

    parts.forEach(part => {
      const isDone = !!doneParts[part.key];
      const card = el('div', 'v-part-card' + (isDone ? ' done' : ''));

      const top = el('div', 'v-part-top');
      const label = el('div', 'v-part-label', (isDone ? '✅ ' : '🎙️ ') + part.title);
      const badge = el('span', 'v-part-time', isDone ? 'Done' : '5 min');
      top.append(label, badge);

      const styleEl = part.styleTag ? el('div', 'v-style-tag', '✨ ' + part.styleTag) : null;
      const topics = el('p', 'v-part-topics', part.subtitle + (part.phraseCount ? ' (' + part.phraseCount + ' drills)' : ''));

      const actions = el('div', 'v-part-actions');
      const copyBtn = el('button', 'v-btn-gem', isDone ? '📋 Replay Part ' + part.index : '🎙️ Start Part ' + part.index + ' · Gemini Live');
      copyBtn.type = 'button';

      const peekBtn = el('button', 'v-btn-peek', 'Prompt ▾');
      peekBtn.type = 'button';

      const preview = el('div', 'v-part-preview', part.prompt);

      // Per-part Notes drag-handle dropdown button (hidden by default!)
      const notesBtn = el('button', 'v-part-notes-btn');
      notesBtn.type = 'button';
      notesBtn.setAttribute('aria-expanded', 'false');
      const dragBar = el('span', 'v-drag-bar');
      const nRow = el('div', 'v-part-notes-row');
      const nLabel = el('span', '', '📖 Notes · Part ' + part.index);
      const nChev = el('span', 'v-chev', '▼');
      nRow.append(nLabel, nChev);
      notesBtn.append(dragBar, nRow);

      const notesBody = el('div', 'v-part-notes-body');
      let notesBuilt = false;

      notesBtn.addEventListener('click', () => {
        if (!notesBuilt) {
          notesBody.appendChild(buildPartNotesContent(part));
          notesBuilt = true;
        }
        const open = card.classList.toggle('notes-open');
        notesBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      copyBtn.addEventListener('click', () => {
        const markDone = () => {
          const firstTime = !doneParts[part.key];
          doneParts[part.key] = true;
          saveDoneParts(doneParts);
          if (firstTime) {
            awardXp(10, 'Part ' + part.index + ' copied! Paste in Gemini Live');
          } else {
            showToast('Copied Part ' + part.index + ' — paste in Gemini Live!');
          }
          renderParts(chap, parts);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(part.prompt).then(markDone).catch(() => {
            showToast('Copy failed — tap Prompt to copy manually');
          });
        } else {
          showToast('Tap Prompt to select & copy');
        }
      });

      peekBtn.addEventListener('click', () => {
        const open = card.classList.toggle('peeking');
        peekBtn.textContent = open ? 'Hide ▴' : 'Prompt ▾';
      });

      actions.append(copyBtn, peekBtn);
      card.append(top);
      if (styleEl) card.append(styleEl);
      card.append(topics, actions, preview, notesBtn, notesBody);
      ui.partsList.appendChild(card);
    });
  }

  function syncChapter(classNum) {
    currentClassNum = classNum;
    const chapters = ui.chapters || [];
    const chap = chapters.find(c => c.num === classNum) || { num: classNum, title: 'Chapter ' + classNum, level: 'A1', cls: 'a1', estMinutes: 15 };
    const idx = chapters.findIndex(c => c.num === classNum);

    ui.lvlBadge.textContent = chap.level;
    ui.lvlBadge.className = 'v-lvl-badge ' + chap.cls;
    ui.chapName.textContent = chap.title;
    ui.chapPos.textContent = (idx >= 0 ? (idx + 1) + '/' + chapters.length : '');
    ui.prevBtn.disabled = idx <= 0;
    ui.nextBtn.disabled = idx < 0 || idx >= chapters.length - 1;

    // Split chapter into 5-minute Gemini Live sessions
    const data = extractChapterData(classNum);
    const parts = splitInto5MinParts(chap, data);
    renderParts(chap, parts);

    // Default: full raw chapter collapsed (each Part card has its own Notes dropdown)
    document.body.classList.remove('v-notes-open');
    ui.notesTitle.textContent = 'Full chapter checklist & raw notes (' + chap.title + ')';
    ui.notesSub.textContent = ' ▾';

    renderChapterSheet();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function getPlanChapterIds() {
    const ids = [];
    if (typeof W !== 'undefined' && Array.isArray(W)) {
      W.forEach(day => (day.b || []).forEach(blk => (blk.c || []).forEach(n => {
        if (!ids.includes(n)) ids.push(n);
      })));
    }
    return ids.length ? ids : [20, 60, 62, 44, 85, 22, 54];
  }

  function renderChapterSheet() {
    if (!ui.sheetList) return;
    ui.sheetList.textContent = '';
    const q = (ui.sheetQuery || '').trim().toLowerCase();
    let chapters = ui.chapters || [];
    if (sheetFilter === 'plan') {
      const planIds = getPlanChapterIds();
      chapters = planIds.map(id => chapters.find(c => c.num === id)).filter(Boolean);
    } else if (sheetFilter !== 'all') {
      chapters = chapters.filter(c => c.cls === sheetFilter);
    }
    if (q) {
      chapters = chapters.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.level.toLowerCase().includes(q)
      );
    }
    if (ui.sheetTitle) {
      ui.sheetTitle.textContent = '📚 Choose Chapter (' + chapters.length + ')';
    }
    if (!chapters.length) {
      ui.sheetList.appendChild(el('div', 'v-goal-label', 'No matching chapters'));
      return;
    }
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

  function lockBodyScroll(lock) {
    document.documentElement.classList.toggle('v-modal-open', !!lock);
    document.body.classList.toggle('v-modal-open', !!lock);
  }

  function closeOverlays() {
    ui.backdrop.classList.remove('open');
    ui.drawer.classList.remove('open');
    ui.sheet.classList.remove('open');
    document.body.classList.remove('v-sheet-open');
    lockBodyScroll(false);
  }

  function buildUI() {
    ui.chapters = collectChapters();

    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.add('v-dark');
    }

    const shell = el('div', 'v-shell');
    shell.id = 'voiceAppShell';

    // 1. Sticky Top Bar (☰ Hamburger + Brand/v15 + Resume + Streak + XP)
    const topbar = el('header', 'v-topbar');
    const left = el('div', 'v-topbar-left');
    const hamBtn = el('button', 'v-hamburger', '☰');
    hamBtn.type = 'button';
    hamBtn.setAttribute('aria-label', 'Open menu');
    const brand = el('div', 'v-brand');
    const subRow = el('div', 'v-brand-sub-row');
    subRow.append(
      el('span', 'v-ver-pill', APP_VERSION),
      el('span', 'v-brand-sub', '5-Min Voice')
    );
    brand.append(
      el('span', 'v-brand-title', 'French Voice'),
      subRow
    );
    left.append(hamBtn, brand);

    const statsWrap = el('div', 'v-stats');
    const resumeBtn = el('button', 'v-resume-btn', 'Resume');
    resumeBtn.type = 'button';
    resumeBtn.setAttribute('aria-label', 'Resume current study progress');
    resumeBtn.addEventListener('click', () => {
      const realStart = document.getElementById('howtoStart');
      if (realStart) {
        realStart.click();
        const nameEl = document.getElementById('howtoStartName');
        const label = nameEl && nameEl.textContent ? nameEl.textContent.replace(/^·\s*/, '').trim() : '';
        showToast(label ? 'Resumed · ' + label : 'Resumed current study!');
      }
    });
    const streakPill = el('span', 'v-stat-pill streak');
    streakPill.append('🔥 ', ui.streakVal = el('span', '', '0'));
    const xpPill = el('span', 'v-stat-pill xp');
    xpPill.append('⚡ ', ui.xpVal = el('span', '', '0'));
    statsWrap.append(resumeBtn, streakPill, xpPill);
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

    // 4. Gemini Live 5-Minute Sessions Studio (Default Home Screen)
    const studio = el('section', 'v-studio');
    const sHead = el('div', 'v-studio-head');
    sHead.append(
      el('div', 'v-studio-title', '🎙️ Gemini Live Sessions'),
      ui.studioMeta = el('span', 'v-studio-meta', '5 min')
    );
    const sSub = el('p', 'v-studio-sub', 'Each chapter is split into focused 5-minute voice sprints. Tap a button, paste into Gemini Live, and speak!');

    const pProg = el('div', 'v-parts-prog');
    const pTrack = el('div', 'v-parts-track');
    ui.partsFill = el('div', 'v-parts-fill');
    pTrack.appendChild(ui.partsFill);
    ui.partsCount = el('span', 'v-parts-count', '0 / 1 done');
    pProg.append(pTrack, ui.partsCount);

    ui.partsList = el('div', 'v-parts-list');
    studio.append(sHead, sSub, pProg, ui.partsList);

    // 5. Optional subtle toggle for the raw full chapter & original checklist
    const fullLink = el('button', 'v-full-notes-link');
    fullLink.type = 'button';
    fullLink.setAttribute('aria-expanded', 'false');
    ui.notesTitle = el('span', '', 'Full chapter checklist & raw notes');
    ui.notesSub = el('span', '', ' ▾');
    fullLink.append(ui.notesTitle, ui.notesSub);

    fullLink.addEventListener('click', () => {
      const open = document.body.classList.toggle('v-notes-open');
      fullLink.setAttribute('aria-expanded', open ? 'true' : 'false');
      ui.notesSub.textContent = open ? ' ▴' : ' ▾';
    });

    shell.append(topbar, goalStrip, chapStrip, studio, fullLink);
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
    const acctItem = el('button', 'v-menu-item');
    acctItem.type = 'button';
    ui.drawerAcctSub = el('span', 'v-mi-sub', 'Sign in');
    acctItem.append(el('span', '', '👤'), el('span', '', 'Google Account & Sync'), ui.drawerAcctSub);
    acctItem.addEventListener('click', () => {
      closeOverlays();
      const realAcct = document.getElementById('acctBtn');
      if (realAcct) realAcct.click();
    });

    const themeItem = el('button', 'v-menu-item');
    themeItem.type = 'button';
    const themeSub = el('span', 'v-mi-sub', document.body.classList.contains('v-dark') ? 'Dark' : 'Light');
    themeItem.append(el('span', '', '🌗'), el('span', '', 'Appearance'), themeSub);
    themeItem.addEventListener('click', () => {
      const dark = document.body.classList.toggle('v-dark');
      document.documentElement.classList.toggle('v-dark', dark);
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
      themeSub.textContent = dark ? 'Dark' : 'Light';
    });

    menuList.append(acctItem, themeItem);

    const toolsList = el('div', 'v-menu-list');
    [
      { ico: '🎙️', label: 'Speaking Practice (Full)', href: 'speaking.html' },
      { ico: '🗣️', label: 'Study Session', href: 'session.html' },
      { ico: '📅', label: 'Study Plan', href: 'plan.html' }
    ].forEach(p => {
      const a = el('a', 'v-menu-item');
      a.href = p.href;
      a.append(el('span', '', p.ico), el('span', '', p.label));
      toolsList.appendChild(a);
    });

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
          ui.notesSub.textContent = 'Tap to hide';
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
    const shHead = el('div', 'v-drawer-head');
    ui.sheetTitle = el('span', 'v-drawer-title', '📚 Choose Chapter');
    shHead.append(ui.sheetTitle);
    const shClose = el('button', 'v-close-btn', '✕');
    shClose.type = 'button';
    shHead.appendChild(shClose);

    const sheetSearch = el('input', 'v-sheet-search');
    sheetSearch.type = 'search';
    sheetSearch.placeholder = '🔍 Filter chapters (e.g. Futur Simple, A2)...';
    sheetSearch.addEventListener('input', () => {
      ui.sheetQuery = sheetSearch.value;
      renderChapterSheet();
    });

    const sTabs = el('div', 'v-sheet-tabs');
    [
      { id: 'plan', label: '🎯 Plan' },
      { id: 'a2', label: 'A2' },
      { id: 'all', label: 'All' },
      { id: 'a1', label: 'A1' },
      { id: 'b1', label: 'B1' },
      { id: 'ref', label: 'Cheat Sheets' }
    ].forEach(t => {
      const tb = el('button', 'v-chip' + (t.id === 'all' ? ' on' : ''), t.label);
      tb.type = 'button';
      tb.addEventListener('click', () => {
        sheetFilter = t.id;
        sTabs.querySelectorAll('.v-chip').forEach(x => x.classList.remove('on'));
        tb.classList.add('on');
        ui.sheetList.scrollTop = 0;
        renderChapterSheet();
      });
      sTabs.appendChild(tb);
    });
    const sheetSticky = el('div', 'v-sheet-sticky');
    sheetSticky.append(shHead, sheetSearch, sTabs);
    ui.sheetList = el('div', 'v-sheet-list');
    ui.sheet.append(sheetSticky, ui.sheetList);

    // 8. Toast
    ui.toast = el('div', 'v-toast');
    document.body.append(ui.backdrop, ui.drawer, ui.sheet, ui.toast);

    // Event bindings
    hamBtn.addEventListener('click', () => {
      syncAccountStatus();
      lockBodyScroll(true);
      ui.backdrop.classList.add('open');
      ui.drawer.classList.add('open');
    });
    pickerBtn.addEventListener('click', () => {
      renderChapterSheet();
      document.body.classList.add('v-sheet-open');
      ui.sheet.classList.add('open');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    ui.backdrop.addEventListener('click', closeOverlays);
    dClose.addEventListener('click', closeOverlays);
    shClose.addEventListener('click', closeOverlays);

    ui.prevBtn.addEventListener('click', () => {
      if (typeof window.previousChapter === 'function') window.previousChapter();
    });
    ui.nextBtn.addEventListener('click', () => {
      if (typeof window.nextChapter === 'function') window.nextChapter();
    });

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

    if (typeof window.showClass === 'function') {
      const origShowClass = window.showClass;
      window.showClass = function (classNum, direction) {
        origShowClass(classNum, direction);
        syncChapter(classNum);
      };
    }

    renderStats();
    document.body.classList.add('v-ready');

    const activeCard = document.querySelector('.lesson-card.active');
    const initialNum = activeCard ? parseInt((activeCard.id || '').replace('class', ''), 10) : 1;
    syncChapter(Number.isFinite(initialNum) ? initialNum : 1);
  }

  window.addEventListener('DOMContentLoaded', buildUI);
})();
