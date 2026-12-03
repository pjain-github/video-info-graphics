import {Circle, Node, NodeProps, Rect} from '@motion-canvas/2d';

import {colors} from '../theme';

/** Puffy flat cloud with a shaded base. */
export function Cloud(props: NodeProps) {
  const puffs = (color: string) => (
    <>
      <Rect width={320} height={90} radius={45} fill={color} />
      <Circle x={-60} y={-40} size={130} fill={color} />
      <Circle x={45} y={-55} size={170} fill={color} />
    </>
  );

  return (
    <Node {...props}>
      <Node y={14}>{puffs('#cde9ff')}</Node>
      {puffs(colors.white)}
    </Node>
  );
}
