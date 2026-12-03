import {Node, NodeProps, Path} from '@motion-canvas/2d';

import {mech} from '../../theme/mechanicsTheme';
import {AgentDot, Card, Label} from './primitives';
import {copy} from './storyCopy';

const PITCH_X = 180;
const PITCH_Y = 124;
const COLUMNS = 28; // on each side of the middle
const ROWS = 22;

/**
 * One sandbox in the middle of thousands. The surrounding cells are drawn as
 * two long paths, which is far cheaper than thousands of separate shapes.
 */
export function HookField({pulse, field, ...props}: NodeProps & {pulse: () => number; field: () => number}) {
  let cells = '';
  let dots = '';
  for (let column = -COLUMNS; column <= COLUMNS; column++) {
    for (let row = -ROWS; row <= ROWS; row++) {
      if (column === 0 && row === 0) continue;
      const x = column * PITCH_X;
      const y = row * PITCH_Y;
      cells += `M ${x - 75} ${y - 48} h 150 v 96 h -150 Z `;
      dots += `M ${x - 15} ${y} a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0 Z `;
    }
  }

  return (
    <Node {...props}>
      <Node opacity={field}>
        <Path data={cells} fill={mech.surface} stroke={'#52525b'} lineWidth={5} />
        <Path data={dots} fill={mech.cyan} opacity={() => 0.65 + pulse() * 0.35} />
      </Node>
      <Card width={150} height={96} stroke={mech.cyan} shadowColor={mech.cyan} shadowBlur={24} radius={10}>
        <AgentDot y={6} size={18} pulse={pulse} />
        <Label y={-32} fontSize={11} fill={mech.muted} text={copy.matrix.cell} />
      </Card>
    </Node>
  );
}
