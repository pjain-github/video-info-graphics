import {Circle, Line, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {SimpleSignal, ThreadGenerator, all, createRef, createSignal, easeInOutCubic, easeOutBack, linear, loop, waitFor} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {ParticleSwarm} from '../mechanics/ParticleSwarm';
import {Label, Packet, Pill} from '../mechanics/primitives';
import {copy2} from './copy';
import {seeded} from './random';

/** Positions relative to the message board, which is the first stop. */
export const ROUTE_JUMP: [number, number] = [1300, 230];
export const ROUTE_TARGET: [number, number] = [2600, -60];

const FIRST: [number, number][] = [[170, 10], [420, -40], [560, 250], [420, 400], [760, 430], [940, 230], [1170, 230]];
const SECOND: [number, number][] = [[1430, 230], [1700, 330], [1780, 40], [1960, -150], [2160, 70], [2390, -60]];

/** A route that turns red one section at a time, ending in the target's servers. */
export class AttackRoute extends Node {
  private readonly time: () => number;
  private readonly taken = [createSignal(0), createSignal(0)];
  private readonly jumpHit = createSignal(0);
  private readonly targetHit = createSignal(0);
  private readonly exploit = createSignal(0);
  private readonly traffic = createSignal(0);
  private readonly released = createSignal(0);
  private readonly flow = createSignal(0);
  private readonly swarmLabel = createSignal(0);
  /** Fades the red track and the middle label so the swarm reads clearly. */
  private readonly focus = createSignal(0);
  private readonly wires = [createRef<Spline>(), createRef<Spline>()];

  public constructor({clock, ...props}: NodeProps & {clock: () => number}) {
    super(props);
    this.time = clock;
    const random = seeded(31);

    const wire = (points: [number, number][], i: number) => (
      <>
        <Spline ref={this.wires[i]} points={points} smoothness={0.5} stroke={'#7dd3fc'} lineWidth={9} lineCap="round" opacity={0.65} />
        <Spline points={points} smoothness={0.5} stroke={mech.coral} lineWidth={26} lineDash={[44, 8]} end={this.taken[i]} opacity={() => 1 - (i === 1 ? this.focus() * 0.78 : 0)} shadowColor={mech.coral} shadowBlur={34} />
        {Array.from({length: 18}, () => {
          const at = random();
          const offset: [number, number] = [random() * 130 - 65, random() * 130 - 65];
          const size = 8 + random() * 14;
          return (
            <Rect
              size={size}
              fill={mech.coral}
              position={() => this.wires[i]().getPointAtPercentage(at).position.add(offset)}
              opacity={() => (this.taken[i]() > at ? 0.45 + 0.4 * Math.sin(this.time() * 6 + at * 40) : 0)}
            />
          );
        })}
      </>
    );

    const dots = (i: number) =>
      [0, 0.34, 0.67].map(offset => (
        <Packet path={() => this.wires[i]()} progress={createSignal(() => (this.traffic() + offset) % 1)} color={mech.text} size={18} />
      ));

    const rackColor = (index: number) => () => (this.targetHit() * 5 > index ? mech.coral : mech.cyan);

    this.add(
      <>
        {wire(FIRST, 0)}
        {wire(SECOND, 1)}
        {dots(0)}
        {dots(1)}

        <Pill y={270} label={copy2.route.board} color={mech.amber} fontSize={56} />

        <Node position={ROUTE_JUMP}>
          <Line closed points={[[0, -150], [150, -75], [0, 0], [-150, -75]]} fill={() => (this.jumpHit() > 0.5 ? '#9f1239' : '#4c3a99')} />
          <Line closed points={[[-150, -75], [0, 0], [0, 160], [-150, 85]]} fill={() => (this.jumpHit() > 0.5 ? '#6b1030' : '#322374')} />
          <Line closed points={[[150, -75], [0, 0], [0, 160], [150, 85]]} fill={() => (this.jumpHit() > 0.5 ? '#4c0519' : '#231858')} />
          <Circle position={[-74, 30]} size={34} fill={() => (this.jumpHit() > 0.5 ? mech.coral : mech.cyan)} shadowColor={mech.cyan} shadowBlur={24} />
          <Pill y={270} label={copy2.route.jump} color={mech.violet} fontSize={56} opacity={() => 1 - this.focus()} />
        </Node>

        <Node position={ROUTE_TARGET}>
          {[-1, 0, 1].map(column => (
            <Node x={column * 135}>
              <Rect width={112} height={330} radius={14} fill={mech.surface} stroke={() => (this.targetHit() > 0.6 ? mech.coral : '#52525b')} lineWidth={5} />
              {Array.from({length: 6}, (_, row) => (
                <Rect y={-122 + row * 49} width={76} height={18} radius={9} fill={rackColor((column + 1) * 1.4 + row * 0.25)} opacity={() => 0.65 + 0.35 * Math.sin(this.time() * 5 + row + column * 2)} />
              ))}
            </Node>
          ))}
          <Pill y={270} label={copy2.route.target} color={mech.cyan} fontSize={56} />
          <Node y={-260} scale={this.exploit}>
            <Pill label={copy2.route.exploit} color={mech.coral} fontSize={40} />
          </Node>
        </Node>

        <ParticleSwarm track={() => this.wires[1]()} flow={this.flow} released={this.released} fill={'#ffe4e6'} />
        <Node position={[1950, 520]} opacity={this.swarmLabel}>
          <Label fontSize={64} fill={mech.coral} letterSpacing={6} text={copy2.route.swarm} />
        </Node>
      </>,
    );
  }

  /** Keeps ordinary traffic moving. Start with `yield`, it runs in the background. */
  public live(): ThreadGenerator {
    return loop(Infinity, () => this.traffic(this.traffic() + 1, 3, linear));
  }

  /** Takes a section over in jerky steps, like it is being claimed piece by piece. */
  private *claim(i: number): ThreadGenerator {
    for (let step = 1; step <= 5; step++) {
      yield* this.taken[i](step / 5, 0.28, easeInOutCubic);
      yield* waitFor(0.09);
    }
  }

  public *takeFirst(): ThreadGenerator {
    yield* this.claim(0);
    yield* this.jumpHit(1, 0.3);
  }

  public *takeSecond(): ThreadGenerator {
    yield* this.claim(1);
    yield* all(this.exploit(1, 0.4, easeOutBack), this.targetHit(1, 1.1, linear));
  }

  /** Pours the swarm down the second section. The stream keeps flowing afterwards. */
  public *pour(): ThreadGenerator {
    yield loop(Infinity, () => this.flow(this.flow() + 1, 2.4, linear));
    yield* all(
      this.focus(1, 0.7),
      this.released(1, 2.2, easeInOutCubic),
      this.swarmLabel(1, 0.5),
    );
  }
}
