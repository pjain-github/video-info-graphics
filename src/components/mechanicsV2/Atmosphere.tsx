import {Gradient, Node, Rect, Shape, ShapeProps} from '@motion-canvas/2d';
import {ColorSignal, SimpleSignal} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {seeded} from './random';

interface BitsProps extends ShapeProps {
  clock: SimpleSignal<number>;
}

/** Small data fragments drifting upwards, drawn as one shape. */
class Bits extends Shape {
  private readonly clock: SimpleSignal<number>;
  private readonly bits: {x: number; y: number; speed: number; w: number; h: number}[];

  public constructor({clock, ...props}: BitsProps) {
    super(props);
    this.clock = clock;
    const random = seeded(11);
    this.bits = Array.from({length: 46}, () => ({
      x: random() * 1920 - 960,
      y: random() * 1200,
      speed: 14 + random() * 42,
      w: 4 + random() * 8,
      h: 8 + random() * 24,
    }));
  }

  protected override getPath(): Path2D {
    const path = new Path2D();
    const time = this.clock();
    for (const bit of this.bits) {
      const y = ((((bit.y - time * bit.speed) % 1200) + 1200) % 1200) - 600;
      path.rect(bit.x, y, bit.w, bit.h);
    }
    return path;
  }
}

/** Background that sits behind the camera: a soft glow that changes mood. */
export function Atmosphere({glow, clock}: {glow: ColorSignal<void>; clock: SimpleSignal<number>}) {
  // Rebuilt whenever the glow colour changes.
  const fill = () => new Gradient({
    type: 'radial',
    from: [0, 260],
    to: [0, 260],
    fromRadius: 0,
    toRadius: 1250,
    stops: [
      {offset: 0, color: glow().alpha(0.26)},
      {offset: 0.5, color: glow().alpha(0.07)},
      {offset: 1, color: glow().alpha(0)},
    ],
  });

  return (
    <Node>
      <Rect width={1920} height={1080} fill={mech.background} />
      <Rect width={1920} height={1080} fill={fill} />
      <Bits clock={clock} fill={glow} opacity={0.22} />
    </Node>
  );
}
