/** One place for the look of every video. Change it here, not in scenes. */
export const colors = {
  space: '#12123a',
  spaceLight: '#2a2470',
  white: '#fdf7ec',
  ink: '#1b1640',
  yellow: '#ffd23f',
  orange: '#ff8a3d',
  red: '#ff5470',
  pink: '#ff7eb6',
  purple: '#8c6cff',
  blue: '#3da9fc',
  lightBlue: '#a6e3ff',
  teal: '#2ee6c5',
  green: '#7bd651',
} as const;

export const fonts = {
  main: 'Nunito',
} as const;

export const text = {
  fontFamily: fonts.main,
  fontWeight: 900,
  fill: colors.white,
} as const;
