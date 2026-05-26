/**
 * Spaceberry birthday email — sends email-birthday-2026.html exactly as-is.
 *
 * SETUP:
 *   1. https://script.google.com → New project, paste this file
 *   2. Fill in RECIPIENTS, SUBJECT, SENDER_NAME below
 *   3. Click Run, grant permission on first run
 *
 * CLEANER ALTERNATIVE (recommended if you'll iterate on the HTML often):
 *   - In the Apps Script editor click + → HTML → name it "email-birthday-2026"
 *   - Paste the HTML there (no escaping needed)
 *   - Replace HTML_BODY below with:
 *       const HTML_BODY = HtmlService.createHtmlOutputFromFile('email-birthday-2026').getContent();
 *   Then future updates = just replace the HTML file content.
 */

const RECIPIENTS = [
  'client1@example.com',
  'client2@example.com',
];

const SUBJECT = 'Spaceberry turns 6 — claim +10 bonus design hours inside';
const SENDER_NAME = 'Spaceberry';
const BCC_SELF = '';

function sendBirthdayEmail() {
  const htmlBody = HTML_BODY;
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

// ===== HTML body (kept in sync with email-birthday-2026.html) =====
const HTML_BODY = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>Spaceberry Birthday Edition 2026 — claim your bonus hours</title>
  <!--[if mso]>
  <style type="text/css">
    table, td, th { border-collapse: collapse; mso-table-lspace:0; mso-table-rspace:0; }
    body, td, p, h1, h2, h3, h4 { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    /* ===== Real dark mode support ===== */
    :root {
      color-scheme: light dark;
      supported-color-schemes: light dark;
    }
    @media (prefers-color-scheme: dark) {
      /* === Figma-aligned dark mode (Sales Materials → node 4516:152) ===
         Tokens used: base/900 #12031C, base/800 #1B0428, base/400 #909090,
         base/200 #EDEDED, base/0 #FFFFFF, accent/500 #FC4A22.
         Pattern: each surface FLIPS its role. Light sections become dark,
         dark sections become light, gray uses base/800. Text inverts accordingly. */

      /* Outer body and container */
      body, .sb-body-bg { background:#12031C !important; }
      .sb-container { background:#FFFFFF !important; box-shadow:none !important; }

      /* Surface inversion */
      .sb-light-section { background:#12031C !important; }   /* was #FEFEFE → base/900 */
      .sb-gray-section  { background:#1B0428 !important; }   /* was #F4F5F5 → base/800 */
      .sb-dark-section  { background:#FFFFFF !important; }   /* was #12031C → base/0  */

      /* Text on now-dark surfaces (was light) → white */
      .sb-light-section, .sb-light-section p, .sb-light-section h1, .sb-light-section h2, .sb-light-section h3, .sb-light-section span, .sb-light-section div, .sb-light-section font,
      .sb-gray-section,  .sb-gray-section p,  .sb-gray-section h1,  .sb-gray-section h2,  .sb-gray-section h3,  .sb-gray-section span,  .sb-gray-section div,  .sb-gray-section font {
        color:#FFFFFF !important;
      }

      /* Text on now-light surfaces (was dark) → dark */
      .sb-dark-section, .sb-dark-section p, .sb-dark-section h1, .sb-dark-section h2, .sb-dark-section h3, .sb-dark-section span, .sb-dark-section div, .sb-dark-section font {
        color:#12031C !important;
      }

      /* HAPPY6 chip — surrounding card flipped to white, so chip becomes dark with white text (Figma node 4516:181). Higher specificity than the dark-section text rule. */
      .sb-dark-section .sb-keep-light { background:#12031C !important; }
      .sb-dark-section .sb-keep-light, .sb-dark-section .sb-keep-light p, .sb-dark-section .sb-keep-light span, .sb-dark-section .sb-keep-light div, .sb-dark-section .sb-keep-light font {
        color:#FFFFFF !important;
      }

      /* Muted secondary text on now-light surfaces uses Figma base/400 — covers "on new projects scoped at 50+ hours", footer tagline, footer links */
      .sb-dark-section .sb-muted, .sb-dark-section .sb-muted font,
      .sb-dark-section .sb-link,  .sb-dark-section .sb-link font {
        color:#909090 !important;
      }

      /* Orange accents preserved everywhere — placed last so it wins on equal-specificity ties */
      .sb-accent, .sb-accent font,
      .sb-light-section .sb-accent, .sb-light-section .sb-accent font,
      .sb-gray-section  .sb-accent, .sb-gray-section  .sb-accent font,
      .sb-dark-section  .sb-accent, .sb-dark-section  .sb-accent font,
      .sb-dark-section .sb-keep-light .sb-accent, .sb-dark-section .sb-keep-light .sb-accent font {
        color:#FC4A22 !important;
      }

      /* CTA button text — universal descendant override so iOS Mail / Gmail can't invert it */
      .sb-btn, a.sb-btn, .sb-btn *, a.sb-btn *,
      .sb-light-section .sb-btn, .sb-light-section .sb-btn *,
      .sb-gray-section  .sb-btn, .sb-gray-section  .sb-btn *,
      .sb-dark-section  .sb-btn, .sb-dark-section  .sb-btn * {
        color:#FFFFFF !important;
      }

      /* Tile image borders use base/200 in both modes (reads as a subtle outline against dark surface too) */
      .sb-tile img { border-color:#EDEDED !important; }

      /* Images whose color is baked in for light mode (e.g. white-on-transparent wordmark)
         need to invert when their surrounding surface flips to white. Apple Mail iOS,
         Gmail iOS, macOS Mail, and Gmail web all honor CSS filters. Outlook and Gmail
         Android will ignore this — for those, supply a dedicated dark-mode image instead. */
      .sb-invert-on-dark { filter: invert(1) !important; }
    }

    /* Outlook.com / Outlook 365 dark mode (Outlook tags <body> with data-ogsc / data-ogsb) */
    [data-ogsc] body, [data-ogsb] body,
    [data-ogsc] .sb-body-bg, [data-ogsb] .sb-body-bg { background:#12031C !important; }
    [data-ogsc] .sb-container, [data-ogsb] .sb-container { background:#FFFFFF !important; }
    [data-ogsc] .sb-light-section, [data-ogsb] .sb-light-section { background:#12031C !important; color:#FFFFFF !important; }
    [data-ogsc] .sb-gray-section,  [data-ogsb] .sb-gray-section  { background:#1B0428 !important; color:#FFFFFF !important; }
    [data-ogsc] .sb-dark-section,  [data-ogsb] .sb-dark-section  { background:#FFFFFF !important; color:#12031C !important; }
    [data-ogsc] .sb-dark-section .sb-keep-light, [data-ogsb] .sb-dark-section .sb-keep-light { background:#12031C !important; color:#FFFFFF !important; }
    [data-ogsc] .sb-dark-section .sb-muted, [data-ogsb] .sb-dark-section .sb-muted,
    [data-ogsc] .sb-dark-section .sb-link,  [data-ogsb] .sb-dark-section .sb-link  { color:#909090 !important; }
    [data-ogsc] .sb-accent, [data-ogsb] .sb-accent { color:#FC4A22 !important; }
    [data-ogsc] .sb-btn, [data-ogsb] .sb-btn, [data-ogsc] a.sb-btn, [data-ogsb] a.sb-btn,
    [data-ogsc] .sb-btn *, [data-ogsb] .sb-btn *, [data-ogsc] a.sb-btn *, [data-ogsb] a.sb-btn * { color:#FFFFFF !important; }

    body { margin:0; padding:0; background:#F4F5F5; -webkit-font-smoothing:antialiased; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table { border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
    img { border:0; line-height:100%; outline:none; text-decoration:none; display:block; -ms-interpolation-mode:bicubic; }
    a { text-decoration:none; }
    .sb-btn:hover { background:#e23d18 !important; }
    .sb-link:hover { color:#FEFEFE !important; }

    /* iOS Mail dark-mode fix: \`color\` gets auto-inverted by iOS even with !important;
       \`-webkit-text-fill-color\` is NOT subject to that inversion. Set both so button text
       stays white on the orange button in every client and every mode. #FFFFFE (one bit
       off pure white) further discourages iOS from re-coloring. */
    .sb-btn, a.sb-btn, .sb-btn *, a.sb-btn * {
      -webkit-text-fill-color:#FFFFFE !important;
    }

    @media only screen and (max-width:640px) {
      /* Outer wrapper: remove side padding so container goes edge-to-edge */
      .sb-outer { padding:0 !important; }

      /* Container: full bleed, no rounded corners, no shadow */
      .sb-container { width:100% !important; max-width:100% !important; border-radius:0 !important; box-shadow:none !important; }

      /* Section padding */
      .sb-px-40 { padding-left:20px !important; padding-right:20px !important; }
      .sb-py-48 { padding-top:36px !important; padding-bottom:36px !important; }
      .sb-py-bottom-48 { padding-bottom:36px !important; }

      /* Typography — keep close to desktop sizes for readability on mobile */
      .sb-h1 { font-size:36px !important; line-height:1.2 !important; }
      .sb-h2 { font-size:36px !important; line-height:1.2 !important; }
      .sb-h3 { font-size:24px !important; line-height:1.35 !important; }
      .sb-plus { font-size:40px !important; }
      .sb-plus-label { font-size:24px !important; }

      /* Bigger CTA tap targets and text on mobile */
      .sb-btn { padding:18px 28px !important; font-size:17px !important; line-height:22px !important; }

      /* Body copy bumps for mobile readability — paragraphs and labels look too small at desktop sizes on phone screens */
      .sb-px-40 p { font-size:17px !important; line-height:1.6 !important; }
      .sb-px-40 .sb-label { font-size:15px !important; }
      .sb-px-40 .sb-tile p { font-size:16px !important; line-height:1.4 !important; }

      /* Promo card: stack +10 hours info on top, HAPPY6 chip below */
      .sb-promo-col { display:block !important; width:100% !important; padding:0 !important; text-align:left !important; }
      .sb-promo-col-chip { padding-top:16px !important; }
      /* HAPPY6 chip fills the container width on mobile */
      .sb-promo-col-chip .sb-keep-light { width:100% !important; }

      /* Project tile cells: stack to single column and let image fill the width */
      .sb-tile { display:block !important; width:100% !important; padding:0 0 16px 0 !important; }
      .sb-tile-last { padding-bottom:0 !important; }
      .sb-tile img { max-width:100% !important; width:100% !important; height:auto !important; }

      /* Referral card: stack heading above icon */
      .sb-ref-text { display:block !important; width:100% !important; padding:0 !important; }
      .sb-ref-icon { display:block !important; width:100% !important; padding:16px 0 0 0 !important; text-align:left !important; }

      /* Footer: stack logo block above links */
      .sb-footer-col { display:block !important; width:100% !important; text-align:left !important; }
      .sb-footer-col-links { padding-top:12px !important; }
      .sb-footer-col-links a { display:inline-block !important; margin-right:16px !important; }

      /* CTAs go full-width on mobile for easier tap targets */
      .sb-cta-wrap { width:100% !important; }
      .sb-cta-wrap > tbody > tr > td { width:100% !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#F4F5F5;font-family:'PP Neue Montreal','Helvetica Neue',Arial,Helvetica,sans-serif;color:#12031C;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;visibility:hidden;mso-hide:all;font-size:1px;line-height:1px;">
    Spaceberry just hit six years — claim +10 extra design hours with promo code HAPPY6.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4F5F5" class="sb-body-bg">
    <tr>
      <td align="center" class="sb-outer" style="padding:24px 12px;">

        <!-- ===== Container (fluid by default, capped at 640px) ===== -->
        <table role="presentation" class="sb-container" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:#FEFEFE;border-radius:40px;overflow:hidden;box-shadow:0 24px 24px rgba(18,3,28,0.12),0 2px 4px rgba(18,3,28,0.06);">

          <!-- ===== Top banner (responsive image — scales to viewport width) ===== -->
          <tr>
            <td bgcolor="#12031C" align="center" class="sb-dark-section" style="background:#12031C;padding:0;line-height:0;mso-line-height-rule:exactly;font-size:0;">
              <img src="https://files.catbox.moe/rwowb1.png" width="640" height="72" alt="Spaceberry — Birthday Edition 2026" style="display:block;width:100%;max-width:640px;height:auto;border:0;" />
            </td>
          </tr>

          <!-- ===== Section 1: Hi from Spaceberry + promo card (white) ===== -->
          <tr>
            <td bgcolor="#FEFEFE" style="background:#FEFEFE;padding:48px 40px;" class="sb-px-40 sb-py-48 sb-light-section">

              <!-- Heading -->
              <h1 class="sb-h1" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:40px;line-height:1.3;color:#12031C;">
                Hi from the Spaceberry crew!
              </h1>

              <!-- Intro paragraphs -->
              <p style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#12031C;">
                Spaceberry Studio just hit its sixth birthday, and we&rsquo;re celebrating with a bonus for you. Six years of asking tricky questions and shipping interfaces that actually work!
              </p>
              <p style="margin:0 0 24px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#12031C;">
                To celebrate, we&rsquo;re giving clients extra design hours for new projects: just use promo code when contacting us:
              </p>

              <!-- ===== Promo card (dark) ===== -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#12031C" class="sb-dark-section" style="background:#12031C;border-radius:24px;">
                <tr>
                  <td style="padding:24px;">

                    <!-- Two-column row: hours info + promo chip -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <!-- Left: birthday bonus label + +10 hours -->
                        <td valign="middle" align="left" class="sb-promo-col" style="vertical-align:middle;padding-right:16px;">
                          <!-- Label chip -->
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
                            <tr>
                              <td valign="middle" style="font-size:0;line-height:0;padding-bottom:4px;">
                                <span style="display:inline-block;width:8px;height:8px;background:#FC4A22;border-radius:999px;vertical-align:middle;margin-right:8px;"></span>
                                <span style="display:inline-block;vertical-align:middle;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-transform:uppercase;letter-spacing:0.5px;">Birthday bonus</span>
                              </td>
                            </tr>
                          </table>
                          <!-- +10 extra design hours -->
                          <div style="font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;color:#FEFEFE;">
                            <font color="#FEFEFE"><span class="sb-plus" style="font-weight:500;font-size:40px;line-height:1;vertical-align:baseline;">+10</span>
                            <span class="sb-plus-label" style="font-weight:500;font-size:24px;line-height:1.4;vertical-align:baseline;margin-left:6px;">extra design hours</span></font>
                          </div>
                          <p class="sb-muted" style="margin:4px 0 0 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#C1C1C1;">
                            <font color="#C1C1C1">on new projects scoped at 50+ hours</font>
                          </p>
                        </td>

                        <!-- Right: promo code chip (white card) -->
                        <td valign="middle" align="right" class="sb-promo-col sb-promo-col-chip" style="vertical-align:middle;">
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="#FEFEFE" class="sb-keep-light" style="background:#FEFEFE;border-radius:20px;">
                            <tr>
                              <td valign="middle" style="padding:8px 16px 8px 8px;">
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                  <tr>
                                    <td valign="middle" style="padding-right:16px;line-height:0;">
                                      <img src="https://files.catbox.moe/nwxyki.png" alt="" width="64" height="64" style="display:block;width:64px;height:64px;border:0;" />
                                    </td>
                                    <td valign="middle" align="left" style="font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;line-height:1;">
                                      <div class="sb-accent" style="font-weight:500;font-size:24px;line-height:1.4;color:#FC4A22;letter-spacing:1.2px;"><font color="#FC4A22"><span class="sb-accent" style="font-size:inherit;line-height:inherit;">HAPPY6</span></font></div>
                                      <div style="font-weight:400;font-size:16px;line-height:1.6;color:#12031C;"><font color="#12031C">Promo code</font></div>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Primary CTA -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
                      <tr>
                        <td align="center" bgcolor="#FC4A22" style="background:#FC4A22;border-radius:80px;">
                          <a class="sb-btn" href="https://calendar.app.google/1CGHWVpyUKtVv46t8" style="display:block;padding:16px 24px;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:20px;color:#FEFEFE !important;text-align:center;border-radius:80px;">
                            <font color="#FEFEFE"><span style="color:#FEFEFE !important;">Claim your bonus hours!</span></font>
                          </a>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Section 2: AI Product Launch (dark) ===== -->
          <tr>
            <td bgcolor="#12031C" style="background:#12031C;padding:48px 40px;" class="sb-px-40 sb-py-48 sb-dark-section">

              <!-- Label chip -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
                <tr>
                  <td valign="middle" style="font-size:0;line-height:0;">
                    <span style="display:inline-block;width:8px;height:8px;background:#FC4A22;border-radius:999px;vertical-align:middle;margin-right:8px;"></span>
                    <span style="display:inline-block;vertical-align:middle;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-transform:uppercase;letter-spacing:0.5px;">Introducing new service</span>
                  </td>
                </tr>
              </table>

              <!-- Heading -->
              <h2 class="sb-h2" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:40px;line-height:1.3;color:#FEFEFE;text-transform:capitalize;">
                <font color="#FEFEFE"><span style="font-size:inherit;line-height:inherit;">AI Product Launch</span></font>
              </h2>

              <!-- Body copy -->
              <p style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#FEFEFE;">
                <font color="#FEFEFE">This year has been full of exciting updates for our team. We&rsquo;ve been actively improving our design and product workflows with AI to make collaboration faster, clearer, and more efficient for our clients.</font>
              </p>
              <p style="margin:0 0 20px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#FEFEFE;">
                <font color="#FEFEFE">And now we&rsquo;re launching a new service: AI Product Launch created to help teams turn early ideas into launch-ready product experiences faster.</font>
              </p>

              <!-- Hero image (16:9) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;">
                <tr>
                  <td>
                    <img src="https://files.catbox.moe/yd1lg0.jpg" alt="AI Product Launch" width="560" height="315" style="display:block;width:100%;max-width:560px;height:auto;border-radius:24px;" />
                  </td>
                </tr>
              </table>

              <!-- CTA with arrow icon -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="sb-cta-wrap">
                <tr>
                  <td bgcolor="#FC4A22" align="center" style="background:#FC4A22;border-radius:80px;">
                    <a class="sb-btn" href="https://spaceberry.studio/services/ai-services" style="display:block;padding:16px 24px;border-radius:80px;text-decoration:none;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:20px;color:#FEFEFE !important;text-align:center;white-space:nowrap;">
                      <font color="#FEFEFE"><span style="vertical-align:middle;color:#FEFEFE !important;">Explore AI Product Launch</span></font>&nbsp;<img src="https://files.catbox.moe/zohmjh.png" alt="" width="20" height="20" style="display:inline-block;width:20px;height:20px;border:0;vertical-align:middle;" />
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Section 3: Projects went alive (white) ===== -->
          <tr>
            <td bgcolor="#FEFEFE" style="background:#FEFEFE;padding:48px 40px;" class="sb-px-40 sb-py-48 sb-light-section">

              <!-- Label chip -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
                <tr>
                  <td valign="middle" style="font-size:0;line-height:0;">
                    <span style="display:inline-block;width:8px;height:8px;background:#FC4A22;border-radius:999px;vertical-align:middle;margin-right:8px;"></span>
                    <span class="sb-accent" style="display:inline-block;vertical-align:middle;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-transform:uppercase;letter-spacing:0.5px;">Wins, made with you</span>
                  </td>
                </tr>
              </table>

              <!-- Heading -->
              <h2 class="sb-h2" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:40px;line-height:1.3;color:#12031C;text-transform:capitalize;">
                <span class="sb-accent" style="color:#FC4A22;">X</span> Projects Went Alive
              </h2>

              <!-- Body copy -->
              <p style="margin:0 0 24px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#12031C;">
                And of course, our biggest wins are our clients&rsquo; wins. We&rsquo;re proud to celebrate X projects which went live, grew, and continued building exciting products together with us.
              </p>

              <!-- 2x2 project grid (row 1) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td valign="top" width="50%" class="sb-tile" style="padding-right:12px;vertical-align:top;">
                    <img src="https://files.catbox.moe/tnl2lo.jpg" alt="Project" width="268" height="151" style="display:block;width:100%;max-width:268px;height:auto;border-radius:24px;border:1px solid #EDEDED;" />
                    <p style="margin:8px 0 0 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:1.3;color:#12031C;">
                      ?????
                    </p>
                  </td>
                  <td valign="top" width="50%" class="sb-tile sb-tile-last" style="padding-left:12px;vertical-align:top;">
                    <img src="https://files.catbox.moe/rbic0j.jpg" alt="IONA Pay" width="268" height="151" style="display:block;width:100%;max-width:268px;height:auto;border-radius:24px;" />
                    <p style="margin:8px 0 0 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:1.3;color:#12031C;">
                      IONA Pay: Fintech App Redesign with Improved UX Clarity and Reduced User Errors
                    </p>
                  </td>
                </tr>
              </table>

              <!-- 2x2 project grid (row 2) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td valign="top" width="50%" class="sb-tile" style="padding-right:12px;vertical-align:top;">
                    <img src="https://files.catbox.moe/6qf9tx.jpg" alt="Cadaa" width="268" height="151" style="display:block;width:100%;max-width:268px;height:auto;border-radius:24px;border:1px solid #EDEDED;" />
                    <p style="margin:8px 0 0 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:1.3;color:#12031C;">
                      ????10K monthly visits projected &amp; 94+ accessibility score &mdash; UX foundations supporting Cadaa&rsquo;s early growth
                    </p>
                  </td>
                  <td valign="top" width="50%" class="sb-tile sb-tile-last" style="padding-left:12px;vertical-align:top;">
                    <img src="https://files.catbox.moe/84b79b.jpg" alt="Pulse.gov.ua" width="268" height="151" style="display:block;width:100%;max-width:268px;height:auto;border-radius:24px;border:1px solid #EDEDED;" />
                    <p style="margin:8px 0 0 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:1.3;color:#12031C;">
                      Pulse.gov.ua: GovTech platform redesign with +61% UX maturity growth and 450,000+ ratings collected
                    </p>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="sb-cta-wrap">
                <tr>
                  <td align="center" bgcolor="#FC4A22" style="background:#FC4A22;border-radius:80px;">
                    <a class="sb-btn" href="https://spaceberry.studio/work" style="display:block;padding:16px 24px;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:20px;color:#FEFEFE !important;text-align:center;border-radius:80px;">
                      <font color="#FEFEFE"><span style="color:#FEFEFE !important;">View recent projects</span></font>
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Section 4: Client Portal (light gray) ===== -->
          <tr>
            <td bgcolor="#F4F5F5" style="background:#F4F5F5;padding:48px 40px;" class="sb-px-40 sb-py-48 sb-gray-section">

              <!-- Label chip -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
                <tr>
                  <td valign="middle" style="font-size:0;line-height:0;">
                    <span style="display:inline-block;width:8px;height:8px;background:#FC4A22;border-radius:999px;vertical-align:middle;margin-right:8px;"></span>
                    <span class="sb-accent" style="display:inline-block;vertical-align:middle;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-transform:uppercase;letter-spacing:0.5px;">Coming soon</span>
                  </td>
                </tr>
              </table>

              <!-- Heading -->
              <h2 class="sb-h2" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:40px;line-height:1.3;color:#12031C;text-transform:capitalize;">
                Spaceberry Client Portal
              </h2>

              <!-- Body copy -->
              <p style="margin:0 0 20px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#12031C;">
                One more update: we&rsquo;re launching the Spaceberry Client Portal to make collaboration even more transparent and easy to follow. Soon, clients will be able to access project updates, rewards, and key information in one place.
              </p>

              <!-- Image -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <img src="https://files.catbox.moe/f7z9g4.jpg" alt="Spaceberry Client Portal" width="560" height="315" style="display:block;width:100%;max-width:560px;height:auto;border-radius:24px;" />
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Section 5: Referral program (white with dark card) ===== -->
          <tr>
            <td bgcolor="#FEFEFE" style="background:#FEFEFE;padding:48px 40px;" class="sb-px-40 sb-py-48 sb-light-section">

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#12031C" class="sb-dark-section" style="background:#12031C;border-radius:24px;">
                <tr>
                  <td style="padding:24px;">

                    <!-- Top row: text + icon -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td valign="top" align="left" class="sb-ref-text" style="vertical-align:top;padding-right:12px;">
                          <!-- Label chip -->
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
                            <tr>
                              <td valign="middle" style="font-size:0;line-height:0;">
                                <span style="display:inline-block;width:8px;height:8px;background:#FC4A22;border-radius:999px;vertical-align:middle;margin-right:8px;"></span>
                                <span style="display:inline-block;vertical-align:middle;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-transform:uppercase;letter-spacing:0.5px;">Referral program</span>
                              </td>
                            </tr>
                          </table>
                          <!-- Heading -->
                          <h3 class="sb-h3" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:24px;line-height:1.4;color:#FEFEFE;">
                            <font color="#FEFEFE"><span style="font-size:inherit;line-height:inherit;">Know someone who needs design, product, or AI launch support?</span></font>
                          </h3>
                          <!-- Body -->
                          <p style="margin:0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:1.6;color:#FEFEFE;">
                            <font color="#FEFEFE">Refer them to Spaceberry and ask us about the bonuses available through our Referral Program.</font>
                          </p>
                        </td>
                        <td valign="top" align="right" width="80" class="sb-ref-icon" style="vertical-align:top;width:80px;line-height:0;">
                          <img src="https://files.catbox.moe/8dpwcf.png" alt="" width="80" height="80" style="display:block;width:80px;height:80px;border:0;" />
                        </td>
                      </tr>
                    </table>

                    <!-- CTA -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
                      <tr>
                        <td align="center" bgcolor="#FC4A22" style="background:#FC4A22;border-radius:80px;">
                          <a class="sb-btn" href="https://calendar.app.google/1CGHWVpyUKtVv46t8" style="display:block;padding:16px 24px;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:16px;line-height:20px;color:#FEFEFE !important;text-align:center;border-radius:80px;">
                            <font color="#FEFEFE"><span style="color:#FEFEFE !important;">Contact us to learn more</span></font>
                          </a>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Section 6: Sign-off + team image (white) ===== -->
          <tr>
            <td bgcolor="#FEFEFE" style="background:#FEFEFE;padding:0 40px 48px 40px;" class="sb-px-40 sb-light-section">

              <h2 class="sb-h2" style="margin:0 0 12px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:40px;line-height:1.3;color:#12031C;text-align:center;text-transform:capitalize;">
                Thanks for being part<br />of our journey,
              </h2>
              <p class="sb-accent" style="margin:0 0 20px 0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:14px;line-height:1;color:#FC4A22;text-align:center;text-transform:uppercase;letter-spacing:0.5px;">
                Your Only One Design Partner
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <img src="https://files.catbox.moe/ctu31t.jpg" alt="The Spaceberry team" width="560" height="315" style="display:block;width:100%;max-width:560px;height:auto;border-radius:24px;" />
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ===== Footer (dark) ===== -->
          <tr>
            <td bgcolor="#12031C" style="background:#12031C;padding:20px 40px;" class="sb-px-40 sb-dark-section">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" align="left" class="sb-footer-col" style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
                      <tr>
                        <td valign="middle" style="padding-right:6px;line-height:0;">
                          <img src="https://files.catbox.moe/c49uo9.png" alt="Spaceberry" width="32" height="32" style="display:block;width:32px;height:32px;border:0;" />
                        </td>
                        <td valign="middle" style="line-height:0;">
                          <img class="sb-invert-on-dark" src="https://files.catbox.moe/q8gggh.png" alt="" width="140" height="26" style="display:block;width:140px;height:26px;border:0;" />
                        </td>
                      </tr>
                    </table>
                    <p class="sb-muted" style="margin:0;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:14px;line-height:1.6;color:#C1C1C1;">
                      <font color="#C1C1C1">Dream it. We&rsquo;ll deliver.</font>
                    </p>
                  </td>
                  <td valign="middle" align="right" class="sb-footer-col sb-footer-col-links" style="vertical-align:middle;">
                    <a class="sb-link" href="https://spaceberry.studio/" style="display:block;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:14px;line-height:1.6;color:#C1C1C1;text-decoration:underline;"><font color="#C1C1C1">spaceberry.studio</font></a>
                    <a class="sb-link" href="mailto:hello@spaceberry.studio" style="display:block;margin-top:4px;font-family:'PP Neue Montreal','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:14px;line-height:1.6;color:#C1C1C1;"><font color="#C1C1C1">hello@spaceberry.studio</font></a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- ===== /Container ===== -->

      </td>
    </tr>
  </table>
</body>
</html>`;
