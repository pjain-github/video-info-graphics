/** Each emotion is a set of numbers, so the face can blend between any two. */
export interface Face {
  /** Vertical offsets: negative moves up. */
  browInner: number;
  browOuter: number;
  /** -1 frown, 1 smile. */
  smile: number;
  /** 0 closed, 1 wide open. */
  open: number;
  mouthWidth: number;
  eyes: number; // eye height
  blush: number;
  tear: number;
  anger: number;
  /** Posture. */
  headTilt: number;
  headDrop: number;
}

const base: Face = {
  browInner: 0, browOuter: 0, smile: 0.35, open: 0, mouthWidth: 40, eyes: 1,
  blush: 0, tear: 0, anger: 0, headTilt: 0, headDrop: 0,
};

export const emotions = {
  neutral: base,
  happy: {...base, browInner: -6, browOuter: -4, smile: 1, open: 0.55, mouthWidth: 52, blush: 0.55, headTilt: -3},
  sad: {...base, browInner: -13, browOuter: 7, smile: -0.85, mouthWidth: 34, eyes: 0.8, tear: 1, headTilt: 7, headDrop: 14},
  angry: {...base, browInner: 15, browOuter: -9, smile: -0.7, open: 0.22, mouthWidth: 44, eyes: 0.72, anger: 1, headDrop: 5},
  surprised: {...base, browInner: -17, browOuter: -13, smile: 0, open: 1, mouthWidth: 26, eyes: 1.2, headDrop: -4},
} satisfies Record<string, Face>;

export type Emotion = keyof typeof emotions;
