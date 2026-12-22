# Fabled480 notes

JUCE VST3 / CLAP convolution reverb made from Sublime7 1.9.0: the same DSP, post-chain and window, playing Vapor480 only.

## Layout

- `src/concert7/` Concert7's DSP as in Sublime7, with one addition: `designIR` and `prepareSourceTake` take a stop check, so a long preset (Reverb Tail, 30 s) can be left at once. Its second-bank, Nonlin and timed VLF code is unused here.
- `src/vapor/` the generator from `vapor-dev/generator` (reads data file version 2), unchanged. `resources/vapor/Vapor480.irdata` is the data file.
- `src/fabled/Library.*` the preset list, in data file order. The id is `V480/` + the preset's seed in hex, so renaming a preset keeps sessions working. Sessions also store the name, only for the message when a preset is missing.
- `src/fabled/PresetTable.*` the default preset, the 32 early pattern donors (by seed, shortest early part first) and `PresetDecays.inc`, each preset's own reverb time. Make the last one again when the data file changes: `fabled480-dev vapor table > src/fabled/PresetDecays.inc`.
- `src/fabled/VaporSource.*` one take (`VaporBank`) and takes 2 to 8 in the background (`VaporTakes`). `VaporPack.*`, `PackBuilder.*` the `.irpack` file.
- `src/plugin/` processor, parameters, shared state, editor glue. `src/gui/` the window.
- `tools/title.py` draws the title outlines into `src/gui/title.inc` (needs fonttools and uharfbuzz).

## Level and rate

Presets are generated at the host rate up to 48 kHz; above that at 48 kHz, then resampled. Level: samples x 48000 / rate, the preset's `masterDb`, +4.1 dB for the set, -34 dB (`kSetLevelDb`). FIRplay plays the captures at the same level.

## Differences from Sublime7

- Decay Time starts at the preset's own time and goes down to 0.02 s (six presets are shorter than 0.2 s). The table holds the time at 48 kHz, so the knob shows the same value at every rate.
- Very Low Freq: 0 dB is the preset unchanged, range Off, -20 to +10 dB.
- Pattern: the donor's early part is scaled to the energy of the preset's own.
- No captures, no factory table, no welcome screen. A small panel asks for the data file when it is missing or damaged.
- Ten section colours (`kAccents` in `AmbienceGui.cpp`, Radix Colors 3.0.0 step 11, dark and light).

## Motion

`src/fabled/Motion.*` runs on the late stream only, before the ducker, so Depth above 0 splits the late reverb off as the Late ducker does. Four allpass filters in series per channel (Schroeder 1962), with their delays moved along random curves (Dattorro, "Effect Design", JAES 1997) taken from Concert7's `RandomLfo`. Spin is the rate of the curves, Wander their range in ms, Depth the allpass coefficient from 0.88 (almost still) to 0.45. The allpass form is the energy-preserving one, and the delays are read with a 16-tap windowed sinc, so tone, level and decay stay as they are. Each speaker pair has its own curves; a mono pair moves together. Presets start at 0.5 Hz, 1 ms and 25 %, so the late reverb is normally split off. `fabled960-dev motion` checks it; the checks that compare with a designed response run with it off (`motionForChecks`).

The code is the same as in Numinous960. Here the three parameters come last in the list and carry version hint 2, so the older ones keep their places in hosts, and `applyStateTree` gives a state without `motionDepth` a Depth of 0.

## Data file lookup

`Shared::findVapor`: `FABLED480_VAPOR` / `FABLED480_PACK` (a file, or `off`), the saved path, the data folders (beside the plugin, `~/.local/share/Fabled480` and so on), Downloads. `FABLED480_PACK_TARGET` moves the file the pack is written to. The pack is only used with the data file it was made from, at every rate: it holds the same 48 kHz takes that would be generated.

## Checks

Build `Fabled480Dev`, then run `fabled480-dev` with: `plugin`, `gui`, `surround`, `sursweep --quick`, `weave`, `eq`, `motion`, `live`, `blocks`, `vst3 --path`, `start --data file` (needs `FABLED480_VAPOR=off`), and `vapor` with `names`, `levels`, `patterns`, `tail`, `play`, `offline`, `damaged`, `pack`, `build`, `renew` or `gui`. Set `HOME` to a scratch folder so your own settings stay as they are.

## Installers

The same as Sublime7 (see its NOTES.md, Installers): `.github/workflows/release.yml` builds Linux (ubuntu-22.04), Windows (windows-2022, NSIS) and macOS (macos-15, universal, `.pkg`) on a pushed tag `v*` and uploads them to a draft release; a manual run keeps them as workflow artifacts. The Linux job runs `Fabled480Dev start` without the data file. `installer/package.sh linux|windows|macos <Release artefacts> <out>` makes one installer, `installer/release.sh` the local fallback from cross builds. All carry `Vapor480.irdata` (9.2 MB), LICENSE.txt, THIRD_PARTY_NOTICES.md, licences/ and the manual.

## Website and manual

- GitHub Pages from main /docs, https://chmaha.github.io/fabled480/. The colour picker (`COLOURS` in `docs/js/site.js`, the dark theme of `AmbienceGui::applyTheme` for each accent) switches the screenshots in docs/img/<colour>/.
- `python3 tools/site_shots.py` renders them with the dev tool, four at a time (set `FABLED480_PACK` to a pack to make it faster). docs/img/num.png and the "480" path in docs/index.html are League Spartan Bold outlines.
- Manual: docs/manual/manual.src.html + manual.css -> `sh tools/manual.sh` (WeasyPrint) -> docs/Fabled480-Manual.pdf.
