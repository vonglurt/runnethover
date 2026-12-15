#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
grep -q 'day <= 3' src/lib.rs
grep -q 'p.curiosity + p.trust >= 0' src/lib.rs
for day in 2 3; do
  for op in '>' '>='; do
    sed -e "s/day <= 3/day <= $day/" -e "s/p.trust >= 0/p.trust $op 0/" src/lib.rs > "$tmp/check.rs"
    echo 'fn main(){orchard_cli()}' >> "$tmp/check.rs"
    rustc --edition 2021 "$tmp/check.rs" -o "$tmp/check"
    printf 'day %s, score %s 0\n' "$day" "$op"
    "$tmp/check" offer > "$tmp/run"
    tail -1 "$tmp/run"
  done
done
