// Fabled480 - true stereo convolution reverb
// Copyright (C) 2026 chmaha, GPL-3.0-or-later

#include "PresetTable.h"
#include <algorithm>
#include <iterator>

namespace fabled
{
namespace
{
struct Decay { juce::uint32 seed; float seconds; };

constexpr Decay kDecays[] = {
#include "PresetDecays.inc"
    { 0, 0.0f }
};

constexpr juce::uint32 kPatternSeeds[kNumEarlyPatterns] = {
    0x8a36d765, 0xb9149283, 0xd874330f, 0x3c1dc49f, 0xc103c8eb, 0x7fe22955, 0xd2eee48f, 0x1aba8677,
    0x314c541d, 0x38e846c5, 0xcd38d633, 0x63950533, 0xf9ee4429, 0xe5189ea7, 0xfad72fdf, 0xb54bf9b9,
    0x0bc0ff39, 0xb021fb7b, 0xfd65b5c9, 0x4afb2945, 0x504f4fbf, 0xc3dab2bf, 0x797d7cc5, 0xeb9817d3,
    0xeca7928f, 0x57928629, 0x47e4034d, 0x6f42d07d, 0x7f7cc32f, 0x163b125f, 0x468dcac3, 0x1845cc41
};
}

float presetDecay (juce::uint32 seed)
{
    const auto* found = std::find_if (std::begin (kDecays), std::end (kDecays), [seed] (const Decay& d) { return d.seed == seed; });
    return found == std::end (kDecays) ? 0.0f : found->seconds;
}

juce::uint32 earlyPatternSeed (int pattern)
{
    return juce::isPositiveAndBelow (pattern, kNumEarlyPatterns) ? kPatternSeeds[pattern] : 0;
}
}
