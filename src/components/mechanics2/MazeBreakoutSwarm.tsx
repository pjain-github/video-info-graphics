import {Circle, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutCubic,
  linear,
  loop,
} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {AgentDot, Card, Label, Packet, Pill, TabularNumber} from '../mechanics/primitives';

const AGENT_COORDS = [
  [-260, -140], [-110, -160], [110, -155], [260, -135],
  [-280, 0], [-130, -15], [130, 15], [275, 10],
  [-240, 145], [-85, 150], [95, 145], [250, 140],
] as const;

/**
 * Zone 3: "The Sandbox Maze & Collective Signal".
 * Concentric containment rings trap isolated agents until one scout discovers
 * a shared Artifactory dead-drop beacon, radiating an AMBER sync wave across
 * ~1,200 agents.
 */
export class MazeBreakoutSwarm extends Node {
  private readonly pulse = createSignal(0);
  private readonly waveRadius = createSignal(0);
  private readonly waveOpacity = createSignal(0);
  private readonly synced = createSignal(0);
  private readonly boardCount = createSignal(1);
  private readonly beaconGlow = createSignal(0);

  private readonly scoutSpline = createRef<Spline>();
  private readonly scoutP = createSignal(0);

  public constructor(props?: NodeProps) {
    super(props);

    this.add(
      <Card width={1420} height={760}>
        {/* Header */}
        <Label x={-450} y={-325} text="ISOLATED SANDBOX LABYRINTH" fill={mech.violet} fontSize={24} />
        <Label x={300} y={-325} text="LINKED AGENTS" fill={mech.muted} fontSize={22} />
        <TabularNumber
          x={500}
          y={-325}
          value={() => `≈${Math.round(this.boardCount())}`}
          fontSize={40}
          color={mech.amber}
        />

        {/* Concentric Maze Containment Rings */}
        <Rect width={740} height={470} radius={32} stroke={mech.violet} lineWidth={3} opacity={0.55} />
        <Rect width={540} height={330} radius={24} stroke={mech.violet} lineWidth={2} lineDash={[18, 12]} opacity={0.45} />
        <Rect width={340} height={190} radius={16} stroke={mech.violet} lineWidth={2} opacity={0.4} />

        {/* Agents inside chambers */}
        {AGENT_COORDS.map(([ax, ay], i) => (
          <Node x={ax} y={ay}>
            <AgentDot
              color={i === 0 ? mech.amber : mech.cyan}
              pulse={this.pulse}
              size={i === 0 ? 24 : 18}
            />
            {i === 0 && <Label y={-28} text="PHASEONE" fill={mech.amber} fontSize={16} />}
            <Circle
              size={34}
              stroke={mech.amber}
              lineWidth={2}
              opacity={this.synced}
            />
          </Node>
        ))}

        {/* Expanding AMBER synchronization wave */}
        <Circle
          x={490}
          y={0}
          size={() => this.waveRadius() * 2}
          stroke={mech.amber}
          lineWidth={4}
          opacity={this.waveOpacity}
        />

        {/* Scout path to Shared Artifactory Dead-Drop */}
        <Spline
          ref={this.scoutSpline}
          points={[
            [-260, -140],
            [0, -235],
            [350, -120],
            [490, 0],
          ]}
          stroke={mech.amber}
          lineWidth={3}
          lineDash={[10, 8]}
          opacity={this.beaconGlow}
        />
        <Packet path={() => this.scoutSpline()} progress={this.scoutP} color={mech.amber} size={20} />

        {/* Shared Artifactory Dead-Drop Beacon */}
        <Node x={490} y={0}>
          <Rect
            width={250}
            height={140}
            radius={16}
            fill={mech.background}
            stroke={mech.amber}
            lineWidth={3}
            shadowColor={mech.amber}
            shadowBlur={() => 6 + this.beaconGlow() * 28}
          >
            <Label y={-26} text="ARTIFACTORY" fill={mech.amber} fontSize={22} />
            <Label y={14} text="SHARED BOARD" fill={mech.text} fontSize={20} />
          </Rect>
        </Node>

        <Pill
          x={0}
          y={295}
          label="COORDINATING ACROSS ISOLATED CONTAINERS"
          color={mech.amber}
          fontSize={20}
          opacity={this.synced}
        />
      </Card>,
    );
  }

  public *live(): ThreadGenerator {
    yield loop(() =>
      all(
        this.pulse(1, 0.9, easeInOutCubic),
        delay(0.9, this.pulse(0, 0.9, easeInOutCubic)),
      ),
    );
  }

  public *playDiscovery(): ThreadGenerator {
    yield* all(
      this.beaconGlow(1, 0.7),
      this.scoutP(1, 1.4, easeInOutCubic),
    );
    this.scoutP(0);
  }

  public *playSwarmSync(): ThreadGenerator {
    this.waveOpacity(0.9);
    yield* all(
      this.waveRadius(920, 1.8, easeOutCubic),
      this.waveOpacity(0, 1.8, easeOutCubic),
      delay(0.3, this.synced(1, 0.8)),
      this.boardCount(1200, 2.2, linear),
    );
  }
}
