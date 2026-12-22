# Fabled480

**A free true stereo and surround convolution reverb with Weave**, VST3 and CLAP (plus AU on macOS), for Linux, macOS and Windows, playing 94 presets modelled on the Lexicon 480L.

![Fabled480](docs/img/fabled480.png)

**[Website](https://chmaha.github.io/fabled480/)** · **[PDF manual](https://chmaha.github.io/fabled480/Fabled480-Manual.pdf)**

**Weave: convolution that is never the same twice.** Plain convolution freezes one moment of a reverb. Every preset here has eight takes that differ slightly. Weave moves between them, early reflections and tail together, crossfading to a random one each second. Held notes gain a faint shimmer; level and tone stay put. Always on; Low CPU turns it off.

The presets are **[Vapor480](https://chmaha.github.io/vapor/)**, rebuilt from measurements of impulse responses of a Lexicon 480L. No audio is stored: Fabled480 generates each preset from one 9 MB data file when you choose it. They are in ten sections, each with its own colour: Halls, Concert Halls, Drifting Halls, Plates, Rich Plates, Ambiences, Post, Rooms, Drifting Rooms and Wild Spaces.

A preset loads with its own response and gentle Motion in the tail, and you can reshape it from there, with the same controls as [Sublime7](https://chmaha.github.io/sublime7/), plus Motion:

- **Decay Time** rebuilds the response to any reverb time from 0.02 to 30 s, with low and high multipliers. It starts at the preset's own time; double-click to return to it.
- **Early / Late** balance, 32 early-reflection **patterns**, separate roll-offs, and pre-delay with tempo sync.
- **Very Low Freq**: the level of the reverb below about 80 Hz (Off, -20 to +10 dB; 0 dB is the preset unchanged).
- **Delay** copies feeding the late reverb, free or synced to the tempo.
- **Ducker**: threshold, ratio, attack, release and trim with a gain reduction meter. Ducks only the tail, leaving the early reflections, or the whole reverb, from the main input or the sidechain.
- **Motion**: Spin, Wander and Depth add slow random movement to the tail. On gently by default (0.5 Hz, 1 ms, 25 %); Depth at 0 turns it off.
- **Master Equaliser**: lo cut, three shelf/bell bands and hi cut on the reverb.
- **Surround**: from quad and 5.1 up to 7.1.4 and 9.1.6. Every speaker pair gets its own decorrelated reverb, with propagation modes, crossfeed, and trim, delay and width for each speaker row.
- Preset files, separate early, late and VLF meters, tooltips on every control, a colour for every section (or one of ten for all) in a dark and a light theme, program automation, and Large Blocks, Low CPU and Half Rate modes.

## Download and install

Get the installer for your system from the [Releases](https://github.com/chmaha/fabled480/releases) page.

| System | Installer | Plugins go to |
|---|---|---|
| Linux | `Fabled480-<version>-linux-x86_64.tar.gz`: unpack it and run `./install.sh` in the folder (add `--system` with sudo for all users, `--uninstall` to remove) | `~/.vst3`, `~/.clap` |
| macOS | `Fabled480-<version>-macos.pkg` (universal, Apple silicon and Intel) | `/Library/Audio/Plug-Ins/VST3`, `CLAP`, `Components` |
| Windows | `Fabled480-<version>-windows-x64.exe` | `C:\Program Files\Common Files\VST3`, `CLAP` |

The macOS and Windows installers are not signed by Apple or Microsoft, so the system warns the first time:

- **macOS:** if the installer is blocked, open *System Settings → Privacy & Security* and click **Open Anyway** next to the message about Fabled480, or clear the download flag in Terminal first: `xattr -d com.apple.quarantine ~/Downloads/Fabled480-*-macos.pkg`.
- **Windows:** "Windows protected your PC" → **More info** → **Run anyway**.

### Vapor480 IR pack (optional)

Fabled480 generates each preset when you choose it: the first take plays as soon as it is ready, the other seven follow in the background. **Vapor480 IR Pack** in the gear menu writes all 94 presets to one file (about 690 MB, ten minutes or more), so they load almost at once. You can stop and carry on later. A pack made with the [`vapor` program](https://github.com/chmaha/vapor/releases) (`vapor --set Vapor480 --format pack --all`) works too: drop it on the window.

The IR pack is worth having if:

- you browse a lot of presets and want each one to play sooner
- your computer is slow, or busy when you change presets
- your projects use many instances, so they open sooner

If you mostly pick one preset and stay with it, you can leave it out. The sound is the same either way.

## Building from source

    git clone --recursive https://github.com/chmaha/fabled480
    cmake -S fabled480 -B fabled480/build -G Ninja -DCMAKE_BUILD_TYPE=Release
    cmake --build fabled480/build --target Fabled480_VST3 Fabled480_CLAP

The installers put `resources/vapor/Vapor480.irdata` in the Fabled480 data folder (`~/.local/share/Fabled480` on Linux); copy it there after building, or drop it on the plugin window. [NOTES.md](NOTES.md) covers the layout, the checks in `tools/DevMain.cpp` and the installer scripts. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Credits and licence

Fabled480 is by chmaha and is made from [Sublime7](https://github.com/chmaha/sublime7). It is free software under the GNU General Public License, version 3 or later ([LICENSE](LICENSE)).

- The interface, Weave, [Vapor](https://github.com/chmaha/vapor), surround, the ducker, Motion and the Master Equaliser are by chmaha.
- The convolution engine, decay rebuilding, roll-offs and delay are based on [Concert7](https://github.com/pschopen/concert7) by pschopen (GPL-3.0-or-later).
- Vapor480 is rebuilt from measurements of impulse responses of a Lexicon 480L; no audio is stored. Fabled480 and Vapor480 are not affiliated with or endorsed by Lexicon, Harman or LiquidSonics.
- FFTConvolver and AudioFFT (HiFi-LoFi, MIT), JUCE 8, clap-juce-extensions and the CLAP SDK, stb_truetype, the Fira Sans, Doto, Liberation Sans and League Spartan fonts, and Radix Colors (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Claude generated some of this code.
