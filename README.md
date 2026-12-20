# Fabled480

A true stereo and surround convolution reverb with Weave, VST3 and CLAP, playing the 94 presets of Vapor480.

Vapor480's presets are rebuilt from measurements of impulse responses of a Lexicon 480L. No audio is stored: the plugin generates each preset from one 9 MB data file when you choose it.

**Weave: convolution that is never the same twice.** Every preset has eight takes that differ slightly. Weave moves between them, early reflections and tail together, crossfading to a random one each second. It is always on; Low CPU turns it off.

## Presets

Ten sections, each with its own colour: Halls, Concert Halls, Drifting Halls, Plates, Rich Plates, Ambiences, Post, Rooms, Drifting Rooms and Wild Spaces.

## Controls

The same as Sublime7:

- **Decay Time**, 0.02 to 30 s, with low and high multipliers. It starts at the preset's own time; double-click to return to it.
- **Early / Late** balance, 32 early-reflection **patterns**, separate roll-offs, and pre-delay with tempo sync.
- **Very Low Freq**: the reverb below about 80 Hz (Off, -20 to +10 dB; 0 dB is the preset unchanged).
- **Delay** copies feeding the late reverb, free or synced to the tempo.
- **Ducker** on the tail or the whole reverb, from the main input or the sidechain.
- **Master Equaliser**: lo cut, three shelf/bell bands and hi cut.
- **Surround** from quad and 5.1 up to 9.1.6, with a decorrelated reverb for each speaker pair.
- Preset files, a dark and a light theme, program automation, and Large Blocks, Low CPU and Half Rate modes.

## Building

    cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
    cmake --build build --target Fabled480_VST3 Fabled480_CLAP

Then copy `resources/vapor/Vapor480.irdata` to the Fabled480 data folder (`~/.local/share/Fabled480` on Linux), or drop it on the plugin window. [NOTES.md](NOTES.md) covers the layout and the checks.

## Vapor480 IR pack (optional)

**Vapor480 IR Pack** in the gear menu writes all 94 presets to one file (about 690 MB), so they load faster. You can stop and carry on later, or drop a finished `Vapor480.irpack` on the window.

## Credits and licence

Fabled480 is by chmaha and builds on Sublime7 by chmaha, with [pschopen](https://github.com/pschopen) as co-author. It is free software under the GNU General Public License, version 3 or later ([LICENSE](LICENSE)).

The convolution engine, decay rebuilding, roll-offs and delay are based on [Concert7](https://github.com/pschopen/concert7) by pschopen. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the rest.

Vapor480 is not affiliated with or endorsed by Lexicon, Harman or LiquidSonics.

Claude generated some of this code.
