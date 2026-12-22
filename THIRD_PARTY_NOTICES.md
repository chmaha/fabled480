# Third-party notices

Fabled480 is GPL-3.0-or-later (see LICENSE). It includes or builds on:

- **Concert7** by pschopen, GPL-3.0-or-later: `src/concert7` (DSP and parameters from commit 6054f9f; changed since: `IRDesigner.cpp` reports the native decay as the ISO 3382 T mid and has a single decay mode, the parameters are reduced to those Fabled480 uses, and the library and file loaders are removed) and the processor in `src/plugin/Processor.*`, which is adapted from it. https://github.com/pschopen/concert7
- **FFTConvolver** and **AudioFFT** by HiFi-LoFi, MIT licence (text in each file): `libs/FFTConvolver`. AudioFFT's fallback FFT is based on Takuya Ooura's radix-4 routines.
- **JUCE** 8, used under AGPL-3.0: `libs/JUCE`.
- **clap-juce-extensions** (MIT) and the **CLAP** SDK (MIT): `libs/clap-juce-extensions`.
- **stb_truetype** by Sean Barrett, public domain or MIT: `libs/stb`.
- **Fira Sans**, **Doto** and **Liberation Sans**, SIL Open Font License 1.1 (licence texts beside the fonts): `resources/fonts`. The title lettering is outlines of League Spartan Bold (SIL OFL 1.1, `resources/fonts/leaguespartan/OFL.txt`), made by `tools/title.py`.
- **Radix Colors** 3.0.0, MIT licence (text below): the accent colours in `src/gui/AmbienceGui.cpp`. https://www.radix-ui.com/colors
- **Vapor480** (`src/vapor`, `resources/vapor/Vapor480.irdata`) is by chmaha, GPL-3.0-or-later. Its programs are rebuilt from measurements of impulse responses of a Lexicon 480L; no audio is stored. Vapor480 is not affiliated with or endorsed by Lexicon, Harman or LiquidSonics. These names belong to their owners.
- Fabled480 is by chmaha and builds on Sublime7, which is by chmaha with pschopen as co-author. Weave, the interface, the processing after the convolution (VLF layer, Motion, tone, gate, width, Master Equaliser) and surround are by chmaha.

## Radix Colors licence

MIT License

Copyright (c) 2021 Radix

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
