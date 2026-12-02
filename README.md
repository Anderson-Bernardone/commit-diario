# Commit Diário

Daily AZ-104 practice in the style of a language app: a lesson path per exam domain, XP, streaks, combos, badges and spaced repetition. It runs as an offline web app (PWA) on iPhone.

## Install on iPhone

1. Open https://anderson-bernardone.github.io/commit-diario/ in Safari.
2. Tap Share, then "Add to Home Screen".
3. Open it once with internet so it can download all exhibit images. After that it works offline.

## What is inside

- 569 questions from a community AZ-104 dump (June 2026), split into 5 units that follow the Microsoft Learn skills outline of 17 April 2026.
- Question types: single choice, choose two/three, Yes/No solution questions, Yes/No statement grids, dropdown boxes, drag-and-drop ordering and "reveal" cards for hotspots that depend on an exhibit.
- Notes on questions that use old names (Azure AD is now Microsoft Entra ID) or retired features (Basic Load Balancer, Log Analytics agent).
- Daily practice weighted by the official domain percentages, mistake review, due reviews, a 50-question mock exam and an Azure subnet trainer.
- Progress lives only on the device (localStorage). Use Profile > Export to back it up.

## Files

- `index.html`, `styles.css`, `app.js`: the app.
- `sw.js`: offline cache. Bump `SHELL_CACHE` on every deploy.
- `data/bank.json`: question bank. `data/img/`: exhibits as WebP.
