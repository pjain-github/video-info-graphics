import {Circle, Node, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  Direction,
  all,
  createRef,
  easeOutCubic,
  linear,
  loop,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';

import {float, popIn} from '../../lib/animations';
import {Backdrop} from '../../lib/components/Backdrop';
import {Buddy} from '../../lib/components/Buddy';
import {createCaption} from '../../lib/components/Caption';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

export default makeScene2D(function* (view) {
  yield loadFonts();

  const molecules = Array.from({length: 5}, () => createRef<Circle>());
  const positions: [number, number][] = [
    [-420, -200],
    [-150, 20],
    [120, -250],
    [380, -20],
    [620, -230],
  ];
  const photons = createRef<Node>();
  const redDot = createRef<Circle>();
  const buddy = createRef<Buddy>();
  const answer = createRef<Txt>();
  const caption = createCaption();

  view.add(
    <>
      <Backdrop top="#1c4fa8" bottom={colors.blue} stars={0} />
      {positions.map((position, i) => (
        <Circle
          ref={molecules[i]}
          position={position}
          size={90}
          fill={colors.white}
          opacity={0.55}
          scale={0}
        />
      ))}
      <Node ref={photons} />
      <Circle ref={redDot} x={-1000} y={-110} size={44} fill={colors.red} />
      <Buddy ref={buddy} y={200} scale={0} color={colors.yellow} />
      <Txt ref={answer} {...text} y={-420} fontSize={100} text="Blue bounces everywhere!" scale={0} />
      {caption.node}
    </>,
  );

  /** Sends one burst of blue light out from a molecule. */
  function* scatterFrom([x, y]: [number, number]) {
    const dots = Array.from({length: 8}, (_, i) => {
      const dot = createRef<Circle>();
      photons().add(<Circle ref={dot} x={x} y={y} size={26} fill={colors.lightBlue} />);
      return {dot, angle: (i / 8) * Math.PI * 2};
    });

    yield* all(
      ...dots.map(({dot, angle}) =>
        all(
          dot().position([x + Math.cos(angle) * 240, y + Math.sin(angle) * 240], 1, easeOutCubic),
          dot().opacity(0, 1, linear),
        ),
      ),
    );
    dots.forEach(({dot}) => dot().remove());
  }

  yield* slideTransition(Direction.Right, 0.6);
  yield* sequence(0.1, ...molecules.map(molecule => popIn(molecule())));
  yield* caption.say('The air is full of tiny gas molecules.', 2);

  // Red light mostly travels straight through; blue gets knocked around.
  yield* all(redDot().x(1000, 2.2, linear), caption.say('Red light mostly passes straight through.', 2));

  yield loop(3, () => sequence(0.18, ...positions.map(scatterFrom)));
  yield* caption.say('Blue light has short waves, so it scatters far more.', 3);

  yield* popIn(buddy());
  yield buddy().idle();
  yield float(buddy());
  yield* buddy().look(0, -1);
  yield* popIn(answer());
  yield* caption.say('So blue reaches your eyes from every direction.', 3);
  yield* waitFor(1);
});
