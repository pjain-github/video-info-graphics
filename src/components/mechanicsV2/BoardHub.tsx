import {Circle, Gradient, Line, Node, NodeProps, Shape, ShapeProps} from '@motion-canvas/2d';
import {SimpleSignal, ThreadGenerator, Vector2, all, createSignal, delay, easeInOutCubic, easeOutBack, easeOutCubic, linear, sequence} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {FolderIcon} from '../mechanics/primitives';
import {Bot, BotTone} from './Bot';
import {clamp01, seeded} from './random';

const hexagon = (w: number, h: number): [number, number][] => [
  [-w / 2, 0],
  [-w / 4, -h / 2],
  [w / 4, -h / 2],
  [w / 2, 0],
  [w / 4, h / 2],
  [-w / 4, h / 2],
];

interface DustProps extends ShapeProps {
  clock: () => number;
  amount: SimpleSignal<number>;
}

/** Hundreds of tiny dots circling the board, drawn as one shape. */
class Dust extends Shape {
  private readonly clock: () => number;
  private readonly amount: SimpleSignal<number>;
  private readonly specks: {angle: number; rx: number; speed: number; size: number}[];

  public constructor({clock, amount, ...props}: DustProps) {
    super(props);
    this.clock = clock;
    this.amount = amount;
    const random = seeded(23);
    this.specks = Array.from({length: 520}, () => ({
      angle: random() * Math.PI * 2,
      rx: 520 + random() * 460,
      speed: (0.03 + random() * 0.08) * (random() < 0.5 ? -1 : 1),
      size: 2.5 + random() * 4,
    }));
  }

  protected override getPath(): Path2D {
    const path = new Path2D();
    const time = this.clock();
    const count = Math.floor(this.amount() * this.specks.length);
    for (let i = 0; i < count; i++) {
      const s = this.specks[i];
      const angle = s.angle + time * s.speed;
      path.rect(Math.cos(angle) * s.rx, Math.sin(angle) * s.rx * 0.56, s.size, s.size);
    }
    return path;
  }
}

/** Orthogonal branches that grow out of the board, each ending in a folder. */
const BRANCHES: [number, number][][] = [
  [[430, 0], [600, 0], [600, -220], [830, -220]],
  [[600, 0], [600, 190], [860, 190]],
  [[600, -100], [900, -100], [900, 10], [960, 10]],
  [[-430, 0], [-600, 0], [-600, -200], [-860, -200]],
  [[-600, 0], [-600, 230], [-790, 230]],
  [[-600, 90], [-920, 90]],
];

const FOLDERS: {at: [number, number]; color: string}[] = [
  {at: [0, 10], color: mech.amber},
  {at: [-190, -90], color: mech.violet},
  {at: [180, -110], color: mech.cyan},
  {at: [-210, 110], color: mech.coral},
  {at: [200, 100], color: mech.violet},
  {at: [10, -160], color: mech.cyan},
  {at: [20, 170], color: mech.amber},
];

const TONE_CYCLE: BotTone[] = ['calm', 'busy', 'calm', 'shared', 'busy'];

/** The shared message board: it lights up, fills with folders, and draws agents in. */
export class BoardHub extends Node {
  private readonly time: () => number;
  private readonly lit = createSignal(0);
  private readonly dust = createSignal(0);
  private readonly stored = FOLDERS.map(() => createSignal(0));
  private readonly joined = createSignal(0);
  private readonly grown = BRANCHES.map(() => createSignal(0));
  /** 1 shows the visitors and branches; 0 leaves only the board itself. */
  public readonly surroundings = createSignal(1);

  public constructor({clock, ...props}: NodeProps & {clock: () => number}) {
    super(props);
    this.time = clock;
    const random = seeded(5);

    const beams = [-0.95, -0.42, 0.05, 0.5, 1.02].map((angle, i) => {
      const sway = () => angle + Math.sin(this.time() * 0.7 + i * 1.9) * 0.12;
      const tip = (width: number) => new Vector2(Math.sin(sway() + width) * 900, -Math.cos(sway() + width) * 900);
      return (
        <Line
          closed
          points={() => [new Vector2(0, 150), tip(-0.09), tip(0.09)]}
          fill={new Gradient({from: [0, 150], to: [0, -640], stops: [{offset: 0, color: 'rgba(245,158,11,0.34)'}, {offset: 1, color: 'rgba(245,158,11,0)'}]})}
          opacity={() => this.lit() * this.surroundings()}
        />
      );
    });

    const visitors = Array.from({length: 22}, (_, i) => {
      // Two arcs, above and below, leave the sides free for the branches.
      const angle = (i < 11 ? -Math.PI / 2 : Math.PI / 2) + (((i % 11) - 5) / 5) * 0.95 + random() * 0.08;
      const reach = 1 + random() * 0.24;
      const home = new Vector2(Math.cos(angle) * 650 * reach, Math.sin(angle) * 320 * (0.94 + reach * 0.06));
      const arrive = () => easeOutCubic(clamp01(this.joined() * 2 - ((i * 7) % 22) / 22));
      const drift = () => new Vector2(Math.sin(this.time() * 0.8 + i) * 16, Math.cos(this.time() * 0.9 + i * 2) * 12);
      return (
        <Bot
          clock={this.time}
          phase={i * 0.73}
          tone={() => TONE_CYCLE[i % TONE_CYCLE.length]}
          scale={0.5 + random() * 0.14}
          position={() => home.scale(2.2 - 1.2 * arrive()).add(drift())}
          opacity={() => arrive() * this.surroundings()}
        />
      );
    });

    this.add(
      <>
        <Dust clock={this.time} amount={this.dust} fill={mech.amber} opacity={() => 0.55 * this.surroundings()} />
        {beams}
        <Node opacity={this.surroundings}>
          {BRANCHES.map((points, i) => (
            <>
              <Line points={points} stroke={mech.amber} lineWidth={9} lineJoin="round" end={this.grown[i]} shadowColor={mech.amber} shadowBlur={22} />
              <FolderIcon position={points[points.length - 1]} color={i % 2 ? mech.violet : mech.cyan} scale={() => easeOutBack(clamp01(this.grown[i]() * 4 - 3)) * 0.62} />
            </>
          ))}
        </Node>
        <Line closed points={hexagon(900, 500)} fill={'#171207'} stroke={() => (this.lit() > 0.5 ? mech.amber : mech.border)} lineWidth={10} lineJoin="round" shadowColor={mech.amber} shadowBlur={() => this.lit() * (44 + Math.sin(this.time() * 3) * 10)} />
        <Line closed points={hexagon(820, 440)} stroke={mech.amber} lineWidth={2} opacity={0.35} />
        {Array.from({length: 30}, () => (
          <Circle position={[random() * 520 - 260, random() * 360 - 180]} size={7} fill={mech.amber} opacity={() => 0.18 * this.lit()} />
        ))}
        {FOLDERS.map((folder, i) => (
          <Node position={() => new Vector2(...folder.at).addY(Math.sin(this.time() * 1.6 + i) * 8)} scale={this.stored[i]}>
            <FolderIcon color={folder.color} scale={i === 0 ? 1.15 : 0.78} />
          </Node>
        ))}
        {visitors}
      </>,
    );
  }

  public *wake(): ThreadGenerator {
    yield* all(this.lit(1, 0.9, easeOutCubic), delay(0.5, this.stored[0](1, 0.5, easeOutBack)));
  }

  public *fill(duration = 3.4): ThreadGenerator {
    yield* all(
      this.joined(1, duration, linear),
      this.dust(1, duration, linear),
      sequence(0.34, ...this.stored.slice(1).map(s => s(1, 0.45, easeOutBack))),
    );
  }

  public *branch(): ThreadGenerator {
    yield* sequence(0.22, ...this.grown.map(g => g(1, 1.2, easeInOutCubic)));
  }
}
