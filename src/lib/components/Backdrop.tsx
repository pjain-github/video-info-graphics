import {Circle, Gradient, Node, Rect} from '@motion-canvas/2d';
import {useRandom} from '@motion-canvas/core';

import {colors} from '../theme';

export interface BackdropProps {
  top?: string;
  bottom?: string;
  stars?: number;
}

/** Full-screen gradient with optional stars. Add it first so it sits behind. */
export function Backdrop({
  top = colors.space,
  bottom = colors.spaceLight,
  stars = 90,
}: BackdropProps) {
  // Seeded, so the stars land in the same places on every render.
  const random = useRandom(7);

  return (
    <Node>
      <Rect
        width={1920}
        height={1080}
        fill={
          new Gradient({
            from: [0, -540],
            to: [0, 540],
            stops: [
              {offset: 0, color: top},
              {offset: 1, color: bottom},
            ],
          })
        }
      />
      {Array.from({length: stars}, () => (
        <Circle
          x={random.nextInt(-940, 940)}
          y={random.nextInt(-520, 520)}
          size={random.nextInt(2, 8)}
          opacity={random.nextFloat(0.2, 0.8)}
          fill={colors.white}
        />
      ))}
    </Node>
  );
}
