import {Rect, Txt} from '@motion-canvas/2d';
import {ThreadGenerator, createRef, waitFor} from '@motion-canvas/core';

import {colors, text} from '../theme';

/**
 * Lower-third narration line. Usage:
 *   const caption = createCaption();
 *   view.add(caption.node);
 *   yield* caption.say('Hello!', 2);
 */
export function createCaption() {
  const box = createRef<Rect>();
  const label = createRef<Txt>();

  const node = (
    <Rect
      ref={box}
      y={410}
      layout
      padding={[22, 48]}
      radius={48}
      fill={`${colors.ink}dd`}
      opacity={0}
    >
      <Txt ref={label} {...text} fontWeight={700} fontSize={52} />
    </Rect>
  );

  /** Shows a line, holds it for `hold` seconds, then fades it out. */
  function* say(line: string, hold = 2.5): ThreadGenerator {
    label().text(line);
    yield* box().opacity(1, 0.3);
    yield* waitFor(hold);
    yield* box().opacity(0, 0.3);
  }

  return {node, say};
}
