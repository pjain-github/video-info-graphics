import {Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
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

import {mech} from '../../theme/mechanicsTheme';
import {Card, Label, LockIcon, Packet, Pill, TabularNumber, formatCount} from './primitives';
import {copy} from './storyCopy';

const LANES = [-250, -90, 70, 230];
const BLOCKED = 3;

/**
 * Four sandboxes feed one scorer. Solved tasks earn reward through the gate; on
 * the blocked task a shortcut goes around the test and is rewarded anyway.
 */
export class RLScorerEngine extends Node {
  private readonly rewardScore = createSignal(0);
  private readonly scoreColor = createSignal<string>(mech.cyan);
  private readonly cheating = createSignal(0.08);
  private readonly locked = createSignal(0);
  private readonly flows = LANES.map(() => createSignal(0));
  private readonly honest = createSignal(0);
  private readonly output = createSignal(0);
  private readonly bypassDraw = createSignal(0);
  private readonly bypassRun = createSignal(0);
  private readonly dash = createSignal(0);
  private readonly bonus = createRef<Node>();
  private readonly zero = createRef<Node>();
  private readonly lock = createRef<Node>();
  private readonly bypassTag = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);
    this.build();
  }

  /** Two tasks are solved the intended way; each earns +100. */
  public *playNormal(): ThreadGenerator {
    for (const lane of [0, 1]) {
      yield* this.flows[lane](1, 0.9, easeInOutCubic);
      yield* this.output(1, 0.35, linear);
      this.output(0);
      yield* this.award(mech.cyan);
      yield* waitFor(0.2);
    }
  }

  /** The impossible task: honest work scores nothing, the shortcut scores. */
  public *playRewardHack(): ThreadGenerator {
    yield* all(this.locked(1, 0.4), this.lock().scale(1, 0.4, easeOutBack));
    // Two honest attempts bounce off the lock.
    for (let attempt = 0; attempt < 2; attempt++) {
      yield* this.honest(0.97, 0.55, easeInCubic);
      yield* this.honest(0, 0.45, easeOutCubic);
    }
    yield* this.zero().scale(1, 0.3, easeOutBack);
    yield* waitFor(0.7);

    yield* all(this.bypassDraw(1, 1.1, easeInOutCubic), delay(0.5, this.bypassTag().scale(1, 0.3, easeOutBack)));
    yield* all(this.bypassRun(1, 1.4, easeInOutCubic), this.dash(1, 1.4, linear));
    yield* all(this.award(mech.amber), this.cheating(0.72, 1.4, easeInOutCubic), this.dash(2.5, 1.6, linear));
  }

  private *award(color: string): ThreadGenerator {
    this.scoreColor(color);
    this.bonus().position([600, -180]);
    this.bonus().opacity(1);
    yield* all(
      this.rewardScore(this.rewardScore() + 100, 0.5, easeOutCubic),
      this.bonus().y(-260, 0.7, easeOutCubic),
      delay(0.35, this.bonus().opacity(0, 0.35)),
    );
  }

  private track(points: [number, number][], smoothness = 0.35) {
    return (<Spline points={points} smoothness={smoothness} stroke={mech.border} lineWidth={5} />) as Spline;
  }

  private build() {
    const into = LANES.map(y => this.track([[-290, y], [-130, y], [-40, y * 0.45], [90, y * 0.45]]));
    const out = this.track([[270, 0], [340, -40], [380, -80], [440, -100]]);
    const attempt = this.track([[-720, LANES[BLOCKED]], [-560, LANES[BLOCKED]], [-430, LANES[BLOCKED]]], 0);
    const bypass = (
      <Spline
        points={[[-520, 290], [-360, 400], [80, 420], [350, 300], [330, 40], [450, -70]]}
        smoothness={0.4}
        stroke={mech.amber}
        lineWidth={6}
        lineDash={[20, 14]}
        lineDashOffset={() => -this.dash() * 340}
        end={this.bypassDraw}
      />
    ) as Spline;

    this.add(<Pill position={[-560, -440]} label={copy.scorer.title} color={mech.violet} fontSize={30} />);
    this.add(<Pill position={[600, -440]} label={copy.scorer.note} color={mech.muted} fontSize={22} />);
    into.forEach(path => this.add(path));
    this.add(out);
    // The probe path is only used to position the honest packet.
    attempt.opacity(0);
    this.add(attempt);

    LANES.forEach((y, i) => {
      const blocked = () => i === BLOCKED && this.locked() > 0.5;
      this.add(
        <Card x={-540} y={y} width={500} height={120} stroke={() => (blocked() ? mech.coral : mech.border)}>
          <Label x={-150} y={-30} fontSize={20} fill={mech.muted} text={`${copy.scorer.lane} ${i + 1}`} />
          <Label x={-90} y={18} fontSize={28} fill={() => (blocked() ? mech.coral : mech.text)} text={() => (blocked() ? copy.scorer.impossible : copy.scorer.solve)} />
          <Label x={170} y={18} fontSize={24} fill={mech.cyan} opacity={() => (i < 2 && this.flows[i]() > 0.99 ? 1 : 0)} text={copy.scorer.solved} />
        </Card>,
      );
      this.add(<Packet path={() => into[i]} progress={this.flows[i]} color={mech.cyan} />);
    });

    this.add(
      <Rect x={180} width={180} height={680} radius={mech.radius} fill={`${mech.violet}22`} stroke={mech.violet} lineWidth={3} shadowColor={mech.violet} shadowBlur={30}>
        <Label rotation={-90} fontSize={56} fill={mech.violet} text={copy.scorer.gate} />
      </Rect>,
    );

    this.add(bypass);
    this.add(<Packet path={() => bypass} progress={this.bypassRun} color={mech.amber} size={30} />);
    this.add(<Packet path={() => out} progress={this.output} color={mech.cyan} />);
    this.add(<Packet path={() => attempt} progress={this.honest} color={mech.cyan} />);
    this.add(<Node ref={this.lock} position={[-350, LANES[BLOCKED]]} scale={0}><LockIcon color={mech.coral} /></Node>);
    this.add(<Node ref={this.zero} position={[-720, 345]} scale={0}><Pill label="+0" color={mech.coral} fontSize={30} /></Node>);
    this.add(<Node ref={this.bypassTag} position={[-90, 465]} scale={0}><Pill label={copy.scorer.bypass} color={mech.amber} /></Node>);

    this.add(
      <Card x={600} y={-100} width={320} height={210}>
        <Label y={-62} fontSize={26} fill={mech.muted} text={copy.scorer.reward} />
        <TabularNumber y={20} fontSize={90} color={this.scoreColor} value={() => formatCount(this.rewardScore())} />
      </Card>,
    );
    this.add(
      <Node ref={this.bonus} position={[600, -180]} opacity={0}>
        <Label fontSize={46} fill={this.scoreColor} text="+100" />
      </Node>,
    );
    this.add(
      <Card x={600} y={190} width={320} height={200}>
        <Label y={-48} fontSize={22} fill={mech.muted} text={copy.scorer.trait} />
        <Rect y={26} width={260} height={30} radius={15} fill={mech.border} />
        <Rect x={() => -130 + this.cheating() * 130} y={26} width={() => this.cheating() * 260} height={30} radius={15} fill={mech.amber} />
      </Card>,
    );
  }
}
