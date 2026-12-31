<!-- PUBLIC. Short project memory for editing this site. Full history, user profile and the working playbook live in the private vault (vault-01/french-notes/CONTEXT-PRIVATE.md). -->
# context.md — Read This First (public)

Project memory for Claude Code sessions on this repo. Keep it short and generic. Anything personal, historical or about how the owner works goes in the private vault, not here.

**Private memory:** `Aswinksanthosh/vault-01` → `french-notes/CONTEXT-PRIVATE.md` (full history, working rules, build scripts, backups). If it is not attached to the session, attach it with `add_repo` (push access) before big changes, read that file, and report changes there.

## What this is
A single-file A1/A2/B1 French study site, `index.html`, served by GitHub Pages from `main`. Side files: `gemini-rules.js` (single shared common Gemini Live tutor rules file — edit ONLY this file to change Gemini's rules across all chapters), `a2-gemini-data.js` (pre-authored 5-minute Gemini Live sessions for all 40 A2 chapters, 121 sessions total), `voice-ui.css` + `voice-ui.js` (Antigravity 2026-12-31: Gemini Live-only Voice-First Gamified default UI with per-part Notes drag-handle dropdowns, XP/streak bar, and hamburger menu for Search/Login/Links), `plan.html` + `plan-data.js` (study plan), `session.html` (Study Session: paste a paragraph, tap words for meanings, hear and say them, flashcard review, dictation, fill in the blanks, word colours, Anki export; own file, localStorage only), `speaking.html` + `speaking-data.js` (Speaking Practice: 24-chapter TEF/TCF Canada A1+A2 voice track with 1-tap Gemini Live prompts and bilingual Phone TTS lectures, localStorage only), `cloud-sync.js` (Firebase sign-in and progress sync), `device-guard.js` (laptop banner), `private.html` (encrypted journal), `service-worker.js`, `manifest.webmanifest`.

## Rules for editing
1. Read the comment block at the top of `index.html` and this file before changing anything.
2. Adding or removing a chapter: update the `classOrder` array, the nav link (same position as in `classOrder`, under the right A1/A2 level div), the A2 CSS checklist selectors, the lesson card, and its progress counter. The "0 / N done" text must equal the real checkbox count. Checkbox ids must be globally unique. Counts are derived from `classOrder`; never hand-edit totals.
3. Tables go inside `.table-wrap`. Gemini prompts are single-quoted JS strings in each chapter's `mergeClassAndPrompt(...)` button: escape `'`, `"` and newlines.
4. Cheat sheets and reference pages are classes 64 (A1 cheat sheet), 65 (A2 cheat sheet) and 71 (Tenses at a Glance). They live in the nav's "Cheat Sheets & Reference" section (`.level-content.ref`), sit at the end of `classOrder`, have no checkboxes (an optional "Copy for Gemini" button is allowed), and are listed in the `REFERENCE` array (so "Continue studying" skips them). B1 revision pages (72 Family, Love & Relations, 73 Friendship) work the same way and sit in the nav's "B1 Revision" section (`.level-content.b1`), also listed in `REFERENCE`. Every other class is a chapter. B1 class chapters (85, ...) are normal chapters with checkboxes: nav section `.level-content.b1c` ("B1 Classes"), number right after 70 in `classOrder`, NOT in `REFERENCE`, and added to the `.checklist[data-lesson=...]` CSS lists and `#classN table { min-width: 0; }`.
5. Verify after editing: run `node tools/check.mjs` (about a second; GitHub runs it on every push too). It checks that every script parses (so prompt strings too), ids are unique, `classOrder` equals the nav order and the lesson sections, div balance, local links and files exist, outside files are version-pinned, and no secret-looking text. Fix everything it reports before you push.

## Git
Develop on the designated branch, then push to `main` too (Pages deploys `main`). One commit per change. Do not force-push without the owner's approval.

## Do not commit here
Class transcripts, recordings, teacher PDFs, course notes dumps, personal details, keys or passwords. These belong in the private vault.

## Standing instruction: fix the common vibe-coded technical mistakes (owner, 2026-11-15)
When the owner says "fix the mistakes" (or a session has spare time), audit this site for the usual problems and fix them in small commits, one per item, ticking the box here in the same commit. Ask before deleting a feature, file or library. Never touch the study content or the owner's data. Keep this file generic: nothing personal goes in it.
- [ ] Secrets and personal data: no keys, tokens, emails, names or recordings in the files or the git history. The Firebase web config is public by design; the real protection is `firestore.rules`, so review them (nobody may read or write another person's data) and test them, for example with the Firebase emulator. *(Reviewed 2026-12-22: `firestore.rules` lets a signed-in user read and write only `users/<own uid>` and `journals/<own uid>`, everything else is denied; files and git history hold no keys or tokens. Still open: run the rules in the Firebase emulator.)* Privacy note added to the sign-in panel 2026-12-22 (the owner should read the wording).
- [x] Silent failures: empty `catch` blocks or promises that fail without a word (cloud sync, service worker, device guard). Show a short message or log the problem. *(Done 2026-12-22 for those three: they now log, or say in a comment why the fallback is intentional. The other empty `catch` blocks in `study-timer.js`, `session.html`, `plan.html` and `index.html` only guard `localStorage` and the like, and were left alone.)*
- [x] Service worker: a stale cache after an update leaves phones on old pages. Version the cache, delete old ones, and make sure an update reaches an already-installed phone. *(Done 2026-12-22: `service-worker.js` asks the network first and falls back to a saved copy, so the site also opens offline. The cache is `french-notes-<VERSION>`, old ones are deleted when a new version activates, and the browser re-checks the worker on every visit. Tested offline, slow network, server error and update in a phone-sized headless browser; not yet tried on a real phone. When you change the worker, bump `VERSION` in it.)*
- [ ] Never tested on the real target: check changes on the owner's real phones (Android and iPhone) and not only a desktop browser.
- [x] No automatic checks: add a free GitHub Action that, on every push, checks each inline script with `node --check`, ids are unique, `classOrder` equals the nav order, links are not broken, and a secret scan passes (the same checks as "Verify after editing" above). *(Done 2026-12-22: `tools/check.mjs` and `.github/workflows/check.yml`. The checker was tried against eight deliberately broken copies of the site and caught every one.)*
- [x] Third-party scripts or fonts loaded from the internet without a pinned version or integrity hash: pin them, or keep a local copy. *(Checked 2026-12-22: the only outside files are the three Firebase modules, pinned to one exact version in `cloud-sync.js` and `private.html`; ES-module imports cannot carry an integrity hash. `tools/check.mjs` now fails if an unpinned outside script, stylesheet or font is added.)*
- [ ] One huge `index.html`: never refactor it in one go; pull pieces out only when changing them anyway.
- [ ] Mobile and accessibility basics: tap targets, contrast, zoom allowed, text readable at phone size.
- [ ] Backups before anything risky: keep the vault's bundles current (see the private memory).


## Recent changes
- **2026-12-29 (Antigravity):** Bumped Speaking Practice (`speaking.html` + `speaking-data.js`) to `v0.007` to fix Gemini Live voice glitches — added Rule 0 (immediate stop/pivot when user gives feedback or changes topic), updated Rule 2 (no echoing on clean answers; repeat back only when wrong/unclear), and added Rule 7 (calm, neutral tone that never mirrors frustration).

## Next
- Test `speaking.html` `v0.007` prompt live with Gemini Live on real phone.
