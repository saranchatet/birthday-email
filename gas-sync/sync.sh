#!/usr/bin/env bash
# Stamps the current timestamp into Code.js AND email-birthday-2026.html, then pushes to Apps Script.
# Run from this directory:  ./sync.sh
set -euo pipefail

cd "$(dirname "$0")"

# Format: YYYY-MM-DD HH:MM:SS TZ
TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S %Z')"

# ─── 1. Stamp Code.js (regular file) ────────────────────────────
TMP="$(mktemp)"
sed -E "s|(\*  LAST SYNCED: ).*|\1${TIMESTAMP}|" Code.js > "$TMP"
cat "$TMP" > Code.js
rm -f "$TMP"

# ─── 2. Stamp email-birthday-2026.html (symlink — write through to preserve link) ────
HTML_FILE="email-birthday-2026.html"
TMP="$(mktemp)"
if grep -q "<!-- LAST SYNCED:" "$HTML_FILE"; then
  # Replace existing comment
  sed -E "s|<!-- LAST SYNCED: [^>]*-->|<!-- LAST SYNCED: ${TIMESTAMP} -->|" "$HTML_FILE" > "$TMP"
else
  # Insert comment after the DOCTYPE line (line 1)
  awk -v ts="<!-- LAST SYNCED: ${TIMESTAMP} -->" 'NR==1{print; print ts; next} {print}' "$HTML_FILE" > "$TMP"
fi
cat "$TMP" > "$HTML_FILE"
rm -f "$TMP"

echo "→ Stamped: ${TIMESTAMP}"
~/.npm-global/bin/clasp push
