import type { Song } from "./tracker";

/** All music is original, written for this game. 16-step bars at eighth-note resolution. */

/** Mainville: a warm, unhurried walking theme in C major (4 bars, 64 steps). */
export const MAINVILLE_THEME: Song = {
  id: "mainville",
  bpm: 108,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.5,
      pattern: [
        "E5 _ G5 _ E5 D5 C5 _  D5 _ E5 _ - - - -",
        "F5 _ A5 _ F5 E5 D5 _  E5 _ G5 _ - - - -",
        "G5 _ E5 _ C5 _ E5 _   D5 _ B4 _ G4 _ - -",
        "A4 _ C5 _ E5 _ D5 _   C5 _ _ _ - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "C3 - G3 - C3 - G3 -   C3 - G3 - C3 - G3 -",
        "F3 - C4 - F3 - C4 -   C3 - G3 - C3 - G3 -",
        "C3 - G3 - E3 - G3 -   G2 - D3 - G2 - D3 -",
        "A2 - E3 - A2 - E3 -   F2 - C3 - G2 - D3 -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.12,
      pattern: Array.from({ length: 8 }, () => "- - - - A5 - - -").join(" "),
    },
  ],
};

/** Battle: a faster, tenser A-minor loop (4 bars, 64 steps). */
export const BATTLE_THEME: Song = {
  id: "battle",
  bpm: 150,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.45,
      pattern: [
        "A4 _ C5 A4 E5 _ C5 A4   B4 _ D5 B4 F5 _ D5 B4",
        "C5 _ E5 C5 G5 _ E5 C5   B4 _ D5 B4 G#4 _ B4 -",
        "A4 _ C5 A4 E5 _ C5 A4   F5 _ E5 D5 C5 _ B4 _",
        "A4 _ E5 _ A5 _ G5 _     E5 _ C5 _ B4 _ G#4 -",
      ].join(" "),
    },
    {
      wave: "sawtooth",
      gain: 0.22,
      pattern: [
        "A2 A2 - A2 A2 - A2 A2   G2 G2 - G2 G2 - G2 G2",
        "F2 F2 - F2 F2 - F2 F2   E2 E2 - E2 E2 - E2 E2",
        "A2 A2 - A2 A2 - A2 A2   D3 D3 - D3 D3 - D3 D3",
        "F2 F2 - F2 F2 - F2 F2   E2 E2 - E2 E2 - E2 E2",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.14,
      pattern: Array.from({ length: 8 }, () => "A5 - - - A5 - A5 -").join(" "),
    },
  ],
};

/** Array Atoll: a breezy, lilting G-major island theme (4 bars, 64 steps). */
export const ATOLL_THEME: Song = {
  id: "atoll",
  bpm: 96,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "triangle",
      gain: 0.7,
      pattern: [
        "B4 _ D5 _ G5 _ D5 _   B4 _ A4 _ G4 - - -",
        "C5 _ E5 _ A5 _ E5 _   C5 _ B4 _ A4 - - -",
        "D5 _ F#5 _ A5 _ F#5 _  D5 _ E5 _ F#5 _ E5 _",
        "D5 _ B4 _ G4 _ A4 _   G4 - - - - - - -",
      ].join(" "),
    },
    {
      wave: "square",
      gain: 0.18,
      pattern: [
        "- - G4 - - - B4 -   - - G4 - - - B4 -",
        "- - A4 - - - C5 -   - - A4 - - - C5 -",
        "- - A4 - - - D5 -   - - A4 - - - D5 -",
        "- - G4 - - - B4 -   - - G4 - - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "G2 - - - D3 - - -   G2 - - - D3 - - -",
        "A2 - - - E3 - - -   A2 - - - E3 - - -",
        "D3 - - - A3 - - -   D3 - - - A3 - - -",
        "G2 - - - D3 - - -   G2 - - - - - - -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.08,
      pattern: Array.from({ length: 8 }, () => "- - - - A5 - - -").join(" "),
    },
  ],
};

/** Window Woods: a hushed, rustling E-minor forest theme with a sliding two-note motif (4 bars, 64 steps). */
export const WOODS_THEME: Song = {
  id: "woods",
  bpm: 88,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "triangle",
      gain: 0.7,
      pattern: [
        "E5 _ G5 _ B5 _ G5 _   E5 _ F#5 _ G5 - - -",
        "D5 _ F#5 _ A5 _ F#5 _  D5 _ E5 _ F#5 - - -",
        "C5 _ E5 _ G5 _ E5 _   C5 _ D5 _ E5 _ D5 _",
        "B4 _ D5 _ F#5 _ E5 _  D5 _ B4 _ E5 - - -",
      ].join(" "),
    },
    {
      wave: "square",
      gain: 0.14,
      pattern: [
        "- - B4 - - - E5 -   - - B4 - - - E5 -",
        "- - A4 - - - D5 -   - - A4 - - - D5 -",
        "- - G4 - - - C5 -   - - G4 - - - C5 -",
        "- - F#4 - - - B4 -  - - G4 - - - B4 -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "E2 - - - B2 - - -   E2 - - - B2 - - -",
        "D2 - - - A2 - - -   D2 - - - A2 - - -",
        "C2 - - - G2 - - -   C2 - - - G2 - - -",
        "B1 - - - F#2 - - -  E2 - - - - - - -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.06,
      pattern: Array.from({ length: 8 }, () => "- - - - - - A5 -").join(" "),
    },
  ],
};

/** Hashwood Harbor: a swaying D-mixolydian sea shanty over a rolling bass (4 bars, 64 steps). */
export const HARBOR_THEME: Song = {
  id: "harbor",
  bpm: 108,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.2,
      pattern: [
        "D5 _ F#5 _ A5 - F#5 _  D5 _ E5 _ F#5 - - -",
        "G5 _ B5 _ A5 - F#5 _  E5 _ F#5 _ G5 - - -",
        "A5 _ C6 _ B5 - G5 _   F#5 _ A5 _ E5 - - -",
        "D5 _ F#5 _ A5 - F#5 _  E5 _ C5 _ D5 - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.45,
      pattern: [
        "- - A4 - - - A4 -   - - A4 - - - A4 -",
        "- - B4 - - - B4 -   - - A4 - - - A4 -",
        "- - C5 - - - B4 -   - - A4 - - - G4 -",
        "- - A4 - - - A4 -   - - G4 - - - A4 -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "D2 - - - A2 - - -   D2 - - - A2 - - -",
        "G2 - - - D3 - - -   A2 - - - E2 - - -",
        "A2 - - - E3 - - -   D2 - - - A2 - - -",
        "D2 - - - A2 - - -   G2 - - - A2 - - -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.05,
      pattern: Array.from({ length: 8 }, () => "- - A5 - - - - -").join(" "),
    },
  ],
};

/** Stackspire: a stately C-minor march that climbs in stacked phrases (4 bars, 64 steps). */
export const SPIRE_THEME: Song = {
  id: "spire",
  bpm: 100,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.18,
      pattern: [
        "C5 _ _ _ Eb5 _ G5 _  C6 - - - G5 - - -",
        "Ab5 _ _ _ G5 _ Eb5 _  F5 - - - D5 - - -",
        "Eb5 _ G5 _ Bb5 - G5 _  Eb6 - - - Bb5 - - -",
        "C6 _ Bb5 _ Ab5 _ G5 _  G5 - - - - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.4,
      pattern: [
        "G4 - Eb4 - G4 - Eb4 -   G4 - Eb4 - G4 - Eb4 -",
        "Ab4 - F4 - Ab4 - F4 -   Bb4 - F4 - Bb4 - F4 -",
        "Bb4 - G4 - Bb4 - G4 -   Bb4 - G4 - Bb4 - G4 -",
        "Ab4 - F4 - Ab4 - F4 -   B4 - G4 - B4 - G4 -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "C2 - - - C3 - - -   C2 - - - G2 - - -",
        "Ab1 - - - Ab2 - - -   Bb1 - - - Bb2 - - -",
        "Eb2 - - - Eb3 - - -   Eb2 - - - Bb2 - - -",
        "Ab1 - - - Ab2 - - -   G2 - - - G2 - - -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.05,
      pattern: Array.from({ length: 8 }, () => "- - A5 - - - A5 -").join(" "),
    },
  ],
};

/** Chainlink Caves: a slow, echoing D-minor theme; arpeggios drip like water down the chain (4 bars, 64 steps). */
export const CAVES_THEME: Song = {
  id: "caves",
  bpm: 92,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.16,
      pattern: [
        "D5 _ _ _ A4 _ _ _  F5 _ E5 _ D5 _ _ _",
        "C5 _ _ _ A4 _ _ _  Bb4 _ A4 _ G4 _ _ _",
        "D5 _ F5 _ A5 _ _ _  G5 _ F5 _ E5 _ _ _",
        "F5 _ E5 _ D5 _ _ _  E5 _ _ _ - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.35,
      pattern: [
        "D4 - A4 - F4 - A4 -   D4 - A4 - F4 - A4 -",
        "C4 - G4 - E4 - G4 -   Bb3 - F4 - D4 - F4 -",
        "D4 - A4 - F4 - A4 -   C4 - G4 - E4 - G4 -",
        "Bb3 - F4 - D4 - F4 -   A3 - E4 - A3 - E4 -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "D2 _ _ _ _ _ _ _   D2 _ _ _ A1 _ _ _",
        "C2 _ _ _ _ _ _ _   Bb1 _ _ _ _ _ _ _",
        "D2 _ _ _ _ _ _ _   C2 _ _ _ _ _ _ _",
        "Bb1 _ _ _ _ _ _ _   A1 _ _ _ A1 _ _ _",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.04,
      pattern: Array.from({ length: 4 }, () => "- - - - - - A5 - - - - - - - - A5").join(" "),
    },
  ],
};

/**
 * Recursion Ruins: a solemn E-Phrygian processional. The opening motif repeats one step lower in bar 2, a
 * small copy of itself, the way the temple's courts nest (4 bars, 64 steps).
 */
export const RUINS_THEME: Song = {
  id: "ruins",
  bpm: 84,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.16,
      pattern: [
        "E5 _ G5 _ F5 _ E5 _  B4 _ _ _ - - - -",
        "D5 _ F5 _ E5 _ D5 _  A4 _ _ _ - - - -",
        "E5 _ F5 E5 D5 _ C5 _  B4 _ C5 _ D5 _ _ _",
        "E5 _ _ _ B4 _ F4 _  E4 _ _ _ - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.35,
      pattern: [
        "E4 - B4 - G4 - B4 -  E4 - B4 - G4 - B4 -",
        "D4 - A4 - F4 - A4 -  D4 - A4 - F4 - A4 -",
        "C4 - G4 - E4 - G4 -  F4 - C5 - A4 - C5 -",
        "E4 - B4 - G4 - B4 -  E4 - B4 - F4 - B4 -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "E2 _ _ _ _ _ _ _  E2 _ _ _ B1 _ _ _",
        "D2 _ _ _ _ _ _ _  D2 _ _ _ A1 _ _ _",
        "C2 _ _ _ _ _ _ _  F2 _ _ _ _ _ _ _",
        "E2 _ _ _ _ _ _ _  F2 _ _ _ E2 _ _ _",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.05,
      pattern: Array.from({ length: 4 }, () => "A5 - - - - - - -  - - - - A5 - - -").join(" "),
    },
  ],
};

/**
 * Bisect Bay: a bright D-major harbour air over a 3-3-2 surf rhythm. Bar 1 states the motif over a whole bar,
 * bar 2 answers it in half the space twice, bar 3 in quarters, the way each probe halves the window, and bar 4
 * settles on the tonic like lo meeting hi (4 bars, 64 steps).
 */
export const BAY_THEME: Song = {
  id: "bay",
  bpm: 104,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.15,
      pattern: [
        "D5 _ _ _ F#5 _ _ _ A5 _ _ _ F#5 _ E5 _",
        "D5 _ F#5 _ A5 _ E5 _  D5 _ F#5 _ B5 _ A5 _",
        "D5 F#5 A5 F#5 E5 G5 B5 G5  F#5 A5 D6 A5 E5 _ C#5 _",
        "D5 _ _ _ A4 _ _ _ D5 _ _ _ - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.32,
      pattern: [
        "F#4 - A4 - F#4 - A4 -  F#4 - A4 - G4 - A4 -",
        "F#4 - A4 - G4 - B4 -  F#4 - A4 - G4 - B4 -",
        "B4 - D5 - G4 - B4 -  A4 - D5 - G4 - A4 -",
        "F#4 - A4 - E4 - A4 -  F#4 - A4 - - - - -",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "D2 _ _ _ A2 _ _ _  D2 _ _ _ A1 _ _ _",
        "D2 _ _ _ G2 _ _ _  D2 _ _ _ G2 _ _ _",
        "G2 _ _ _ E2 _ _ _  D2 _ _ _ A1 _ _ _",
        "D2 _ _ _ A1 _ _ _  D2 _ _ _ - - - -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.04,
      pattern: Array.from({ length: 4 }, () => "A5 - - A5 - - A5 -  A5 - - A5 - - A5 -").join(" "),
    },
  ],
};

/** The melody of the Sorting Steppes theme before it is sorted: the eight notes of its first bar. */
export const STEPPES_MOTIF = ["E5", "D5", "G5", "B4", "A5", "G4", "B5", "A4"] as const;

/**
 * Sorting Steppes: a galloping G-major pentatonic trail song that sorts itself. Bar 1 plays eight notes out of order,
 * bar 2 has merged them into sorted pairs, bar 3 into sorted fours, and bar 4 climbs all eight in order: a
 * bottom-up merge sort, one pass per bar, like the canyon (4 bars, 64 steps).
 */
export const STEPPES_THEME: Song = {
  id: "steppes",
  bpm: 116,
  stepsPerBeat: 2,
  channels: [
    {
      wave: "square",
      gain: 0.15,
      pattern: [
        "E5 _ D5 _ G5 _ B4 _  A5 _ G4 _ B5 _ A4 _",
        "D5 _ E5 _ B4 _ G5 _  G4 _ A5 _ A4 _ B5 _",
        "B4 _ D5 _ E5 _ G5 _  G4 _ A4 _ A5 _ B5 _",
        "G4 _ A4 _ B4 _ D5 _  E5 _ G5 _ A5 _ B5 _",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.3,
      pattern: [
        "G4 - B4 D5 G4 - B4 D5  A4 - D5 F#5 A4 - D5 F#5",
        "G4 - B4 D5 G4 - B4 D5  E4 - G4 B4 E4 - G4 B4",
        "E4 - G4 B4 E4 - G4 B4  C4 - E4 G4 C4 - E4 G4",
        "G4 - B4 D5 G4 - B4 D5  C4 - E4 G4 D4 - F#4 A4",
      ].join(" "),
    },
    {
      wave: "triangle",
      gain: 0.8,
      pattern: [
        "G2 _ _ - D2 _ G2 _  D2 _ _ - A2 _ D2 _",
        "G2 _ _ - D2 _ G2 _  E2 _ _ - B2 _ E2 _",
        "E2 _ _ - B2 _ E2 _  C2 _ _ - G2 _ C2 _",
        "G2 _ _ - D2 _ G2 _  C2 _ _ - D2 _ _ -",
      ].join(" "),
    },
    {
      wave: "noise",
      gain: 0.04,
      pattern: Array.from({ length: 8 }, () => "A5 - A5 A5 A5 - A5 A5").join(" "),
    },
  ],
};

export const SONGS = { mainville: MAINVILLE_THEME, atoll: ATOLL_THEME, woods: WOODS_THEME, harbor: HARBOR_THEME, spire: SPIRE_THEME, caves: CAVES_THEME, ruins: RUINS_THEME, bay: BAY_THEME, steppes: STEPPES_THEME, battle: BATTLE_THEME } as const;
export type SongId = keyof typeof SONGS;
