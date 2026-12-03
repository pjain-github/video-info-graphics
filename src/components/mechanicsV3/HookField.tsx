import {Node, NodeProps, Path} from '@motion-canvas/2d';

import {mech} from '../../theme/mechanicsTheme';
import {copy} from '../mechanics/storyCopy';
import {Card, Label} from '../mechanics/primitives';
import {Bot} from '../mechanicsV2/Bot';

const PITCH_X = 290;
const PITCH_Y = 215;
/** Opacity of each ring of cells, from the middle outwards. */
const RINGS = [1, 0.78, 0.52, 0.3, 0.14];
const RING_RADIUS = 760;

const roundedBox = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x - w / 2 + r} ${y - h / 2} h ${w - 2 * r} a ${r} ${r} 0 0 1 ${r} ${r} v ${h - 2 * r} a ${r} ${r} 0 0 1 ${-r} ${r} h ${2 * r - w} a ${r} ${r} 0 0 1 ${-r} ${-r} v ${2 * r - h} a ${r} ${r} 0 0 1 ${r} ${-r} Z `;

/**
 * One sandbox among many. The others fade with distance, so the pull-back reads
 * as a crowd of boxes rather than a background grid.
 */
export function HookField({clock, field, ...props}: NodeProps & {clock: () => number; field: () => number}) {
  const rings = RINGS.map(() => ({boxes: '', visors: ''}));
  for (let column = -14; column <= 14; column++) {
    for (let row = -11; row <= 11; row++) {
      if (column === 0 && row === 0) continue;
      // Every other row is shifted, which breaks up straight grid lines.
      const x = column * PITCH_X + (row % 2 === 0 ? 0 : PITCH_X / 2);
      const y = row * PITCH_Y;
      const ring = Math.floor(Math.hypot(x, y * 1.5) / RING_RADIUS);
      if (ring >= RINGS.length) continue;
      rings[ring].boxes += roundedBox(x, y, 200, 136, 30);
      rings[ring].visors += roundedBox(x - 25, y, 30, 24, 11) + roundedBox(x + 25, y, 30, 24, 11);
    }
  }

  return (
    <Node {...props}>
      <Node opacity={field}>
        {rings.map((ring, i) => (
          <Node opacity={RINGS[i]}>
            <Path data={ring.boxes} fill={'#10222e'} stroke={'#22718a'} lineWidth={6} />
            <Path data={ring.visors} fill={mech.cyan} />
          </Node>
        ))}
      </Node>
      <Card width={200} height={136} stroke={mech.cyan} shadowColor={mech.cyan} shadowBlur={30} radius={30}>
        <Bot clock={clock} scale={0.64} y={14} />
        <Label y={-50} fontSize={14} fill={mech.muted} text={copy.matrix.cell} />
      </Card>
    </Node>
  );
}
