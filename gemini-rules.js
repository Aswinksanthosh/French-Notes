/* ==========================================================================
   gemini-rules.js — SINGLE shared source of truth for ALL Gemini Live prompts.
   Edit ONLY this file to change Gemini's voice persona, pacing, correction
   style, or 5-minute sprint rules across every chapter in A1, A2, and B1.
   ========================================================================== */
(function () {
  'use strict';

  const GEMINI_LIVE_RULES = {
    persona: 'Act as my friendly TEF/TCF Canada French Voice Tutor (Gemini Live — STRICT 5-MINUTE SESSION).',
    rules: [
      'Keep this entire voice sprint strictly around 5 minutes (fast, encouraging, zero long textbook lectures).',
      'Speak naturally in clear French (standard / Canadian French). Give a quick 1-line English hint only if I hesitate.',
      'Drill ONE phrase or pattern at a time — pause and wait for my spoken French answer before moving on.',
      'When I make a pronunciation, gender, or verb mistake, correct it gently in 1 short sentence and have me repeat the fixed version once.',
      'Never dump long lists or read markdown symbols out loud — keep it conversational like a real speaking coach.'
    ],
    midWrap: 'Finish the last 45 seconds with 2 rapid-fire recall questions, then tell me I am ready for the next 5-minute part!',
    finalWrap: 'Finish the last 60 seconds with a mini TEF/TCF Canada speaking speed-round mixing everything from this part!'
  };

  function buildGeminiLivePrompt(chap, part) {
    const isLast = part.index === part.total;
    const phrases = Array.isArray(part.phrases) && part.phrases.length
      ? part.phrases.map(p => '- ' + p.fr + (p.en ? ' (' + p.en + ')' : '')).join('\n')
      : '- Practice core spoken sentences for ' + chap.title;

    const lines = [
      GEMINI_LIVE_RULES.persona,
      'Chapter: ' + chap.level + ' — ' + chap.title + ' (Part ' + part.index + ' of ' + part.total + ' · 5 min)',
      part.focus ? 'Focus: ' + part.focus : '',
      '',
      'Common Rules:',
      ...GEMINI_LIVE_RULES.rules.map((r, idx) => (idx + 1) + '. ' + r),
      (GEMINI_LIVE_RULES.rules.length + 1) + '. ' + (isLast ? GEMINI_LIVE_RULES.finalWrap : GEMINI_LIVE_RULES.midWrap),
      '',
      'Items to drill in this 5-min part:',
      phrases
    ];

    if (part.challenge) {
      lines.push('', '60-second wrap-up challenge:', part.challenge);
    }

    return lines.filter(line => line !== null && line !== undefined).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  window.GEMINI_LIVE_RULES = GEMINI_LIVE_RULES;
  window.buildGeminiLivePrompt = buildGeminiLivePrompt;
})();
