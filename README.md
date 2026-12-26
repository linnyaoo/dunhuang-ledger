# Dunhuang Ledger

A private money tracker for iPhone: ledger with budgets, bank balances and claims, calendar and stats, in five languages. No server and no build step.

- `index.html`, `app.css`, `app.js`: the app
- `i18n.js`: all text, one line per phrase in English, Traditional Chinese, Simplified Chinese, Korean and Thai
- `parse.js`: Malaysian banks (icons load from the App Store image server, none are stored here) and the reader that turns screenshot text into an entry
- `store.js`: storage on the phone and sync with a private GitHub repository
- `sw.js`: offline copy, newest version first

This repository holds only code. Records stay on the phone and, if sync is on, in a separate **private** repository.

Tests: `node tests/parse.test.js` and `node tests/sync.test.js`

Every push to `main` updates the live app. Open phones reload themselves within a few minutes.
