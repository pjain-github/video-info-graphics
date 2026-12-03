import {Circle, Gradient, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  chain,
  createRef,
  createSignal,
  delay,
  easeInCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  linear,
  waitFor,
} from '@motion-canvas/core';

import {Backdrop} from '../../lib/components/Backdrop';
import {Buddy} from '../../lib/components/Buddy';
import {createCaption} from '../../lib/components/Caption';
import {Countryside, Foreground, Layer} from '../../lib/components/Landscape';
import {Molecule} from '../../lib/components/Molecule';
import {Planet} from '../../lib/components/Planet';
import {Sun} from '../../lib/components/Sun';
import {Wave} from '../../lib/components/Wave';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

/**
 * One continuous 10 second shot. Times below are in seconds and match the
 * narration in scripts/scratch-voice.sh:
 *   0.0  space: Earth and its thin layer of air
 *   2.4  dive down to the countryside
 *   3.6  the mascot looks up at the blue sky
 *   6.0  rise into the air until the molecules are visible
 *   7.2  red light passes through, blue light scatters
 */
const DURATION = 10;

const molecules: {x: number; y: number; size: number; spin: number}[] = [
  {x: -90, y: -40, size: 1.35, spin: 14},
  {x: 470, y: -250, size: 1, spin: -20},
  {x: 520, y: 215, size: 1.1, spin: 17},
  {x: -540, y: 200, size: 0.9, spin: -12},
];

const farMolecules: [number, number, number][] = [
  [-780, -140, 0.45],
  [-300, -380, 0.35],
  [150, 260, 0.4],
  [780, -20, 0.5],
  [210, -390, 0.3],
];

export default makeScene2D(function* (view) {
  yield loadFonts();

  // Ambient motion (clouds, drifting molecules) is driven by one clock.
  const time = createSignal(0);

  // Space.
  const planetZoom = createSignal(0.92);
  const planetFocus = createSignal(0); // 0 = framed in the middle, 1 = diving in
  const focus: [number, number] = [-70, -190];
  const planetHome: [number, number] = [0, 70];

  // Countryside.
  const iris = createRef<Circle>();
  const land = createRef<Node>();
  const camera = {zoom: createSignal(1.35), tilt: createSignal(0)};
  const buddy = createRef<Buddy>();

  // Inside the air.
  const air = createRef<Node>();
  const airTint = createRef<Rect>();
  const dive = createSignal(0.12);
  const red = createSignal(0);
  const incoming = molecules.map(() => createSignal(0));
  const bursts = molecules.map(() => createSignal(0));
  const redLabel = createRef<Txt>();
  const blueLabel = createRef<Txt>();
  const guide = createRef<Buddy>();

  const caption = createCaption();

  view.add(
    <>
      <Backdrop stars={150} />
      <Sun x={-790} y={-330} radius={90} />

      <Node
        scale={planetZoom}
        position={() => {
          // Slides the focus point to the screen center while zooming into it.
          const k = planetFocus();
          const z = planetZoom();
          return [
            (planetHome[0] + focus[0] * z) * (1 - k) - focus[0] * z,
            (planetHome[1] + focus[1] * z) * (1 - k) - focus[1] * z,
          ];
        }}
      >
        <Circle size={800} stroke="#8fd8ff" lineWidth={46} opacity={0.18} />
        <Circle size={740} stroke="#a6e3ff" lineWidth={20} opacity={0.45} />
        <Planet radius={350} />
      </Node>

      {/* The countryside opens up through a growing circle. */}
      <Circle ref={iris} size={0} clip>
        <Node ref={land}>
          <Rect
            width={2300}
            height={2300}
            fill={
              new Gradient({
                from: [0, -540],
                to: [0, 380],
                stops: [
                  {offset: 0, color: '#2368cf'},
                  {offset: 1, color: '#c4ecff'},
                ],
              })
            }
          />
          <Layer camera={camera} level="clouds">
            <Sun x={640} y={-310} radius={80} />
          </Layer>
          <Countryside camera={camera} time={time} />
          <Layer camera={camera} level="ground">
            <Circle x={-230} y={322} size={[210, 38]} fill="#2a8a4c" opacity={0.4} />
            <Buddy ref={buddy} x={-230} y={215} expressive />
          </Layer>
          <Foreground camera={camera} />
        </Node>
      </Circle>
      <Circle size={() => iris().size()} stroke="#a6e3ff" lineWidth={28} opacity={() => (iris().width() > 1 && iris().width() < 2250 ? 0.8 : 0)} />

      <Node ref={air} opacity={0}>
        <Rect
          ref={airTint}
          width={1920}
          height={1080}
          fill={
            new Gradient({
              from: [0, -540],
              to: [0, 540],
              stops: [
                {offset: 0, color: '#122c73'},
                {offset: 1, color: '#2866c4'},
              ],
            })
          }
        />
        <Node scale={() => 0.5 + dive() * 0.5}>
          {farMolecules.map(([x, y, size], i) => (
            <Molecule
              x={x}
              y={() => y + Math.sin(time() * 1.6 + i) * 14}
              scale={size}
              rotation={() => i * 55 + time() * 9}
              opacity={0.3}
            />
          ))}
        </Node>

        <Node scale={dive}>
          {/* Red: long waves that sail straight past. */}
          <Wave
            from={[-1060, -330]}
            to={[1060, 90]}
            progress={red}
            wavelength={230}
            amplitude={34}
            length={640}
            stroke={colors.red}
            lineWidth={18}
            shadowColor={colors.red}
            shadowBlur={24}
          />
          {/* Blue: short waves that hit a molecule... */}
          {molecules.map((m, i) => (
            <Wave
              from={[-1060, m.y - 330]}
              to={[m.x, m.y]}
              progress={incoming[i]}
              wavelength={62}
              amplitude={17}
              length={330}
              stroke="#8ff0ff"
              lineWidth={12}
              shadowColor="#8ff0ff"
              shadowBlur={22}
            />
          ))}
          {/* ...and fly off in every direction. */}
          {molecules.flatMap((m, i) =>
            Array.from({length: 7}, (_, j) => {
              const angle = (j / 7) * Math.PI * 2 + i * 0.4;
              const point = (radius: number): [number, number] => [
                m.x + Math.cos(angle) * radius,
                m.y + Math.sin(angle) * radius,
              ];
              return (
                <Wave
                  from={point(70)}
                  to={point(330)}
                  progress={bursts[i]}
                  wavelength={50}
                  amplitude={10}
                  length={150}
                  stroke="#8ff0ff"
                  lineWidth={9}
                  shadowColor="#8ff0ff"
                  shadowBlur={18}
                />
              );
            }),
          )}
          {molecules.map((m, i) => (
            <Molecule
              x={m.x}
              y={() => m.y + Math.sin(time() * 2 + i * 2) * 10}
              rotation={() => i * 40 + time() * m.spin}
              // A quick swell when blue light hits.
              scale={() => m.size * (1 + Math.sin(Math.min(bursts[i]() * 3, 1) * Math.PI) * 0.18)}
            />
          ))}
        </Node>

        <Txt ref={redLabel} {...text} x={770} y={-85} fontSize={46} fill="#ff9aac" text="red: long waves" opacity={0} />
        <Txt ref={blueLabel} {...text} x={-520} y={-420} fontSize={46} fill="#8ff0ff" text="blue: short waves" opacity={0} />
        <Buddy ref={guide} x={-790} y={760} scale={0.85} expressive color={colors.yellow} />
      </Node>

      {caption.node}
    </>,
  );

  /** Waits until an absolute time, then runs an action. */
  const at = delay;

  yield buddy().idle(1.7);

  yield* all(
    time(DURATION, DURATION, linear),

    // Narration captions.
    at(0.3, caption.say('From space, Earth is wrapped in a thin layer of air.', 2.4)),
    at(3.65, caption.say('Down here, that air paints the whole sky blue.', 2.15)),
    at(6.8, caption.say('Its tiny molecules scatter blue light the most.', 2.6)),

    // Slow push in, then dive toward the surface.
    chain(
      planetZoom(1.08, 2.2, easeInOutCubic),
      planetZoom(6.5, 1.4, easeInCubic),
    ),
    at(1.9, planetFocus(1, 1.3, easeInOutCubic)),
    at(2.75, iris().size(2300, 0.95, easeInOutCubic)),
    at(2.75, camera.zoom(1, 1.7, easeOutCubic)),

    // The mascot notices the sky.
    at(3.9, buddy().look(0.7, -1)),
    at(4.35, all(buddy().surprise(), buddy().hop(85))),
    at(5.45, buddy().smile()),

    // Tilt up and push into the sky until the air itself fills the frame.
    at(5.8, camera.tilt(1900, 1.3, easeInOutCubic)),
    at(6.0, camera.zoom(2.3, 1.3, easeInCubic)),
    at(6.55, air().opacity(1, 0.7, easeInOutCubic)),
    at(6.4, dive(1, 1.3, easeOutCubic)),

    // Red passes straight through.
    at(7.25, red(1, 1.8, linear)),
    at(7.6, redLabel().opacity(1, 0.3)),

    // Blue arrives, hits each molecule and scatters.
    ...molecules.map((_, i) =>
      at(7.4 + i * 0.18, chain(
        incoming[i](1, 0.6, linear),
        // Three quick bursts; the last one ends just before the 10 s mark.
        bursts[i](1, 0.48, linear),
        bursts[i](0, 0),
        bursts[i](1, 0.48, linear),
        bursts[i](0, 0),
        bursts[i](1, 0.48, linear),
      )),
    ),
    at(8.0, blueLabel().opacity(1, 0.3)),

    // Payoff: the mascot pops back up, delighted.
    at(8.7, all(guide().y(300, 0.55, easeOutBack), guide().look(0.9, -0.5))),
    at(9.35, guide().blink()),
    waitFor(DURATION),
  );
});
