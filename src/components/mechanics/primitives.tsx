import {Circle, Line, Node, NodeProps, Path, Rect, RectProps, Spline, Txt, TxtProps} from '@motion-canvas/2d';
import {SignalValue, SimpleSignal, Vector2} from '@motion-canvas/core';

import {mech, mechText} from '../../theme/mechanicsTheme';

export function Label(props: TxtProps) {
  return <Txt {...mechText} fontSize={28} {...props} />;
}

export function Card({children, ...props}: RectProps) {
  return (
    <Rect fill={mech.surface} stroke={mech.border} lineWidth={mech.stroke} radius={mech.radius} {...props}>
      {children}
    </Rect>
  );
}

/** A small tag. The width follows the text. */
export function Pill({label, color, fontSize = 24, ...props}: NodeProps & {label: SignalValue<string>; color: string; fontSize?: number}) {
  return (
    <Node {...props}>
      <Rect layout padding={[8, 20]} radius={999} fill={mech.background} stroke={color} lineWidth={2}>
        <Label text={label} fill={color} fontSize={fontSize} />
      </Rect>
    </Node>
  );
}

/**
 * A live number with digits of equal width. Canvas text has no `tnum` switch,
 * so each character gets its own fixed cell and the number never jitters.
 */
export function TabularNumber({value, fontSize = 64, color = mech.text, ...props}: NodeProps & {value: () => string; fontSize?: number; color?: SignalValue<string>}) {
  const CELLS = 10;
  const advance = (char: string) => fontSize * (/[0-9+≈−-]/.test(char) ? 0.62 : /[,.:]/.test(char) ? 0.3 : 0.68);
  const offset = (index: number) => {
    const chars = [...value()];
    const total = chars.reduce((sum, c) => sum + advance(c), 0);
    const before = chars.slice(0, index).reduce((sum, c) => sum + advance(c), 0);
    return -total / 2 + before + advance(chars[index] ?? ' ') / 2;
  };

  return (
    <Node {...props}>
      {Array.from({length: CELLS}, (_, i) => (
        <Txt {...mechText} fontSize={fontSize} fill={color} x={() => offset(i)} text={() => [...value()][i] ?? ''} />
      ))}
    </Node>
  );
}

/** A glowing dot that travels along a spline. 0 and 1 are the two ends. */
export function Packet({path, progress, color, size = 22, ...props}: NodeProps & {path: () => Spline; progress: SimpleSignal<number>; color: string; size?: number}) {
  return (
    <Circle
      {...props}
      size={size}
      fill={color}
      shadowColor={color}
      shadowBlur={22}
      position={() => path().getPointAtPercentage(progress()).position}
      opacity={() => (progress() > 0.001 && progress() < 0.999 ? 1 : 0)}
    />
  );
}

export function AgentDot({color = mech.cyan, pulse, size = 26, ...props}: NodeProps & {color?: string; pulse?: () => number; size?: number}) {
  const beat = () => (pulse ? pulse() : 0.5);
  return (
    <Node {...props}>
      <Circle size={() => size * (1.7 + beat() * 0.6)} fill={color} opacity={() => 0.12 + beat() * 0.1} />
      <Circle size={size} fill={color} shadowColor={color} shadowBlur={18} />
    </Node>
  );
}

export function LockIcon({color, ...props}: NodeProps & {color: string}) {
  return (
    <Node {...props}>
      <Path data="M -13 -4 L -13 -16 C -13 -36 13 -36 13 -16 L 13 -4" stroke={color} lineWidth={7} lineCap="round" />
      <Rect y={10} width={46} height={34} radius={8} fill={color} />
      <Circle y={8} size={10} fill={mech.background} />
    </Node>
  );
}

export function FolderIcon({color = mech.amber, ...props}: NodeProps & {color?: string}) {
  return (
    <Node {...props}>
      <Rect x={-22} y={-26} width={46} height={22} radius={7} fill={color} />
      <Rect y={4} width={100} height={64} radius={12} fill={color} shadowColor={color} shadowBlur={30} />
      <Line points={[[-30, 4], [30, 4]]} stroke={mech.background} lineWidth={6} lineCap="round" opacity={0.5} />
    </Node>
  );
}

export function MailIcon(props: NodeProps) {
  return (
    <Node {...props}>
      <Rect width={42} height={30} radius={6} fill={mech.amber} />
      <Line points={[[-17, -10], [0, 4], [17, -10]]} stroke={mech.background} lineWidth={4} lineJoin="round" />
    </Node>
  );
}

/** Eases a zoom evenly by ratio, so long zooms don't rush at one end. */
export const zoomLerp = (from: number, to: number, t: number) => from * Math.pow(to / from, t);

export const formatCount = (n: number) => Math.round(n).toLocaleString('en-US');

export const quadratic = (a: Vector2, control: Vector2, b: Vector2, t: number) =>
  a.scale((1 - t) * (1 - t)).add(control.scale(2 * (1 - t) * t)).add(b.scale(t * t));
