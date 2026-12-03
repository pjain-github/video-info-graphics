import {Circle, Line, Node, NodeProps, Path, Rect, Txt} from '@motion-canvas/2d';

import {colors, text} from '../../lib/theme';
import {SourceKey} from './copy';

export const SOURCE_COLORS: Record<SourceKey, string> = {
  ads: colors.red,
  sponsor: colors.purple,
  members: '#ff7eb6',
  shop: '#1fb5a8',
};

export const GOLD = '#ffc531';

export function Coin(props: NodeProps) {
  return (
    <Node {...props}>
      <Circle size={66} fill={'#e39a12'} />
      <Circle y={-4} size={60} fill={GOLD} />
      <Txt {...text} y={-3} fontSize={38} fill={'#8a5600'} text={'$'} />
    </Node>
  );
}

/** One flat picture per money source, in the same style as the speech bubbles. */
export function SourceIcon({kind, ...props}: NodeProps & {kind: SourceKey}) {
  const color = SOURCE_COLORS[kind];
  return (
    <Node {...props}>
      <Circle size={112} fill={colors.white} />
      {kind === 'ads' && (
        <Node>
          <Rect width={76} height={54} radius={14} fill={color} />
          <Line points={[[-10, -15], [18, 0], [-10, 15]]} closed fill={colors.white} />
        </Node>
      )}
      {kind === 'sponsor' && (
        <Node>
          <Rect y={12} width={66} height={44} radius={8} fill={color} />
          <Rect y={-12} width={78} height={20} radius={7} fill={color} />
          <Rect y={6} width={12} height={58} fill={colors.yellow} />
          {[-1, 1].map(side => (
            <Circle x={side * 14} y={-32} size={[28, 20]} rotation={side * 25} stroke={colors.yellow} lineWidth={8} />
          ))}
        </Node>
      )}
      {kind === 'members' && <Path data="M 0 34 C -66 -6 -38 -56 0 -20 C 38 -56 66 -6 0 34 Z" fill={color} />}
      {kind === 'shop' && (
        <Path data="M -22 -32 L -44 -18 L -32 4 L -22 -2 L -22 36 L 22 36 L 22 -2 L 32 4 L 44 -18 L 22 -32 Q 0 -14 -22 -32 Z" fill={color} />
      )}
    </Node>
  );
}
