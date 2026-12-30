#!/bin/sh
set -eu
toolchain="${WASM_TOOLCHAIN:-stable}"
target=wasm32-unknown-unknown
root=$(rustup run "$toolchain" rustc --print sysroot)
if [ ! -d "$root/lib/rustlib/$target/lib" ]; then
  manifest="$root/lib/rustlib/multirust-channel-manifest.toml"
  props=$(grep -A6 '^\[pkg.rust-std.target.wasm32-unknown-unknown\]' "$manifest")
  url=$(echo "$props" | awk -F'"' '/^xz_url /{print $2}')
  hash=$(echo "$props" | awk -F'"' '/^xz_hash /{print $2}')
  cache="${WASM_CACHE:-$PWD/target}"
  root="$cache/$hash"
  if [ ! -d "$root/lib" ]; then
    mkdir -p "$cache"
    curl -fsSL --retry 2 "$url" -o "$cache/std.tar.xz"
    echo "$hash  $cache/std.tar.xz" | shasum -a 256 -c -
    mkdir -p "$root"
    tar -xf "$cache/std.tar.xz" -C "$root" --strip-components 2 "$(basename "$url" .tar.xz)/rust-std-$target/lib"
  fi
fi
mkdir -p public
rustup run "$toolchain" rustc --edition 2021 --target "$target" --sysroot "$root" --crate-type cdylib -O src/lib.rs -o public/care.wasm
