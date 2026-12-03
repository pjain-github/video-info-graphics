import {Circle, Node, NodeProps} from '@motion-canvas/2d';

import {colors} from '../theme';

export interface PlanetProps extends NodeProps {
  radius?: number;
  color?: string;
  landColor?: string;
}

/** Flat planet with a soft glow and a few blobs of land. */
export function Planet({
  radius = 200,
  color = colors.blue,
  landColor = colors.green,
  ...props
}: PlanetProps) {
  const size = radius * 2;

  return (
    <Node {...props}>
      <Circle size={size * 1.18} fill={color} opacity={0.2} />
      <Circle size={size} fill={color} clip>
        <Circle x={-radius * 0.35} y={-radius * 0.25} size={[radius * 0.9, radius * 0.6]} fill={landColor} />
        <Circle x={radius * 0.4} y={radius * 0.35} size={[radius * 0.7, radius * 0.8]} fill={landColor} />
        <Circle x={radius * 0.55} y={-radius * 0.55} size={radius * 0.4} fill={landColor} />
      </Circle>
    </Node>
  );
}
