import {Circle, Line, Node, NodeProps, Rect, Txt} from '@motion-canvas/2d';
import {ThreadGenerator, all, createRef, createSignal, delay, easeInOutCubic, easeOutBack, easeOutCubic, linear, sequence} from '@motion-canvas/core';

import {Person} from '../../lib/characters/Person';
import {Look, cast, variant} from '../../lib/characters/looks';
import {colors, text} from '../../lib/theme';
import {GOLD} from './art';
import {money} from './copy';

const STEP_COLORS = [colors.blue, colors.purple, '#ff7eb6', '#1fb5a8'];

/** A calendar flips through the days while a video gets built, step by step. */
export class MakingPage extends Node {
  private readonly day = createSignal(1);
  private readonly done = money.making.steps.map(() => createSignal(0));
  private readonly rows = money.making.steps.map(() => createRef<Node>());
  private readonly leaf = createRef<Rect>();

  public constructor(props: NodeProps) {
    super(props);

    this.add(
      <>
        <Node x={-520} y={40}>
          <Rect width={440} height={480} radius={44} fill={'#fdf7ec'} />
          <Rect y={-180} width={440} height={120} radius={[44, 44, 0, 0]} fill={colors.red} />
          {[-110, 110].map(x => (
            <Rect x={x} y={-240} width={30} height={84} radius={15} fill={'#cfeaff'} />
          ))}
          <Txt {...text} y={-168} fontSize={56} text={money.making.day} />
          <Rect ref={this.leaf} y={60}>
            <Txt {...text} fontSize={230} fill={colors.ink} text={() => `${Math.round(this.day())}`} />
          </Rect>
        </Node>
        {money.making.steps.map((step, i) => (
          <Node ref={this.rows[i]} position={[300, -190 + i * 160]} scale={0}>
            <Rect width={820} height={128} radius={40} fill={'#fdf7ec'} />
            <Txt {...text} x={-370} offset={[-1, 0]} fontSize={48} fill={colors.ink} text={step} />
            <Rect x={110} width={380} height={34} radius={17} fill={'#ded8f2'} />
            <Rect x={() => -80 + this.done[i]() * 190} width={() => this.done[i]() * 380} height={34} radius={17} fill={STEP_COLORS[i]} />
            <Node x={355} scale={() => (this.done[i]() > 0.99 ? 1 : 0)}>
              <Circle size={62} fill={'#35b56a'} />
              <Line points={[[-15, 1], [-4, 13], [17, -12]]} stroke={colors.white} lineWidth={10} lineCap="round" lineJoin="round" />
            </Node>
          </Node>
        ))}
      </>,
    );
  }

  private *flip(seconds: number): ThreadGenerator {
    for (let day = 2; day <= money.making.days; day++) {
      this.day(day);
      this.leaf().scale.y(0.55);
      yield* this.leaf().scale.y(1, seconds / (money.making.days - 1), easeOutCubic);
    }
  }

  public *play(): ThreadGenerator {
    yield* sequence(0.12, ...this.rows.map(row => row().scale(1, 0.35, easeOutBack)));
    yield* all(
      this.flip(4.2),
      sequence(1.05, ...this.done.map(done => done(1, 1.05, linear))),
    );
  }
}

const SKINS: [string, string][] = [
  ['#f4c49c', '#dca57c'],
  ['#e8ac82', '#cf8f66'],
  ['#b9775a', '#9d5f46'],
  ['#8d5a40', '#744631'],
];
const TOPS = ['#8c6cff', '#3da9fc', '#ff8a3d', '#35b56a', '#ff7eb6', '#ffbe2e'];

/** Adults only, built as variants of the cast so the crowd matches the channel. */
const viewers: Look[] = Array.from({length: 14}, (_, i) => {
  const base = [cast.manCasual, cast.womanCasual, cast.womanFormal, cast.manFormal][i % 4];
  const [skin, skinShade] = SKINS[(i * 3 + 1) % SKINS.length];
  return variant(base, {skin, skinShade, outfit: {topColor: TOPS[i % TOPS.length]}});
});

/** A crowd gathers while the view counter climbs. Nobody pays at the door. */
export class ViewsPage extends Node {
  private readonly count = createSignal(0);
  private readonly spots = viewers.map(() => createRef<Node>());
  private readonly people = viewers.map(() => createRef<Person>());
  private readonly free = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);

    this.add(
      <>
        <Txt {...text} y={-285} fontSize={160} fill={GOLD} text={() => Math.round(this.count()).toLocaleString('en-US')} />
        <Txt {...text} y={-185} fontSize={48} text={money.views.unit} />
        {/* The back row is added first, so the front row stands in front of it. */}
        {viewers.map((look, i) => {
          const back = i < 7;
          return (
            <Node ref={this.spots[i]} position={[((i % 7) - 3) * 230 + (back ? 0 : 60), back ? 300 : 440]} scale={0}>
              <Person ref={this.people[i]} look={look} seed={i * 0.9} scale={back ? 0.6 : 0.68} />
            </Node>
          );
        })}
        <Node ref={this.free} y={-100} scale={0}>
          <Rect width={720} height={84} radius={48} fill={'#fdf7ec'} />
          <Txt {...text} fontSize={42} fill={colors.ink} text={money.views.free} />
        </Node>
      </>,
    );
  }

  public *live(): ThreadGenerator {
    yield* all(...this.people.map(person => person().live()));
  }

  public *play(): ThreadGenerator {
    yield* all(
      sequence(0.14, ...this.spots.map(spot => spot().scale(1, 0.4, easeOutBack))),
      this.count(money.views.count, 2.6, easeInOutCubic),
      delay(1.6, all(...this.people.filter((_, i) => i % 2 === 0).map(person => person().emote('happy')))),
    );
    yield* this.free().scale(1, 0.4, easeOutBack);
  }
}
