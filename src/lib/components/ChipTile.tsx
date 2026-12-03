import {Node, NodeProps, Rect, Txt} from '@motion-canvas/2d';

import {colors, text} from '../theme';

export interface ChipTileProps extends NodeProps {
  label: string;
  color: string;
  width?: number;
}

/** A generic processor drawn as a glowing tile with pins. No brand artwork. */
export function ChipTile({label, color, width = 230, ...props}: ChipTileProps) {
  const height = 130;
  const pins = Math.floor((width - 40) / 34);

  return (
    <Node {...props}>
      {Array.from({length: pins}, (_, i) => (
        <Rect
          x={(i - (pins - 1) / 2) * 34}
          width={12}
          height={height + 34}
          radius={6}
          fill={color}
          opacity={0.55}
        />
      ))}
      <Rect
        width={width}
        height={height}
        radius={26}
        fill={colors.ink}
        stroke={color}
        lineWidth={8}
        shadowColor={color}
        shadowBlur={34}
      />
      <Txt {...text} fontSize={label.length > 6 ? 36 : 56} fill={color} text={label} />
    </Node>
  );
}
