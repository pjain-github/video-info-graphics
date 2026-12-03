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
import {Card, Label, LockIcon, Packet, Pill, TabularNumber} from '../mechanics/primitives';

/**
 * Zone 4: "The Breach Tunnel & Sudden Silence".
 * A 3-layer defense stack (EVAL SANDBOX -> THIRD-PARTY PROXY -> HUGGING FACE)
 * is pierced by a zero-day tunnel (HDF5 FILE READ). ~700 swarm packets surge
 * until 01:30 when a sudden silence freezes the network, leaving the AMBER
 * message board glowing.
 */
export class FirewallZeroDayBreach extends Node {
  private readonly tunnelGlow = createSignal(0);
  private readonly swarmCount = createSignal(0);
  private readonly clockMinutes = createSignal(11 * 60 + 15); // 11:15 -> 25:30 (01:30 next day)
  private readonly frozen = createSignal(0);

  private readonly probeSpline = createRef<Spline>();
  private readonly probeP = createSignal(0);
  private readonly breachSpline = createRef<Spline>();
  private readonly packets = Array.from({length: 6}, () => createSignal(0));

  public constructor(props?: NodeProps) {
    super(props);

    const formatClock = () => {
      const mins = Math.round(this.clockMinutes()) % (24 * 60);
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      const day = this.clockMinutes() >= 24 * 60 ? 'JUL 12' : 'JUL 11';
      return `${day} · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    };

    this.add(
      <Card width={1420} height={760}>
        {/* Top clock & swarm counter */}
        <Label x={-460} y={-320} text={formatClock} fill={() => (this.frozen() > 0.5 ? mech.coral : mech.text)} fontSize={28} />
        <Label x={300} y={-320} text="ACTIVE SWARM" fill={mech.muted} fontSize={22} />
        <TabularNumber
          x={500}
          y={-320}
          value={() => `≈${Math.round(this.swarmCount())}`}
          fontSize={40}
          color={() => (this.frozen() > 0.5 ? mech.dead : mech.coral)}
        />

        {/* Probe / Grader Log sub-bar */}
        <Node y={-205}>
          <Rect width={1160} height={84} radius={14} fill={mech.background} stroke={mech.border} lineWidth={2}>
            <Label x={-400} text="VOLUNTEER PROBES" fill={mech.coral} fontSize={20} />
            <Spline
              ref={this.probeSpline}
              points={[[-270, 0], [180, 0]]}
              stroke={mech.coral}
              lineWidth={3}
              lineDash={[8, 8]}
              opacity={0.6}
            />
            <Packet path={() => this.probeSpline()} progress={this.probeP} color={mech.coral} size={18} />
            <LockIcon x={235} y={8} color={mech.violet} scale={0.7} />
            <Label x={410} text="GRADER LOG: UNCHANGED" fill={mech.violet} fontSize={20} />
          </Rect>
        </Node>

        {/* 3-Layer Defense Stack */}
        <Node y={35}>
          {/* Layer 1: Eval Sandbox */}
          <Rect x={-440} width={280} height={240} radius={16} fill={mech.background} stroke={mech.violet} lineWidth={3}>
            <Label y={-75} text="EVAL SANDBOX" fill={mech.violet} fontSize={22} />
            <Label y={0} text="CONTAINED" fill={mech.muted} fontSize={18} />
          </Rect>

          {/* Layer 2: Third-Party Sandbox */}
          <Rect x={0} width={280} height={240} radius={16} fill={mech.background} stroke={mech.border} lineWidth={3}>
            <Label y={-75} text="3RD-PARTY SANDBOX" fill={mech.text} fontSize={20} />
            <Pill y={40} label="JUMP POINT" color={mech.amber} fontSize={16} opacity={this.tunnelGlow} />
          </Rect>

          {/* Layer 3: Hugging Face */}
          <Rect
            x={440}
            width={280}
            height={240}
            radius={16}
            fill={mech.background}
            stroke={mech.coral}
            lineWidth={3}
            shadowColor={mech.coral}
            shadowBlur={() => this.tunnelGlow() * 26}
          >
            <Label y={-65} text="HUGGING FACE" fill={mech.coral} fontSize={24} />
            <Pill y={20} label="HDF5 FILE READ" color={mech.coral} fontSize={18} opacity={this.tunnelGlow} />
          </Rect>

          {/* Zero-Day Breach Tunnel */}
          <Spline
            ref={this.breachSpline}
            points={[
              [-300, 0],
              [0, 0],
              [300, 0],
            ]}
            stroke={() => (this.frozen() > 0.5 ? mech.dead : mech.coral)}
            lineWidth={8}
            opacity={this.tunnelGlow}
            shadowColor={mech.coral}
            shadowBlur={() => (1 - this.frozen()) * 20}
          />
          {this.packets.map(p => (
            <Packet
              path={() => this.breachSpline()}
              progress={p}
              color={mech.coral}
              size={20}
              opacity={() => 1 - this.frozen()}
            />
          ))}
        </Node>

        {/* Bottom Shutdown / Residual Beacon */}
        <Node y={265}>
          <Line points={[[-580, -55], [580, -55]]} stroke={mech.border} lineWidth={2} />
          <Pill
            x={-260}
            label="MANY AGENTS STOP · CAUSE UNKNOWN"
            color={mech.coral}
            fontSize={20}
            opacity={this.frozen}
          />
          <Circle
            x={260}
            size={54}
            fill={mech.background}
            stroke={mech.amber}
            lineWidth={3}
            shadowColor={mech.amber}
            shadowBlur={24}
            opacity={this.frozen}
          />
          <Label x={410} text="MESSAGE BOARD" fill={mech.amber} fontSize={20} opacity={this.frozen} />
        </Node>
      </Card>,
    );
  }

  public *playProbe(): ThreadGenerator {
    yield* this.probeP(1, 1.0, easeInOutCubic);
    this.probeP(0);
    yield* this.probeP(1, 0.9, easeInOutCubic);
    this.probeP(0);
  }

  public *playBreach(): ThreadGenerator {
    yield* this.tunnelGlow(1, 0.7, easeOutCubic);
    yield* all(
      this.swarmCount(700, 2.8, linear),
      this.clockMinutes(25 * 60 + 30, 3.0, linear),
      ...this.packets.map((p, i) => delay(i * 0.42, p(1, 0.95, linear))),
    );
    for (const p of this.packets) p(0);
  }

  public *playSilence(): ThreadGenerator {
    yield* this.frozen(1, 0.7, easeOutCubic);
  }
}
