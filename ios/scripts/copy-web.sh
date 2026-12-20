#!/usr/bin/env bash
# Copies the website files into the app (ios/Kashif/web), so the app works with no network.
set -euo pipefail
cd "$(dirname "$0")/../.."
out=ios/Kashif/web
rm -rf "$out" && mkdir -p "$out"
cp -R index.html app.js manifest.webmanifest src icons fonts vendor guides "$out"/
# The app has no service worker (it never goes online); keep the file so the page's code finds nothing missing
cp sw.js "$out"/
rm -f "$out"/vendor/CHECKSUMS.sha256
echo "Copied the website into $out ($(du -sh "$out" | cut -f1))"
