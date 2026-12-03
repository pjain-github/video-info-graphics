import {Circle, Line, Node, NodeProps, Path, Rect, Txt} from '@motion-canvas/2d';
import {ThreadGenerator, all, createRef, easeInBack, easeOutBack, waitFor} from '@motion-canvas/core';

import {colors, text} from '../theme';

export type Icon = 'idea' | 'question' | 'chart' | 'no' | 'check' | 'heart';

const INK = '#241a3d';

function IconArt({icon}: {icon: Icon}) {
  if (icon === 'idea') {
    return (
      <Node>
        <Circle y={-10} size={64} fill={colors.yellow} />
        <Rect y={28} width={30} height={26} radius={7} fill={INK} />
        {[-60, 0, 60].map(angle => (
          <Node y={-10} rotation={angle}>
            <Line points={[[0, -44], [0, -56]]} stroke={colors.orange} lineWidth={9} lineCap="round" />
          </Node>
        ))}
      </Node>
    );
  }
  if (icon === 'question') {
    return <Txt {...text} fontSize={100} fill={colors.purple} text="?" />;
  }
  if (icon === 'chart') {
    return (
      <Node>
        {[34, 56, 84].map((h, i) => (
          <Rect x={-34 + i * 34} y={42 - h / 2} width={24} height={h} radius={6} fill={[colors.blue, colors.purple, colors.teal][i]} />
        ))}
      </Node>
    );
  }
  if (icon === 'no') {
    return (
      <Node>
        {[-1, 1].map(side => (
          <Line points={[[-28, -28 * side], [28, 28 * side]]} stroke={colors.red} lineWidth={18} lineCap="round" />
        ))}
      </Node>
    );
  }
  if (icon === 'check') {
    return <Line points={[[-36, 2], [-10, 28], [38, -28]]} stroke="#35b56a" lineWidth={18} lineCap="round" lineJoin="round" />;
  }
  return <Path data="M 0 34 C -66 -6 -38 -56 0 -20 C 38 -56 66 -6 0 34 Z" fill={colors.red} />;
}

/**
 * A speech bubble with a picture instead of words, so it can be reused with any
 * narration or language. Place it above a head and call `showBubble`.
 */
export function Bubble({icon, ...props}: NodeProps & {icon: Icon}) {
  return (
    <Node {...props}>
      <Path data="M -26 56 L 0 106 L 26 56 Z" fill={colors.white} />
      <Rect width={190} height={140} radius={58} fill={colors.white} />
      <IconArt icon={icon} />
    </Node>
  );
}

export function* showBubble(bubble: Node, seconds: number): ThreadGenerator {
  yield* bubble.scale(1, 0.3, easeOutBack);
  yield* waitFor(Math.max(0, seconds - 0.55));
  yield* bubble.scale(0, 0.25, easeInBack);
}

/** A name pill plus a changing mood pill, used by the showcase scenes. */
export function createTags(name: string) {
  const mood = createRef<Rect>();
  const moodText = createRef<Txt>();

  const node = (
    <Node>
      <Rect layout y={478} padding={[12, 40]} radius={40} fill={`${INK}e6`}>
        <Txt {...text} fontSize={42} text={name} />
      </Rect>
      <Rect ref={mood} layout y={-480} padding={[12, 44]} radius={44} fill={colors.white} scale={0}>
        <Txt ref={moodText} {...text} fill={INK} fontSize={46} />
      </Rect>
    </Node>
  );

  function* show(label: string): ThreadGenerator {
    moodText().text(label);
    mood().scale(0.6);
    yield* all(mood().scale(1, 0.3, easeOutBack));
  }

  return {node, show};
}
