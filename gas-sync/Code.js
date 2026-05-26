/**
 * ═══════════════════════════════════════════════════════════════
 *  LAST SYNCED: 2026-05-20 13:50:08 +04
 * ═══════════════════════════════════════════════════════════════
 *
 * Spaceberry birthday email — sends email-birthday-2026.html via Gmail.
 *
 * The HTML body lives in a separate file (email-birthday-2026.html) and is
 * loaded at runtime. Edit the HTML file; do not edit HTML inside this file.
 *
 * To sync local edits to Apps Script:
 *   cd gas-sync && ./sync.sh
 * (sync.sh updates LAST SYNCED above and then runs `clasp push`.)
 */

const RECIPIENTS = [
  'tetiana.sarancha@spaceberry.studio',
  'allie.budnik@spaceberry.studio',
  'bogdan.ostafiiv@spaceberry.studio',
  'valerie@spaceberry.studio',
];

const SUBJECT = 'Spaceberry turns 6 — claim +10 bonus design hours inside';
const SENDER_NAME = 'Spaceberry';
const BCC_SELF = '';

function sendBirthdayEmail() {
  const htmlBody = HtmlService.createHtmlOutputFromFile('email-birthday-2026').getContent();
  let sent = 0;
  RECIPIENTS.forEach(to => {
    GmailApp.sendEmail(to, SUBJECT, 'View this email in HTML to see the full design.', {
      htmlBody: htmlBody,
      name: SENDER_NAME,
      bcc: BCC_SELF
    });
    sent++;
    Utilities.sleep(400);
  });
  console.log(`Sent ${sent} emails`);
}
