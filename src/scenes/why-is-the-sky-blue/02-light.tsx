import {Line, Node, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  Direction,
  all,
  createRef,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';

import {popIn} from '../../lib/animations';
import {Backdrop} from '../../lib/components/Backdrop';
import {createCaption} from '../../lib/components/Caption';
import {Sun} from '../../lib/components/Sun';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

const rainbow = [
  colors.red,
  colors.orange,
  colors.yellow,
  colors.green,
  colors.blue,
  colors.purple,
];

export default makeScene2D(function* (view) {
  yield loadFonts();

  const sun = createRef<Node>();
  const beam = createRef<Line>();
  const label = createRef<Txt>();
  const rays = rainbow.map(() => createRef<Line>());
  const caption = createCaption();

  view.add(
    <>
      <Backdrop />
      <Line
        ref={beam}
        points={[[-640, -40], [-40, -40]]}
        stroke={colors.white}
        lineWidth={44}
        end={0}
      />
      {rainbow.map((color, i) => (
        <Line
          ref={rays[i]}
          points={[[-40, -40], [800, -310 + i * 108]]}
          stroke={color}
          lineWidth={26}
          lineCap="round"
          end={0}
        />
      ))}
      <Sun ref={sun} x={-700} y={-40} scale={0} />
      <Txt ref={label} {...text} x={-40} y={-380} fontSize={72} opacity={0} text="Sunlight = many colors" />
      {caption.node}
    </>,
  );

  yield* slideTransition(Direction.Right, 0.6);
  yield* popIn(sun());
  yield* beam().end(1, 0.8);
  yield* caption.say('Sunlight looks white...', 1.5);

  yield* all(
    sequence(0.12, ...rays.map(ray => ray().end(1, 0.7))),
    label().opacity(1, 0.8),
  );
  yield* caption.say('...but it is a mix of many colors.', 2.5);
  yield* waitFor(0.3);
});
