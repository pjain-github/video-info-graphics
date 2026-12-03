import {Circle, Node, NodeProps} from '@motion-canvas/2d';

import {colors} from '../theme';

export interface SunProps extends NodeProps {
  radius?: number;
}

/** Sun made of stacked translucent circles. */
export function Sun({radius = 150, ...props}: SunProps) {
  return (
    <Node {...props}>
      <Circle size={radius * 3} fill={colors.orange} opacity={0.12} />
      <Circle size={radius * 2.4} fill={colors.orange} opacity={0.25} />
      <Circle size={radius * 2} fill={colors.yellow} />
    </Node>
  );
}
