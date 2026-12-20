#!/bin/sh
# Fabled480 installer for macOS
# Copyright (C) 2026 chmaha, GPL-3.0-or-later

here=$(cd "$(dirname "$0")" && pwd)
plugins="$HOME/Library/Audio/Plug-Ins"
data="$HOME/Library/Application Support/Fabled480"

echo "Fabled480 @VERSION@"
echo "Installing VST3, CLAP and Audio Unit into $plugins"
echo "and the Vapor480 presets and the manual into $data"
echo

set -e
mkdir -p "$plugins/VST3" "$plugins/CLAP" "$plugins/Components" "$data"
for p in "VST3/Fabled480.vst3" "CLAP/Fabled480.clap" "Components/Fabled480.component"; do
    rm -rf "$plugins/$p"
    cp -R "$here/$(basename "$p")" "$plugins/$p"
    xattr -dr com.apple.quarantine "$plugins/$p" 2>/dev/null || true
done
for f in LICENSE.txt THIRD_PARTY_NOTICES.md "Fabled480 Manual.pdf" Vapor480.irdata; do
    if [ -f "$here/$f" ]; then cp "$here/$f" "$data/"; fi
done
killall -9 AudioComponentRegistrar 2>/dev/null || true

echo "Done. Rescan plug-ins in your host."
echo "To remove Fabled480, delete the three Fabled480 plug-ins above and the folder $data"
