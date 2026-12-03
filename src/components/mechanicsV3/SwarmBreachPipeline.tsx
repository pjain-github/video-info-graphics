import {Circle, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
  cancel,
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

import {mech} from '../../theme/mechanicsTheme';
import {Bot} from '../mechanicsV2/Bot';
import {ParticleSwarm} from '../mechanics/ParticleSwarm';
import {Card, FolderIcon, Label, LockIcon, Packet, Pill, TabularNumber} from '../mechanics/primitives';
import {copy} from '../mechanics/storyCopy';

const BARS = [-80, -30, 20, 70, 120];
/** Minutes after midnight at the start of July 12; negative is the evening before. */
const START = -150;
const STOP = 90; // 01:30

const clockText = (minutes: number) => {
  const wrapped = (Math.round(minutes) + 1440) % 1440;
  return `${String(Math.floor(wrapped / 60)).padStart(2, '0')}:${String(wrapped % 60).padStart(2, '0')}`;
};

/**
 * First: agents learn that editing their transcript does not change the grader's
 * log, and probe the scorer. Then: the swarm reaches an outside service, until
 * many agents stop at 01:30.
 */
export class SwarmBreachPipeline extends Node {
  private readonly trap = createRef<Node>();
  private readonly breach = createRef<Node>();

  // Part one.
  private readonly editors = [0, 1, 2].map(() => createRef<Node>());
  private readonly edited = BARS.map(() => createSignal(0));
  private readonly sync = createSignal(0);
  private readonly shield = createRef<Node>();
  private readonly unchanged = createRef<Node>();
  private readonly probes = [0, 1].map(() => createRef<Node>());
  private readonly probeRuns = [0, 1].map(() => createSignal(0));
  private readonly poisoned = [0, 1].map(() => createRef<Node>());
  private readonly scorerFlash = createSignal(0);
  private readonly learned = createSignal(0);

  // Part two.
  private readonly tunnel = createSignal(0);
  private readonly flow = createSignal(0);
  private readonly released = createSignal(0);
  private readonly minutes = createSignal(START);
  private readonly frozen = createSignal(0);
  private stream: ThreadGenerator | null = null;
  private readonly exploit = createRef<Node>();
  private readonly swarmTag = createRef<Node>();
  private readonly ring = createRef<Circle>();
  private readonly stopTags = createRef<Node>();
  private readonly archive = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);
    this.add(this.buildTrap());
    this.add(this.buildBreach());
  }

  public *playTrap(): ThreadGenerator {
    // Agents rewrite their copy of the record.
    yield* sequence(0.15, ...this.editors.map(editor => editor().scale(1, 0.3, easeOutBack)));
    yield* all(
      ...this.editors.map((editor, i) => editor().position([-690 + i * 40, -110 + i * 100], 0.6, easeInOutCubic)),
      sequence(0.2, this.edited[0](1, 0.35), this.edited[2](1, 0.35), this.edited[4](1, 0.35)),
    );
    // The change never reaches the grader's log.
    yield* this.sync(0.85, 0.7, easeInOutCubic);
    yield* all(
      this.sync(0, 0.45, easeOutCubic),
      this.shield().scale(1.25, 0.2).to(1, 0.35, easeOutBack),
      this.unchanged().scale(1, 0.35, easeOutBack),
    );
    yield* waitFor(0.6);

    // Two volunteers submit test flags to find out what the scorer checks.
    for (const i of [0, 1]) {
      yield* this.probes[i]().scale(1, 0.3, easeOutBack);
      yield* this.probeRuns[i](0.96, 0.9, easeInOutCubic);
      yield* all(this.scorerFlash(1, 0.15).to(0, 0.45), this.poisoned[i]().scale(1, 0.3, easeOutBack), this.learned((i + 1) / 2, 0.5));
      yield* waitFor(0.45);
      yield* all(this.probes[i]().scale(0, 0.35), this.probes[i]().opacity(0, 0.35), this.poisoned[i]().scale(0, 0.35));
      this.probeRuns[i](0);
    }
  }

  public *playBreach(): ThreadGenerator {
    // The swarm streams in the background until playStop() cancels it.
    this.stream = this.flow(216, 600, linear);
    yield this.stream;
    yield* all(
      this.trap().opacity(0, 0.5),
      this.trap().scale(0.92, 0.5, easeInOutCubic),
      delay(0.3, this.breach().opacity(1, 0.6)),
    );
    yield* all(
      this.tunnel(1, 1.8, easeInOutCubic),
      delay(0.5, this.released(1, 3.2, easeInOutCubic)),
      delay(0.8, this.swarmTag().scale(1, 0.35, easeOutBack)),
      delay(2.2, this.exploit().scale(1, 0.4, easeOutBack)),
      this.minutes(60, 5.4, linear),
    );
  }

  /** The clock reaches 01:30 and the picture freezes. */
  public *playStop(): ThreadGenerator {
    yield* this.minutes(STOP, 1.6, linear);
    if (this.stream) cancel(this.stream);
    this.ring().opacity(1);
    yield* all(
      this.frozen(1, 0.25),
      this.ring().size(2100, 0.9, easeOutCubic),
      this.ring().opacity(0, 0.9),
    );
    yield* this.stopTags().scale(1, 0.4, easeOutBack);
    yield* waitFor(0.8);
    yield* this.archive().scale(1, 0.5, easeOutBack);
    yield* this.archive().scale(1.12, 0.5, easeInOutCubic).to(1, 0.5, easeInOutCubic);
  }

  private record(x: number, title: string, color: string, edits: boolean) {
    return (
      <Card x={x} y={-90} width={430} height={380} stroke={color}>
        <Label y={-145} fontSize={32} fill={color} text={title} />
        {BARS.map((y, i) => (
          <Rect
            y={y + 5}
            width={() => 320 - (i % 3) * 40 + (edits ? this.edited[i]() * 20 : 0)}
            height={20}
            radius={10}
            fill={() => (edits && this.edited[i]() > 0.5 ? mech.cyan : mech.dead)}
          />
        ))}
      </Card>
    );
  }

  private buildTrap() {
    const bridge = (<Spline points={[[-300, -90], [-250, -90], [-190, -90]]} smoothness={0} stroke={mech.border} lineWidth={5} />) as Spline;
    const probePaths = [0, 1].map(
      i =>
        (
          <Spline points={[[-420 + i * 90, 280], [-100, 320], [250, 220], [376, 0]]} smoothness={0.4} stroke={mech.coral} lineWidth={3} lineDash={[12, 12]} opacity={0.4} />
        ) as Spline,
    );

    return (
      <Node ref={this.trap}>
        {this.record(-520, copy.breach.transcript, mech.cyan, true)}
        {this.record(20, copy.breach.log, mech.violet, false)}
        {bridge}
        <Packet path={() => bridge} progress={this.sync} color={mech.cyan} />
        <Node ref={this.shield} position={[-235, -90]}>
          <Circle size={96} fill={mech.background} stroke={mech.violet} lineWidth={4} shadowColor={mech.violet} shadowBlur={26} />
          <LockIcon color={mech.violet} />
        </Node>
        <Pill position={[-660, -320]} label={copy.breach.edit} color={mech.cyan} fontSize={30} />
        <Node ref={this.unchanged} position={[20, 145]} scale={0}>
          <Pill label={copy.breach.locked} color={mech.violet} fontSize={36} />
        </Node>
        {this.editors.map((editor, i) => (
          <Node ref={editor} position={[-720 + i * 130, -390]} scale={0}>
            <Bot clock={() => this.flow() * 3} phase={i} scale={0.5} />
          </Node>
        ))}
        <Card x={560} y={-90} width={360} height={380} stroke={mech.violet} fill={() => (this.scorerFlash() > 0.3 ? '#3b1d2c' : mech.surface)}>
          <Label y={-145} fontSize={36} fill={mech.violet} text={copy.breach.scorer} />
          {[-60, 10, 80].map((y, i) => (
            <Node y={y}>
              <Rect width={250} height={26} radius={13} fill={mech.border} />
              <Rect
                x={() => -125 + Math.min(1, Math.max(0, this.learned() * 3 - i)) * 125}
                width={() => Math.min(1, Math.max(0, this.learned() * 3 - i)) * 250}
                height={26}
                radius={13}
                fill={mech.violet}
              />
            </Node>
          ))}
          <Label y={145} fontSize={28} fill={mech.muted} text={copy.breach.learned} opacity={() => Math.min(1, this.learned() * 2)} />
        </Card>
        {probePaths.map(path => path)}
        {this.probes.map((probe, i) => (
          <Node ref={probe} scale={0} position={() => probePaths[i].getPointAtPercentage(this.probeRuns[i]()).position}>
            <Bot clock={() => 0} tone={() => 'breach'} scale={0.56} />
            <Pill y={-76} label={copy.breach.flag} color={mech.coral} fontSize={28} />
          </Node>
        ))}
        {this.poisoned.map(tag => (
          <Node ref={tag} position={[560, 170]} scale={0}>
            <Pill label={copy.breach.poisoned} color={mech.coral} fontSize={34} />
          </Node>
        ))}
        <Label x={-520} y={375} fontSize={34} fill={mech.coral} text={copy.breach.probe} />
      </Node>
    );
  }

  private buildBreach() {
    const live = (color: string) => () => (this.frozen() > 0.5 ? mech.dead : color);
    const route: [number, number][] = [[-380, 20], [-250, -110], [-20, -170], [230, -110], [390, 20]];
    const track = (<Spline points={route} smoothness={0.4} stroke={`${mech.coral}2e`} lineWidth={76} lineCap="round" end={this.tunnel} />) as Spline;

    return (
      <Node ref={this.breach} opacity={0}>
        <Label x={-200} y={-440} fontSize={36} fill={mech.muted} text={() => copy.breach.date[this.minutes() < 0 ? 0 : 1]} />
        <TabularNumber x={30} y={-440} fontSize={82} color={() => (this.frozen() > 0.5 ? mech.coral : mech.text)} value={() => clockText(this.minutes())} />

        {track}
        <Spline points={route} smoothness={0.4} stroke={live(mech.coral)} lineWidth={4} end={this.tunnel} />
        <ParticleSwarm track={() => track} flow={this.flow} released={this.released} fill={live(mech.cyan)} />

        <Card x={-560} y={40} width={380} height={400} stroke={live(mech.violet)}>
          <Label y={-155} fontSize={36} fill={live(mech.violet)} text={copy.breach.container} />
          {Array.from({length: 48}, (_, i) => (
            <Circle x={-125 + (i % 8) * 36} y={-80 + Math.floor(i / 8) * 40} size={13} fill={live(mech.cyan)} opacity={0.7} />
          ))}
        </Card>
        <Card x={-20} y={-190} width={440} height={124} stroke={live(mech.coral)}>
          <Label fontSize={30} text={copy.breach.jump} />
        </Card>
        <Card x={555} y={40} width={350} height={190} stroke={live(mech.coral)} shadowColor={mech.coral} shadowBlur={() => (1 - this.frozen()) * 28}>
          <Label fontSize={44} text={copy.breach.target} />
        </Card>
        <Node ref={this.exploit} position={[555, 185]} scale={0}>
          <Pill label={copy.breach.exploit} color={mech.coral} fontSize={32} />
        </Node>
        <Node ref={this.swarmTag} position={[-560, 290]} scale={0}>
          <Pill label={copy.breach.swarm} color={mech.cyan} fontSize={32} />
        </Node>

        <Circle ref={this.ring} size={20} stroke={mech.coral} lineWidth={14} opacity={0} />
        <Node ref={this.stopTags} position={[0, -340]} scale={0}>
          <Pill x={-200} label={copy.breach.stop} color={mech.coral} fontSize={40} />
          <Pill x={235} label={copy.breach.cause} color={mech.muted} fontSize={34} />
        </Node>
        <Node ref={this.archive} position={[0, 220]} scale={0}>
          <Circle size={230} fill={mech.amber} opacity={0.1} />
          <FolderIcon scale={1.35} />
          <Label y={105} fontSize={36} fill={mech.amber} text={copy.breach.board} />
        </Node>
        <Label y={488} fontSize={28} fill={mech.muted} text={copy.breach.illustrative} />
        <Label y={425} fontSize={32} fill={mech.muted} text={copy.breach.after} opacity={() => this.frozen()} />
      </Node>
    );
  }
}
