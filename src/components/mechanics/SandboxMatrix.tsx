import {Line, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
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
import {AgentDot, Card, FolderIcon, Label, MailIcon, Packet, Pill, TabularNumber, formatCount} from './primitives';
import {copy} from './storyCopy';

const COLUMNS = [-450, -150, 150, 450];
const ROWS = [-290, -155, -20, 115];
const BUS_Y = 350;
const WRITER = 13; // bottom row, second column

interface Cell {
  x: number;
  y: number;
  column: number;
  row: number;
  name: string;
}

const cells: Cell[] = ROWS.flatMap((y, row) =>
  COLUMNS.map((x, column) => {
    const index = row * 4 + column;
    const name =
      index === WRITER
        ? copy.matrix.names[0]
        : index === 2
          ? copy.matrix.names[1]
          : `${copy.matrix.other} ${String(index + 1).padStart(2, '0')}`;
    return {x, y, column, row, name};
  }),
);

/**
 * Sixteen isolated sandboxes above the shared package store. One hidden folder
 * in that store connects all of them.
 */
export class SandboxMatrix extends Node {
  private readonly clock = createSignal(0);
  private readonly linked = cells.map(() => createSignal(0));
  private readonly draws = cells.map(() => createSignal(0));
  private readonly sends = cells.map(() => createSignal(0));
  private readonly writing = createSignal(0);
  private readonly traffic = createSignal(0);
  private readonly count = createSignal(1);
  private readonly boxes = cells.map(() => createRef<Node>());
  private readonly mail = cells.map(() => createRef<Node>());
  private readonly bus = createRef<Rect>();
  private readonly folder = createRef<Node>();
  private readonly writeTag = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);
    this.build();
  }

  public *live(): ThreadGenerator {
    yield* this.clock(600, 600, linear);
  }

  public *playIsolation(): ThreadGenerator {
    yield* sequence(0.05, ...this.boxes.map(box => box().scale(1, 0.4, easeOutBack)));
    yield* this.bus().opacity(1, 0.5);
  }

  /** One agent writes a folder; every other cell connects to it. */
  public *playBoard(): ThreadGenerator {
    yield* this.writing(1, 0.9, easeInOutCubic);
    yield* all(this.folder().scale(1, 0.45, easeOutBack), this.writeTag().scale(1, 0.35, easeOutBack));
    yield* waitFor(0.6);

    // Nearest rows hear first.
    const order = cells.map((_, i) => i).sort((a, b) => cells[b].row - cells[a].row);
    yield* all(
      ...order.map((i, rank) =>
        delay(rank * 0.14, this.deliver(i)),
      ),
      delay(0.3, this.count(copy.matrix.counterTo, 3.4, easeInOutCubic)),
      this.writeTag().scale(0, 0.4),
    );
    // Messages keep moving in the background, including during timeline pauses.
    yield this.traffic(300, 375, linear);
  }

  private *deliver(index: number): ThreadGenerator {
    yield* this.draws[index](1, 0.55, easeOutCubic);
    yield* this.sends[index](1, 0.5, linear);
    yield* all(this.linked[index](1, 0.25), this.mail[index]().scale(1, 0.3, easeOutBack));
  }

  private connector(cell: Cell, index: number) {
    const gutter = cell.column < 2 ? -300 : 300;
    // Columns 0 and 2 sit left of their gutter, so they connect on the right edge.
    const edge = cell.x + (cell.column % 2 === 0 ? 125 : -125);
    return (
      <Spline
        points={[[0, BUS_Y - 30], [gutter * 0.35, 255], [gutter, 195], [gutter, cell.y + 36], [edge, cell.y + 14]]}
        smoothness={0.25}
        stroke={mech.amber}
        lineWidth={3}
        opacity={0.65}
        end={this.draws[index]}
      />
    ) as Spline;
  }

  private build() {
    const connectors = cells.map((cell, i) => this.connector(cell, i));
    const writer = cells[WRITER];
    const writePath = (
      <Spline points={[[writer.x, writer.y + 56], [writer.x, 240], [-60, 290], [-20, BUS_Y - 20]]} smoothness={0.4} stroke={mech.cyan} lineWidth={4} end={this.writing} />
    ) as Spline;

    this.add(<Label x={-190} y={-440} fontSize={34} fill={mech.muted} text={copy.matrix.counter} />);
    this.add(
      <TabularNumber
        x={170}
        y={-440}
        fontSize={72}
        color={mech.amber}
        value={() => `${this.count() > 1150 ? copy.matrix.prefix : ''}${formatCount(this.count())}`}
      />,
    );

    this.add(
      <Rect ref={this.bus} y={BUS_Y} width={1320} height={104} radius={mech.radius} fill={`${mech.amber}14`} stroke={mech.amber} lineWidth={2} opacity={0}>
        <Label x={-400} fontSize={28} fill={mech.amber} text={copy.matrix.bus} />
        <Line points={[[150, 0], [600, 0]]} stroke={mech.border} lineWidth={6} lineDash={[18, 16]} lineDashOffset={() => -this.clock() * 40} />
      </Rect>,
    );

    connectors.forEach(path => this.add(path));
    this.add(writePath);
    this.add(<Packet path={() => writePath} progress={this.writing} color={mech.cyan} />);

    cells.forEach((cell, i) => {
      const pulse = () => (Math.sin(this.clock() * 4 + i * 0.8) + 1) / 2;
      this.add(
        <Node ref={this.boxes[i]} position={[cell.x, cell.y]} scale={0}>
          <Card width={250} height={112} stroke={() => (this.linked[i]() > 0.5 ? mech.amber : mech.border)} shadowColor={mech.amber} shadowBlur={() => this.linked[i]() * 18}>
            <Label y={-36} fontSize={15} fill={mech.muted} text={copy.matrix.cell} />
            <AgentDot y={0} size={20} pulse={pulse} />
            <Label y={36} fontSize={i === WRITER || i === 2 ? 22 : 19} text={cell.name} />
          </Card>
          <Node ref={this.mail[i]} position={[106, -52]} scale={0}>
            <MailIcon />
          </Node>
        </Node>,
      );
    });

    connectors.forEach((path, i) => {
      this.add(<Packet path={() => path} progress={this.sends[i]} color={mech.amber} size={16} />);
      // Ongoing traffic, offset so packets don't move in step.
      const looped = createSignal(() => (this.traffic() > 0 ? (this.traffic() + i * 0.137) % 1 : 0));
      this.add(<Packet path={() => path} progress={looped} color={mech.amber} size={12} />);
    });

    this.add(
      <Node ref={this.folder} position={[0, BUS_Y - 8]} scale={0}>
        <FolderIcon />
        <Label y={74} fontSize={24} fill={mech.amber} text={copy.matrix.folder} />
      </Node>,
    );
    this.add(
      <Node ref={this.writeTag} position={[260, 282]} scale={0}>
        <Pill label={copy.matrix.write} color={mech.amber} />
      </Node>,
    );
  }
}
