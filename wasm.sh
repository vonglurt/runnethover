#!/bin/sh
set -eu
target=wasm32-unknown-unknown
root=$(rustup run stable rustc --print sysroot)
if [ ! -d "$root/lib/rustlib/$target/lib" ]; then
  manifest="$root/lib/rustlib/multirust-channel-manifest.toml"
  props=$(grep -A6 '^\[pkg.rust-std.target.wasm32-unknown-unknown\]' "$manifest")
  url=$(echo "$props" | awk -F'"' '/^xz_url /{print $2}')
  hash=$(echo "$props" | awk -F'"' '/^xz_hash /{print $2}')
  root="$PWD/target/$hash"
  if [ ! -d "$root/lib" ]; then
    mkdir -p target
    curl -fsSL --retry 2 "$url" -o target/std.tar.xz
    echo "$hash  target/std.tar.xz" | shasum -a 256 -c -
    mkdir -p "$root"
    tar -xf target/std.tar.xz -C "$root" --strip-components 2 "$(basename "$url" .tar.xz)/rust-std-$target/lib"
  fi
fi
mkdir -p public
rustup run stable rustc --edition 2021 --target "$target" --sysroot "$root" --crate-type cdylib -O src/lib.rs -o public/care.wasm
