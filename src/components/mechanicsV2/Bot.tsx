import {Circle, Gradient, Node, NodeProps, Rect} from '@motion-canvas/2d';

import {mech} from '../../theme/mechanicsTheme';

export type BotTone = 'calm' | 'busy' | 'breach' | 'shared';

const TONES: Record<BotTone, [string, string]> = {
  calm: ['#22d3ee', '#1e3a8a'],
  busy: ['#a78bfa', '#3b1a78'],
  breach: ['#fb7185', '#6b1030'],
  shared: ['#fbbf24', '#7c3a06'],
};

export interface BotProps extends NodeProps {
  tone?: () => BotTone;
  /** Seconds, used for floating and blinking. */
  clock?: () => number;
  /** Gives each agent its own rhythm. */
  phase?: number;
}

/**
 * This channel's agent: a rounded screen-head with a visor strip.
 * Calm agents show a level strip; a breaching agent's strip tilts and narrows.
 */
export function Bot({tone = () => 'calm', clock, phase = 0, ...props}: BotProps) {
  const time = () => (clock ? clock() : 0) + phase;
  const blink = () => (time() % 3.7 < 0.12 ? 0.2 : 1);
  const angry = () => tone() === 'breach';
  const shell = () => new Gradient({
    from: [-40, -50],
    to: [40, 50],
    stops: [
      {offset: 0, color: TONES[tone()][0]},
      {offset: 1, color: TONES[tone()][1]},
    ],
  });

  return (
    <Node {...props}>
      <Node y={() => Math.sin(time() * 2.1) * 5}>
        <Rect y={-58} width={7} height={22} radius={4} fill={() => TONES[tone()][0]} />
        <Circle y={-72} size={15} fill={() => TONES[tone()][0]} />
        <Rect x={-50} y={4} width={14} height={34} radius={7} fill={() => TONES[tone()][1]} />
        <Rect x={50} y={4} width={14} height={34} radius={7} fill={() => TONES[tone()][1]} />
        <Rect width={96} height={92} radius={34} fill={shell} />
        <Rect y={-2} width={74} height={40} radius={20} fill={mech.background} />
        <Rect x={-14} y={-2} width={19} height={() => (angry() ? 8 : 15) * blink()} radius={8} rotation={() => (angry() ? 18 : 0)} fill={mech.text} />
        <Rect x={14} y={-2} width={19} height={() => (angry() ? 8 : 15) * blink()} radius={8} rotation={() => (angry() ? -18 : 0)} fill={mech.text} />
        <Rect y={31} width={24} height={6} radius={3} fill={mech.text} opacity={0.35} />
      </Node>
    </Node>
  );
}
