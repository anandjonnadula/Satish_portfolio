import type { Theme } from '../../hooks/useAppState'

export type Palette = {
  accent: string
  accent2: string
  steel: string
  darkSteel: string
  plate: string
  chrome: string
  brass: string
  rubber: string
  envBg: string
  line: string
}

export const palettes: Record<Theme, Palette> = {
  dark: {
    accent: '#00c2ff',
    accent2: '#00e0b8',
    steel: '#c9d1d9',
    darkSteel: '#4b5868',
    plate: '#2b3540',
    chrome: '#e6edf3',
    brass: '#c8a15a',
    rubber: '#12161c',
    envBg: '#262d36',
    line: '#00c2ff',
  },
  light: {
    accent: '#087ead',
    accent2: '#008f83',
    steel: '#c2ccd6',
    darkSteel: '#5d6b7b',
    plate: '#8d9aa8',
    chrome: '#f2f5f8',
    brass: '#c59a4e',
    rubber: '#1d232b',
    envBg: '#262d36',
    line: '#087ead',
  },
}
