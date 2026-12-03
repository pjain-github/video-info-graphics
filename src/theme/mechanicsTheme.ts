/** Dark technical look for the "under the hood" layer of the videos. */
export const mech = {
  background: '#09090b',
  grid: '#18181b',
  gridSpacing: 48,
  surface: '#18181b',
  border: '#27272a',
  radius: 16,
  stroke: 2,
  text: '#fafafa',
  muted: '#a1a1aa',
  dead: '#3f3f46',

  /** Active agents, normal packets, valid tool calls. */
  cyan: '#06b6d4',
  /** Scorer, oversight rules, system prompts. */
  violet: '#8b5cf6',
  /** Shared storage, reward points, message boards, reward hacking. */
  amber: '#f59e0b',
  /** Impossible tasks, breaches, exploits, agents dropping out. */
  coral: '#f43f5e',
} as const;

export const mechText = {
  fontFamily: 'Nunito',
  fontWeight: 600,
  fill: mech.text,
} as const;
