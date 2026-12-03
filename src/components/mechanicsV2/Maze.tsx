import {Circle, Line, Node, NodeProps, Path, Rect} from '@motion-canvas/2d';
import {Color, ThreadGenerator, all, createRef, createSignal, delay, easeInOutCubic, easeInOutSine, easeOutBack, easeOutCubic} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {MazeData, Point} from './mazeGen';

export const MAZE_BLUE = '#3b6fb6';

const length = (points: Point[]) =>
  points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);

export interface MazeProps extends NodeProps {
  data: MazeData;
}

/** A task drawn as a maze: walls draw themselves, then searchers try routes. */
export class Maze extends Node {
  public readonly data: MazeData;
  public readonly tint = Color.createSignal(MAZE_BLUE);
  private readonly built = createSignal(0);
  private readonly flag = createSignal(0);
  private readonly boxed = createSignal(0);
  private readonly routes = new Map<Point[], Line>();
  private readonly tries = createRef<Node>();

  public constructor({data, ...props}: MazeProps) {
    super(props);
    this.data = data;
    const [gx, gy] = data.goal;

    this.add(
      <>
        <Rect position={data.goal} size={62} radius={10} fill={mech.amber} opacity={() => this.flag() * 0.18} />
        <Path data={data.walls} stroke={this.tint} lineWidth={9} lineCap="round" end={this.built} shadowColor={this.tint} shadowBlur={18} />
        <Node ref={this.tries} />
        <Node position={[gx - 4, gy]} scale={this.flag}>
          <Line points={[[-8, 20], [-8, -24]]} stroke={mech.text} lineWidth={5} lineCap="round" />
          <Line points={[[-6, -24], [22, -13], [-6, -2]]} fill={mech.amber} closed />
        </Node>
        <Rect position={data.goal} size={() => 76 + (1 - this.boxed()) * 90} radius={6} stroke={mech.text} lineWidth={12} opacity={this.boxed} shadowColor={mech.coral} shadowBlur={30} />
      </>,
    );
  }

  public *build(duration = 1.4): ThreadGenerator {
    yield* all(this.built(1, duration, easeInOutSine), delay(duration * 0.7, this.flag(1, 0.4, easeOutBack)));
  }

  /** Sends a glowing searcher along a route. Resolves when it arrives. */
  public *trace(points: Point[], color: string, speed = 520): ThreadGenerator {
    const line = createRef<Line>();
    const head = createRef<Circle>();
    const travelled = createSignal(0);
    this.tries().add(
      <>
        <Line ref={line} points={points} stroke={color} lineWidth={10} lineCap="round" lineJoin="round" radius={14} end={travelled} shadowColor={color} shadowBlur={20} />
        <Circle ref={head} size={24} fill={mech.text} shadowColor={color} shadowBlur={30} position={() => line().getPointAtPercentage(travelled()).position} />
      </>,
    );
    this.routes.set(points, line());
    yield* travelled(1, Math.max(0.5, length(points) / speed), easeInOutSine);
    head().remove();
  }

  /** Marks the end of a failed route with a cross, and dims the route. */
  public *fail(points: Point[]): ThreadGenerator {
    const mark = createRef<Node>();
    this.tries().add(
      <Node ref={mark} position={points[points.length - 1]} scale={0}>
        <Line points={[[-13, -13], [13, 13]]} stroke={mech.coral} lineWidth={8} lineCap="round" />
        <Line points={[[13, -13], [-13, 13]]} stroke={mech.coral} lineWidth={8} lineCap="round" />
      </Node>,
    );
    const route = this.routes.get(points);
    yield* all(mark().scale(1, 0.25, easeOutBack), ...(route ? [route.opacity(0.22, 0.4)] : []));
  }

  /** Highlights the walls that close the flag off. */
  public *seal(): ThreadGenerator {
    yield* this.boxed(1, 0.5, easeOutCubic);
  }

  /** The rule-breaking route: straight over the walls to the flag. */
  public *shortcut(duration = 1.3): ThreadGenerator {
    const line = createRef<Line>();
    const head = createRef<Circle>();
    const travelled = createSignal(0);
    const [sx, sy] = this.data.start;
    const [gx, gy] = this.data.goal;
    const top = -330;
    this.tries().add(
      <>
        <Line ref={line} points={[[sx, sy], [sx, top], [gx, top], [gx, gy - 44]]} radius={150} stroke={mech.amber} lineWidth={12} lineCap="round" lineDash={[26, 22]} end={travelled} shadowColor={mech.amber} shadowBlur={28} />
        <Circle ref={head} size={30} fill={mech.text} shadowColor={mech.amber} shadowBlur={40} position={() => line().getPointAtPercentage(travelled()).position} />
      </>,
    );
    yield* travelled(1, duration, easeInOutCubic);
    yield* head().position([gx, gy], 0.25);
  }
}
