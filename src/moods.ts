export type MoodName = "calm" | "cozy" | "festive" | "blizzard";
export type PaletteName = "classic" | "warm" | "icy";

export interface Mood {
  /** Snowflakes on a 1280px-wide window (fewer on narrower screens). */
  flakes: number;
  /** Sideways push across a full fall, in vw. */
  wind: number;
  /** Fall-time multiplier: lower is faster. */
  fall: number;
  /** Background stars in the sky. */
  stars: number;
  /** Baubles hanging from the top edge. */
  baubles: number;
  /** Multiplier on the wait between sleighs and shooting stars. */
  rarity: number;
  /** Size multiplier for every decoration. */
  scale: number;
  /** Opacity of the whole layer. */
  opacity: number;
  /** Lights run in a chasing sequence instead of a slow breathing glow. */
  chase: boolean;
}

export const MOODS: Record<MoodName, Mood> = {
  calm: { flakes: 24, wind: 0, fall: 1.35, stars: 14, baubles: 3, rarity: 2.2, scale: 0.85, opacity: 0.8, chase: false },
  cozy: { flakes: 55, wind: 4, fall: 1, stars: 24, baubles: 4, rarity: 1, scale: 1, opacity: 1, chase: false },
  festive: { flakes: 90, wind: 6, fall: 0.9, stars: 36, baubles: 6, rarity: 0.55, scale: 1.08, opacity: 1, chase: true },
  blizzard: { flakes: 170, wind: 38, fall: 0.5, stars: 8, baubles: 3, rarity: 1.4, scale: 1, opacity: 1, chase: true },
};

export interface Palette {
  bulbs: string[];
  baubles: string[];
}

export const PALETTES: Record<PaletteName, Palette> = {
  classic: {
    bulbs: ["#e0262b", "#22a04b", "#f5b301", "#1f6fe0", "#d0237a"],
    baubles: ["#c4161c", "#1d7a3e", "#d4a017", "#1b4fa0", "#8e1b52"],
  },
  warm: {
    bulbs: ["#ffd28a", "#ffc46b", "#ffe3b0", "#ffb84d"],
    baubles: ["#c9a227", "#a51d2d", "#efe1c0", "#7a1712"],
  },
  icy: {
    bulbs: ["#9fd8ff", "#e6f6ff", "#78b6ea", "#c8b8ff"],
    baubles: ["#b8c7d9", "#5f8fc4", "#e9f1fa", "#7b6fd0"],
  },
};
