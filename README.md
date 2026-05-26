# Birthday Email

Spaceberry birthday email template and Google Apps Script automation for sending personalized birthday messages.

## Contents

- `email-birthday-2026.html` — production HTML email template
- `send-email.gs` — Apps Script source (birthday send logic)
- `gas-sync/` — [clasp](https://github.com/google/clasp) project for syncing with Google Apps Script
- `assets/email-2026/` — template images and icons

## Apps Script sync

From `gas-sync/`:

```bash
clasp push
```

Requires [clasp](https://github.com/google/clasp) and a linked Google Apps Script project (see `.clasp.json`).
