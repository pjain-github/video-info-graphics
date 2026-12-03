import {Circle, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  chain,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  linear,
  sequence,
  waitFor,
} from '@motion-canvas/core';

import {popIn} from '../../lib/animations';
import {Backdrop} from '../../lib/components/Backdrop';
import {createCaption} from '../../lib/components/Caption';
import {ChipTile} from '../../lib/components/ChipTile';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

/**
 * 19.5 second test shot: two memory pools become one. Times are in seconds and
 * match the narration in scripts/scratch-voice-unified-memory.sh:
 *    0.0  two islands, each with its own memory, joined by a bridge
 *    6.2  a model too big for graphics memory is split
 *    9.3  each new word makes the work cross the bridge
 *   12.5  the islands become one chip package with one memory pool
 *   15.0  CPU, GPU and Neural Engine reach the same data
 *
 * The diagram is deliberately simplified. See docs/APPLE_FACT_CHECK.md.
 */
const DURATION = 19.5;

const BLOCKS = 24;
const IN_GRAPHICS = 16; // how many pieces fit in graphics memory
const BLOCK = 54;

type Point = [number, number];

const grid = (i: number, columns: number, x: number, y: number, step = 66): Point => {
  const rows = Math.ceil((i + 1) / columns);
  return [x + ((i % columns) - (columns - 1) / 2) * step, y + (rows - 1) * step];
};

/** Where each piece of the model sits: floating, split, then shared. */
const floating = (i: number): Point => grid(i, 6, 0, -270, 62);
const split = (i: number): Point =>
  i < IN_GRAPHICS
    ? grid(i, 8, 530, 80)
    : grid(i - IN_GRAPHICS, 8, -530, 80);
const shared = (i: number): Point => grid(i, 12, 0, 130, 74);

const SYSTEM = colors.teal;
const GRAPHICS = colors.purple;

export default makeScene2D(function* (view) {
  yield loadFonts();

  const islands = [createRef<Node>(), createRef<Node>()];
  const bridge = createRef<Node>();
  const bridgeLine = createRef<Rect>();
  const heading = createRef<Txt>();
  const modelLabel = createRef<Txt>();
  const full = createRef<Node>();
  const packageBox = createRef<Rect>();
  const pool = createRef<Node>();
  const chips = [createRef<Node>(), createRef<Node>(), createRef<Node>()];
  const note = createRef<Txt>();
  const packet = createRef<Circle>();
  const words = Array.from({length: 3}, () => createRef<Rect>());
  const blocks = Array.from({length: BLOCKS}, () => createRef<Rect>());
  const beams = [0, 1, 2].map(() => createRef<Line>());
  const flow = createSignal(0);
  const target = createRef<Rect>();
  const caption = createCaption();

  /** One side of the old design: a processor plus its own memory. */
  const island = (index: number, x: number, chip: string, memory: string, color: string) => (
    <Node ref={islands[index]} x={x} scale={0}>
      <Rect width={650} height={600} y={10} radius={56} fill={`${color}14`} stroke={`${color}66`} lineWidth={5} />
      <ChipTile y={-160} label={chip} color={color} />
      <Line points={[[0, -75], [0, 25]]} stroke={color} lineWidth={10} lineCap="round" />
      <Rect y={115} width={580} height={180} radius={28} fill="#0b0d26" stroke={color} lineWidth={5} />
      {Array.from({length: 16}, (_, i) => {
        const [sx, sy] = grid(i, 8, 0, 80);
        return <Rect x={sx} y={sy} size={BLOCK} radius={12} stroke={`${color}55`} lineWidth={3} />;
      })}
      <Txt {...text} y={248} fontSize={40} fill={color} text={memory} />
    </Node>
  );

  view.add(
    <>
      <Backdrop top="#0b0d26" bottom="#1b1850" stars={0} />
      {Array.from({length: 21}, (_, i) => (
        <Line points={[[-1000 + i * 100, -540], [-1000 + i * 100, 540]]} stroke="#ffffff" opacity={0.035} lineWidth={2} />
      ))}
      {Array.from({length: 11}, (_, i) => (
        <Line points={[[-960, -500 + i * 100], [960, -500 + i * 100]]} stroke="#ffffff" opacity={0.035} lineWidth={2} />
      ))}

      <Txt ref={heading} {...text} y={-440} fontSize={72} text="Two separate memory pools" opacity={0} />

      <Node ref={bridge} y={113} opacity={0}>
        <Rect ref={bridgeLine} width={0} height={40} radius={20} fill="#3b3677" stroke={colors.orange} lineWidth={4} />
        <Txt {...text} y={62} fontSize={32} fill={colors.orange} text="PCIe bridge" />
      </Node>

      {island(0, -530, 'CPU', 'System memory', SYSTEM)}
      {island(1, 530, 'GPU', 'Graphics memory', GRAPHICS)}

      <Node ref={full} position={[530, 330]} scale={0}>
        <Rect width={170} height={56} radius={28} fill={colors.red} />
        <Txt {...text} fontSize={34} text="FULL" />
      </Node>

      {/* The new design. */}
      <Rect
        ref={packageBox}
        width={1380}
        height={650}
        y={10}
        radius={64}
        fill="#ffffff0d"
        stroke={colors.lightBlue}
        lineWidth={6}
        shadowColor={colors.blue}
        shadowBlur={50}
        opacity={0}
        scale={0.85}
      />
      <Node ref={pool} opacity={0}>
        <Rect y={163} width={980} height={190} radius={34} fill="#0b0d26" stroke={colors.yellow} lineWidth={6} shadowColor={colors.yellow} shadowBlur={30} />
        <Txt {...text} y={290} fontSize={44} fill={colors.yellow} text="Unified memory: one shared pool" />
      </Node>
      <ChipTile ref={chips[0]} position={[-420, -180]} label="CPU" color={SYSTEM} width={260} scale={0} />
      <ChipTile ref={chips[1]} position={[0, -180]} label="GPU" color={GRAPHICS} width={260} scale={0} />
      <ChipTile ref={chips[2]} position={[420, -180]} label="Neural Engine" color={colors.pink} width={310} scale={0} />

      <Txt ref={modelLabel} {...text} y={-335} fontSize={42} text="AI model" opacity={0} />
      {blocks.map((block, i) => (
        <Rect
          ref={block}
          position={floating(i)}
          size={BLOCK}
          radius={12}
          fill={colors.yellow}
          scale={0}
        />
      ))}

      {/* Beams from all three chips meet at one piece of data. */}
      {[-420, 0, 420].map((x, i) => {
        const [tx, ty] = shared(5);
        const color = [SYSTEM, GRAPHICS, colors.pink][i];
        return (
          <Line
            ref={beams[i]}
            points={[[x, -96], [x, -20], [tx, 30], [tx, ty - 34]]}
            radius={30}
            stroke={color}
            lineWidth={10}
            lineDash={[26, 18]}
            lineDashOffset={() => -flow() * 440}
            lineCap="round"
            shadowColor={color}
            shadowBlur={20}
            end={0}
          />
        );
      })}
      <Rect ref={target} position={shared(5)} size={BLOCK + 18} radius={18} stroke={colors.white} lineWidth={8} shadowColor={colors.white} shadowBlur={30} opacity={0} />

      <Circle ref={packet} position={[-200, 113]} size={46} fill={colors.orange} shadowColor={colors.orange} shadowBlur={40} opacity={0} />

      {['The', 'sky', 'is'].map((word, i) => (
        <Rect ref={words[i]} position={[(i - 1) * 130, -90]} width={114} height={66} radius={20} fill={colors.white} scale={0}>
          <Txt {...text} fill={colors.ink} fontSize={36} text={word} />
        </Rect>
      ))}

      <Txt ref={note} {...text} fontWeight={700} y={-345} fontSize={32} opacity={0} fill={colors.lightBlue} text="Simplified diagram. Some other chips share memory too." />

      {caption.node}
    </>,
  );

  /** One word of output: the work crosses to the other side and back. */
  function* generateWord(index: number) {
    yield* packet().opacity(1, 0.08);
    yield* packet().x(200, 0.32, easeInOutCubic);
    yield* packet().x(-200, 0.32, easeInOutCubic);
    yield* all(packet().opacity(0, 0.08), words[index]().scale(1, 0.18, easeOutBack));
  }

  yield* all(
    flow(DURATION, DURATION, linear),

    // Captions follow the narration.
    delay(0.35, caption.say('In many laptops with a separate graphics card,', 1.9)),
    delay(2.9, caption.say('each chip has its own memory.', 2.2)),
    delay(6.2, caption.say('If an AI model is too big for graphics memory, it splits,', 2.5)),
    delay(9.35, caption.say('and every new word has to cross between them.', 2.3)),
    delay(12.55, caption.say('Apple Silicon takes a different path.', 1.75)),
    delay(15.0, caption.say('CPU, GPU and Neural Engine share one pool of memory.', 3.7)),

    // Act 1: two islands and a bridge.
    delay(0.2, heading().opacity(1, 0.5)),
    delay(0.6, popIn(islands[0]())),
    delay(1.1, popIn(islands[1]())),
    delay(2.2, all(bridge().opacity(1, 0.2), bridgeLine().width(430, 0.7, easeOutCubic))),

    // Act 2: the model arrives and has to be split.
    delay(6.1, all(
      modelLabel().opacity(1, 0.3),
      sequence(0.02, ...blocks.map(block => popIn(block(), 0.35))),
    )),
    delay(7.4, modelLabel().opacity(0, 0.3)),
    delay(7.4, sequence(0.035, ...blocks.slice(0, IN_GRAPHICS).map((block, i) =>
      block().position(split(i), 0.6, easeInOutCubic),
    ))),
    delay(8.3, popIn(full())),
    delay(8.5, sequence(0.05, ...blocks.slice(IN_GRAPHICS).map((block, i) =>
      block().position(split(i + IN_GRAPHICS), 0.65, easeInOutCubic),
    ))),

    delay(9.5, chain(generateWord(0), generateWord(1), generateWord(2))),

    // Act 3: the islands become one package.
    delay(12.5, all(
      bridge().opacity(0, 0.35),
      full().scale(0, 0.3),
      ...words.map(word => word().scale(0, 0.3)),
      heading().opacity(0, 0.35),
    )),
    delay(12.8, all(
      islands[0]().x(-190, 0.9, easeInOutCubic),
      islands[1]().x(190, 0.9, easeInOutCubic),
      delay(0.35, all(islands[0]().opacity(0, 0.55), islands[1]().opacity(0, 0.55))),
    )),
    delay(13.25, all(
      packageBox().opacity(1, 0.6),
      packageBox().scale(1, 0.7, easeOutBack),
      pool().opacity(1, 0.6),
    )),
    delay(13.35, sequence(0.018, ...blocks.map((block, i) =>
      block().position(shared(i), 0.85, easeInOutCubic),
    ))),
    delay(13.9, chain(
      waitFor(0),
      all(heading().text('One shared memory pool', 0), heading().opacity(1, 0.5)),
    )),

    // The three engines arrive as the narration names them.
    delay(15.1, popIn(chips[0]())),
    delay(15.65, popIn(chips[1]())),
    delay(16.2, popIn(chips[2]())),
    delay(16.9, sequence(0.12, ...beams.map(beam => beam().end(1, 0.7, easeInOutCubic)))),
    delay(17.75, all(
      target().opacity(1, 0.3),
      chain(target().scale(1.25, 0.25), target().scale(1, 0.3, easeOutBack)),
    )),
    delay(17.4, note().opacity(0.9, 0.5)),

    waitFor(DURATION),
  );
});
