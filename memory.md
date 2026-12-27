# memory.md

Read this first in a new chat. Last updated 2026-12-23. It is short on purpose (keep it to one screen; long history stays in the other files and is read only when needed): this repository is **public**, so no personal details are kept here.

## What this project is
French-Notes: the owner's French study site (GitHub Pages) with class notes, a plan page and word lists.

## How the owner wants to be helped
- The owner is a beginner and wants to spend as few AI tokens as possible: ask short questions before building anything big, then answer directly. Be friendly and brief.
- Put what must be read after a 👉. Say what a feature is first, then when it is needed.
- After any change to a page, route, upload, login, stored data or published content, end the reply with a 🚨 section in plain words: real problems and fixes, or "Checked: nothing risky found (this is not a guarantee)", plus what could not be checked.
- Each command to run goes in its own code block.
- Voice typing: "best site", "bear site" and similar mean **Bazzite** (a Linux system).
- **Only the `main` branch. Do not create extra branches.** Push straight to `main` (the owner allowed it); run the tests first and say if they could not run. If a tool forces a temporary branch, merge it at once and tell the owner which branch to delete.
- **At the end of every task, update this file** (state, open items, the date). The owner should never have to ask. Mark facts older than a month "check first".
- Save tokens: ask one or two questions before a big build and build only the smallest first step; give one short command per line and say which system it is for (Windows or Bazzite) and which folder to run it in; mark anything unverified; do not read very large history files whole, search them.
- Only the `main` branch is used. Never put secrets, keys, pairing codes, addresses, videos or personal data in this repository.

## Raw class material (B1 and later)
- Raw files (videos, SRT files, PDFs, Word files) stay on the owner's computer in the git-ignored folders `RawFiles/` (current) and `B1/` (`.gitignore` has `/RawFiles/` and `/B1/`). Never commit them; only processed notes go into the site.
- Cloud sessions could not read the owner's local folders on 2026-12-21 (check first, this may change). Text, PDF and Word files reach Claude as chat attachments; a video must be turned into an `.srt` file first.

## State (2026-12-22; the lines below it are from 2026-12-21)
- **Offline mode** (`service-worker.js`): network first, saved copy when offline or slow, cache `french-notes-<VERSION>`; bump `VERSION` when you change the worker. Tested in a phone-sized headless browser, **not yet on a real phone** (ask the owner to open the site once, switch on aeroplane mode and reopen it).
- **Checks:** run `node tools/check.mjs` before pushing (GitHub runs it on every push: `.github/workflows/check.yml`). The standing "fix the mistakes" list in `context.md` is ticked except: emulator test of `firestore.rules`, real-phone test, mobile/accessibility audit, backups (vault).
- Open question for the owner: the site has Google sign-in and cloud sync but no short privacy note (what is stored: progress only, in Google Firebase; how to delete it). Not a lawyer: offer to draft one.
- Nav has five sections: A1, A2, **B1 Classes** (85: B1 Class 1, plus-que-parfait + asking questions, a normal chapter with checkboxes, `.level-content.b1c`, built from the class recordings 2026-12-23; next B1 classes become 86, 87... right after 70 in `classOrder`, not in `REFERENCE`), Cheat Sheets & Reference (64, 65, 71) and **B1 Revision** (72 to 84: Edito B1 Units 1 to 12 as 13 vocabulary pages with French | English tables, no checkboxes, optional Gemini button). B1 grammar is finished; B1 is revision only. Done 2026-12-21.
- **Speaking Practice** (`speaking.html` + `speaking-data.js`, a 🎙️ button in the top icon row next to 🗣️, added 2026-12-26): 24-chapter TEF/TCF Canada Speaking-First A1+A2 track covering all 66 A1+A2 reading chapters. Ready now: A1 Ch 1–3 + A2 Ch 13–14 (Passé Composé `avoir`/Passé Récent and `être`/Reflexives) with (1) a 1-tap **Copy Gemini Live Prompt** (15–20 min audio-only flow: 60–90s interactive mini-lectures + Michel Thomas drills + Pimsleur spaced recall + TEF/TCF role-play + 4/3/2 fast replay + strict anti-yes-man correction rules) and (2) an optional bilingual EN/FR **Phone TTS Lecture** player (Play/Pause/Stop/Speed). Progress (`speaking_done` / sessions) is stored in `localStorage` (`speaking_progress_v1`). Remaining chapters are queued on the roadmap.
- **Study Session** (`session.html`, a 🗣️ button in the top icon row of the home screen, next to 🔍 📅 👤): paste a paragraph, tap a word for its meaning (free MyMemory service, cached on the device) and it is spoken at once (switch `study_autosay`, flashcards too), say it (browser speech recognition: Chrome on Android works, Brave does not, iPhone Home Screen apps cannot), save words and review them with spaced repetition, a dictation mode (hear a sentence, type it, every word marked right / accent or slip / wrong) a fill-in-the-blanks mode (tap words from a word bank, or type them) and word colours (new = blue, learning = yellow, known = plain; saved in the browser as `study_states`, shared by all paragraphs) and an Anki export of the saved words (tab-separated .txt with Anki 2.1.54+ header lines, example sentence on the back; import into Anki phone apps NOT confirmed). Built 2026-12-22; the real translation service and a real phone microphone were NOT tested (blocked in the cloud session). Ideas not built yet: read-along highlighting, an .apkg file for direct phone import.
- Not processed (check with the owner first): the Edito Cahier workbook (exercises), the 250 mp3 audio files (Claude cannot listen to audio; it needs `.srt` transcripts) and the Reussir DELF audio folder.
- The owner's laptop must run `git pull --ff-only origin main` to get new pages. Raw files stay in the git-ignored `RawFiles/` on the laptop. A rule for the extraction script was added to the laptop's Claude settings by the owner, who must also switch off "Let cloud sessions use this computer" when not working.

## Where to read next
- `context.md` (what the site does and the open items), then `README.md`.
- The owner's **private** notes (devices, history, state, to-do list) live in a separate private repository named `vault-01`. If it is attached to this chat, also read its `memory.md`. If it is not attached, ask the owner to attach it. Never copy anything from it into this repository.
