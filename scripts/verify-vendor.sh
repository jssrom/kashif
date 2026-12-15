#!/usr/bin/env bash
# Proves that every file in vendor/ and fonts/ is byte-for-byte identical to the
# published npm release it came from. npm checks each package against the
# registry's signed integrity hash while downloading.
#   bash scripts/verify-vendor.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
fail=0

fetch() {  # fetch <package@version> -> prints folder
  local spec="$1" dir="$WORK/$(echo "$1" | tr '/@' '__')"
  mkdir -p "$dir"
  (cd "$dir" && npm pack "$spec" --silent >/dev/null && tar xzf ./*.tgz)
  echo "$dir/package"
}
same() {   # same <vendored file> <file from the package>
  if cmp -s "$ROOT/$1" "$2"; then echo "ok    $1"; else echo "DIFF  $1"; fail=1; fi
}

T=$(fetch tesseract.js@7.0.0)
same vendor/tesseract/tesseract.min.js "$T/dist/tesseract.min.js"
same vendor/tesseract/worker.min.js "$T/dist/worker.min.js"

C=$(fetch tesseract.js-core@7.0.0)
for f in "$ROOT"/vendor/tesseract/core/*.wasm.js; do same "vendor/tesseract/core/$(basename "$f")" "$C/$(basename "$f")"; done

for l in ara eng urd hin ben; do
  D=$(fetch "@tesseract.js-data/$l@1.0.0")
  same "vendor/tesseract/lang/$l.traineddata.gz" "$D/4.0.0/$l.traineddata.gz"
done

Q=$(fetch jsqr@1.4.0)
same vendor/jsqr/jsQR.js "$Q/dist/jsQR.js"

declare -A FONT=( [ibm-plex-sans-arabic]=5.3.1 [noto-sans-devanagari]=5.3.2 [noto-sans-bengali]=5.3.1 [noto-nastaliq-urdu]=5.3.1 )
for name in "${!FONT[@]}"; do
  F=$(fetch "@fontsource/$name@${FONT[$name]}")
  for f in "$ROOT"/fonts/"$name"-*.woff2; do same "fonts/$(basename "$f")" "$F/files/$(basename "$f")"; done
done

# Every vendored file must be listed in the checksum file, and nothing else may be there
expected=$(cd "$ROOT" && find vendor fonts -type f \( -name '*.js' -o -name '*.gz' -o -name '*.woff2' \) | sort)
listed=$(awk '{print $2}' "$ROOT/vendor/CHECKSUMS.sha256" | sed 's#^\*##' | sort)
if [ "$expected" != "$listed" ]; then echo "CHECKSUMS.sha256 does not list exactly the vendored files"; diff <(echo "$expected") <(echo "$listed") || true; fail=1; fi

[ $fail -eq 0 ] && echo "All vendored files match their published releases." || { echo "Vendored files differ from the published releases!"; exit 1; }
