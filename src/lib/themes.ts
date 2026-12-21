export type MoodKey = 'sage' | 'ocean' | 'sand';

export interface MoodConfig {
  key: MoodKey;
  label: string;
  accent: string;
  accentStrong: string;
  accentWarm: string;
  strapColor: string;
  strapText: string;
  cardGlowA: string;
  cardGlowB: string;
}

export const MOODS: Record<MoodKey, MoodConfig> = {
  sage: {
    key: 'sage',
    label: 'Matcha Calm',
    accent: '#6ee7b7',
    accentStrong: '#34d399',
    accentWarm: '#f4a261',
    strapColor: '#e07a5f',
    strapText: '#fff8f0',
    cardGlowA: '#2dd4bf',
    cardGlowB: '#f4a261',
  },
  ocean: {
    key: 'ocean',
    label: 'Ocean Dusk',
    accent: '#7dd3fc',
    accentStrong: '#38bdf8',
    accentWarm: '#fda4af',
    strapColor: '#38bdf8',
    strapText: '#081018',
    cardGlowA: '#38bdf8',
    cardGlowB: '#fb7185',
  },
  sand: {
    key: 'sand',
    label: 'Lavender Lounge',
    accent: '#c4b5fd',
    accentStrong: '#a78bfa',
    accentWarm: '#fcd34d',
    strapColor: '#a78bfa',
    strapText: '#111015',
    cardGlowA: '#a78bfa',
    cardGlowB: '#fbbf24',
  },
};
