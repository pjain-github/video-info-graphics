/**
 * The channel's cast. A "look" is pure data: body shape, hair, skin and outfit.
 * To add a character or an outfit, add data here; the rig in Person.tsx draws it.
 */
export interface Body {
  /** Hip height above the ground. */
  legs: number;
  torso: number;
  shoulders: number;
  hips: number;
  head: number; // scale of the head
  arm: number; // length of each arm segment
  limb: number; // leg thickness
}

export type HairStyle = 'sidePart' | 'long' | 'bun' | 'tousled' | 'ponytail';
export type TopStyle = 'tee' | 'sweater' | 'blazer' | 'hoodie' | 'dungarees';
export type BottomStyle = 'trousers' | 'skirt' | 'shorts';

export interface Outfit {
  top: TopStyle;
  topColor: string;
  /** Shirt under a blazer or dungarees. */
  shirt?: string;
  accent?: string; // tie, drawstrings, necklace
  sleeve: 'short' | 'long';
  bottom: BottomStyle;
  bottomColor: string;
  shoes: string;
}

export interface Look {
  body: Body;
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: HairStyle;
  glasses?: boolean;
  outfit: Outfit;
}

const bodies = {
  man: {legs: 235, torso: 190, shoulders: 158, hips: 112, head: 1, arm: 96, limb: 50},
  woman: {legs: 228, torso: 174, shoulders: 126, hips: 120, head: 0.97, arm: 90, limb: 44},
  boy: {legs: 182, torso: 146, shoulders: 116, hips: 90, head: 0.98, arm: 76, limb: 40},
  girl: {legs: 176, torso: 140, shoulders: 106, hips: 92, head: 0.96, arm: 74, limb: 36},
} satisfies Record<string, Body>;

const man = {body: bodies.man, skin: '#e8ac82', skinShade: '#cf8f66', hair: '#33243f', hairStyle: 'sidePart' as const};
const woman = {body: bodies.woman, skin: '#b9775a', skinShade: '#9d5f46', hair: '#241a36'};
const boy = {body: bodies.boy, skin: '#f4c49c', skinShade: '#dca57c', hair: '#8a4a2f', hairStyle: 'tousled' as const};
const girl = {body: bodies.girl, skin: '#d99a72', skinShade: '#bd7f59', hair: '#4a2333', hairStyle: 'ponytail' as const};

export const cast = {
  manCasual: {
    ...man,
    outfit: {top: 'tee', topColor: '#1fb5a8', sleeve: 'short', bottom: 'trousers', bottomColor: '#3f5fa8', shoes: '#f4f1ea'},
  },
  manFormal: {
    ...man,
    glasses: true,
    outfit: {top: 'blazer', topColor: '#2b3566', shirt: '#f4f1ea', accent: '#ff5470', sleeve: 'long', bottom: 'trousers', bottomColor: '#222a52', shoes: '#1a1630'},
  },
  womanCasual: {
    ...woman,
    hairStyle: 'long',
    outfit: {top: 'sweater', topColor: '#ff6f61', accent: '#ffd23f', sleeve: 'long', bottom: 'trousers', bottomColor: '#4a67b5', shoes: '#f4f1ea'},
  },
  womanFormal: {
    ...woman,
    hairStyle: 'bun',
    outfit: {top: 'blazer', topColor: '#7a3f8f', shirt: '#f4f1ea', accent: '#ffd23f', sleeve: 'long', bottom: 'skirt', bottomColor: '#34234f', shoes: '#221636'},
  },
  boy: {
    ...boy,
    outfit: {top: 'hoodie', topColor: '#ffbe2e', accent: '#fdf7ec', sleeve: 'long', bottom: 'shorts', bottomColor: '#48557a', shoes: '#ff5470'},
  },
  girl: {
    ...girl,
    outfit: {top: 'dungarees', topColor: '#3d7fd9', shirt: '#c9a7ff', accent: '#ffd23f', sleeve: 'short', bottom: 'trousers', bottomColor: '#3d7fd9', shoes: '#2ee6c5'},
  },
} satisfies Record<string, Look>;

export type CastName = keyof typeof cast;

/** A copy of a look with changes, for extra people in crowds and meetings. */
export function variant(base: Look, changes: Omit<Partial<Look>, 'outfit'> & {outfit?: Partial<Outfit>}): Look {
  return {...base, ...changes, outfit: {...base.outfit, ...changes.outfit}};
}
