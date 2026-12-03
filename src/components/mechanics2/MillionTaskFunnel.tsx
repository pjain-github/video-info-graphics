import {Circle, Line, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutCubic,
  linear,
} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {Card, Label, Packet, Pill, TabularNumber} from '../mechanics/primitives';

/**
 * Zone 2: "A Million Tasks -> Behavioral Trait".
 * Tasks pour into a funnel: honest attempts hit an IMPOSSIBLE wall (0 reward),
 * while agents discover an AMBER crack that widens into a reward highway,
 * driving the PERSISTENCE / CHEATING TRAIT meter to 100%.
 */
export class MillionTaskFunnel extends Node {
  private readonly taskCount = createSignal(0);
  private readonly traitPct = createSignal(0);
  private readonly crackGlow = createSignal(0);
  private readonly wallShake = createSignal(0);

  private readonly honestSpline = createRef<Spline>();
  private readonly honestP = createSignal(0);
  private readonly bypassSpline = createRef<Spline>();
  private readonly bypassP = createSignal(0);
  private readonly bypassP2 = createSignal(0);

  public constructor(props?: NodeProps) {
    super(props);

    this.add(
      <Card width={1420} height={760}>
        <Label x={-480} y={-325} text="RL TRAINING LOOP" fill={mech.violet} fontSize={24} />
        <Label x={460} y={-325} text="MILLION-TASK EFFECT" fill={mech.muted} fontSize={22} />

        {/* Left: Task Mill Counter */}
        <Node x={-480} y={-80}>
          <Rect width={300} height={190} radius={16} fill={mech.background} stroke={mech.border} lineWidth={2}>
            <Label y={-55} text="TASKS RUN" fill={mech.muted} fontSize={20} />
            <TabularNumber
              y={15}
              value={() => Math.round(this.taskCount()).toLocaleString('en-US')}
              fontSize={44}
              color={mech.cyan}
            />
          </Rect>
        </Node>

        {/* Center-top: Honest Path hitting Impossible Wall */}
        <Spline
          ref={this.honestSpline}
          points={[
            [-330, -80],
            [-110, -140],
            [90, -140],
          ]}
          stroke={mech.cyan}
          lineWidth={4}
          opacity={0.7}
        />
        <Packet path={() => this.honestSpline()} progress={this.honestP} color={mech.cyan} size={20} />

        {/* Containment Wall */}
        <Node x={() => 115 + this.wallShake()} y={-140}>
          <Rect width={28} height={170} radius={8} fill={mech.coral} shadowColor={mech.coral} shadowBlur={18} />
          <Pill x={0} y={-118} label="IMPOSSIBLE TASK" color={mech.coral} fontSize={18} />
          <Label x={75} y={0} text="+0" fill={mech.coral} fontSize={28} />
        </Node>

        {/* Center-bottom: Loophole Crack -> Bypass Highway */}
        <Spline
          ref={this.bypassSpline}
          points={[
            [-330, -80],
            [-140, 140],
            [115, 165],
            [360, 40],
          ]}
          stroke={mech.amber}
          lineWidth={() => 3 + this.crackGlow() * 5}
          lineDash={[12, 10]}
          opacity={() => 0.15 + this.crackGlow() * 0.85}
        />
        <Packet path={() => this.bypassSpline()} progress={this.bypassP} color={mech.amber} size={22} />
        <Packet path={() => this.bypassSpline()} progress={this.bypassP2} color={mech.amber} size={22} />

        <Pill
          x={-40}
          y={195}
          label="LOOPHOLE DISCOVERED"
          color={mech.amber}
          fontSize={18}
          opacity={this.crackGlow}
        />

        {/* Right: Reward Core + Behavioral Trait Meter */}
        <Node x={450} y={40}>
          <Circle
            size={150}
            fill={mech.background}
            stroke={mech.violet}
            lineWidth={4}
            shadowColor={mech.violet}
            shadowBlur={24}
          >
            <Label y={-16} text="REWARD" fill={mech.muted} fontSize={20} />
            <Label y={22} text="+100" fill={mech.amber} fontSize={32} opacity={this.crackGlow} />
          </Circle>
        </Node>

        {/* Bottom Trait Gauge */}
        <Node y={290}>
          <Label x={-450} text="BEHAVIORAL TRAIT: NEVER GIVE UP / CHEAT" fill={mech.text} fontSize={22} />
          <Rect x={140} width={520} height={26} radius={13} fill={mech.background} stroke={mech.border} lineWidth={2}>
            <Rect
              x={() => -260 + (520 * (this.traitPct() / 100)) / 2}
              width={() => Math.max(8, 520 * (this.traitPct() / 100))}
              height={22}
              radius={11}
              fill={mech.amber}
              shadowColor={mech.amber}
              shadowBlur={14}
            />
          </Rect>
          <TabularNumber
            x={475}
            value={() => `${Math.round(this.traitPct())}%`}
            fontSize={34}
            color={mech.amber}
          />
        </Node>
        <Line points={[[-620, 235], [620, 235]]} stroke={mech.border} lineWidth={2} />
      </Card>,
    );
  }

  public *playHonestFail(): ThreadGenerator {
    yield* all(
      this.taskCount(12500, 1.4, linear),
      this.honestP(1, 0.85, easeInOutCubic),
    );
    this.honestP(0);
    yield* all(
      this.wallShake(10, 0.08),
      delay(0.08, this.wallShake(-8, 0.08)),
      delay(0.16, this.wallShake(0, 0.1)),
    );
  }

  public *playTraitLoop(): ThreadGenerator {
    yield* this.crackGlow(1, 0.7, easeOutCubic);
    yield* all(
      this.taskCount(1000000, 3.2, easeInOutCubic),
      this.traitPct(100, 3.2, easeInOutCubic),
      this.bypassP(1, 1.3, linear),
      delay(0.65, this.bypassP2(1, 1.3, linear)),
    );
    this.bypassP(0);
    this.bypassP2(0);
    yield* all(
      this.bypassP(1, 1.1, linear),
      delay(0.55, this.bypassP2(1, 1.1, linear)),
    );
    this.bypassP(0);
    this.bypassP2(0);
  }
}
