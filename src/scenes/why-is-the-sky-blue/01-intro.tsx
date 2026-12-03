import {Node, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  Direction,
  all,
  createRef,
  easeOutCubic,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';

import {float, popIn, popOut} from '../../lib/animations';
import {Backdrop} from '../../lib/components/Backdrop';
import {Buddy} from '../../lib/components/Buddy';
import {createCaption} from '../../lib/components/Caption';
import {Planet} from '../../lib/components/Planet';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

export default makeScene2D(function* (view) {
  yield loadFonts();

  const title = createRef<Txt>();
  const planet = createRef<Node>();
  const buddy = createRef<Buddy>();
  const caption = createCaption();

  view.add(
    <>
      <Backdrop />
      <Planet ref={planet} y={820} radius={460} />
      <Buddy ref={buddy} x={-520} y={80} scale={0} />
      <Txt
        ref={title}
        {...text}
        y={-240}
        fontSize={120}
        text="Why is the sky blue?"
        scale={0}
      />
      {caption.node}
    </>,
  );

  yield* slideTransition(Direction.Bottom, 0.6);
  yield* planet().y(640, 1.2, easeOutCubic);
  yield* popIn(title());
  yield* popIn(buddy());
  yield buddy().idle();
  yield float(buddy());

  yield* buddy().look(0.8, -0.8);
  yield* caption.say('You see it every day. But why that color?', 2.5);

  yield* all(popOut(title()), popOut(buddy()));
  yield* waitFor(0.2);
});
