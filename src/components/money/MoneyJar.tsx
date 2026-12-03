import {Circle, Line, Node, NodeProps, Rect, Txt} from '@motion-canvas/2d';
import {ThreadGenerator, Vector2, all, createRef, createSignal, delay, easeInQuad, easeInOutCubic, easeOutBack, easeOutCubic, linear, sequence} from '@motion-canvas/core';

import {colors, text} from '../../lib/theme';
import {Coin, GOLD, SOURCE_COLORS, SourceIcon} from './art';
import {dollars, money, sum} from './copy';

const WIDTH = 480;
const BOTTOM = 330;
const HEIGHT = 640;
/** Pixels of coin per dollar. The full income nearly fills the jar. */
const PER_DOLLAR = 560 / sum(money.streams.items);
const MOUTH = new Vector2(0, BOTTOM - HEIGHT - 20);
const COIN_VALUE = 100;

const SOURCE_SPOTS = [new Vector2(-640, -160), new Vector2(-640, 150), new Vector2(640, -160), new Vector2(640, 150)];
const COST_SPOTS = [new Vector2(650, -200), new Vector2(650, 40), new Vector2(650, 280)];

const arc = (a: Vector2, b: Vector2, lift: number, t: number) => {
  const control = a.add(b).scale(0.5).addY(-lift);
  return a.scale((1 - t) * (1 - t)).add(control.scale(2 * (1 - t) * t)).add(b.scale(t * t));
};

/**
 * Income pours into a glass jar, one coloured layer per source. The layers then
 * blend into one pot, and costs take coins back out.
 */
export class MoneyJar extends Node {
  private readonly amounts = money.streams.items.map(() => createSignal(0));
  private readonly spent = createSignal(0);
  private readonly merged = createSignal(0);
  private readonly squash = createSignal(1);
  private readonly sources = money.streams.items.map(() => createRef<Node>());
  private readonly costCards = money.costs.items.map(() => createRef<Node>());
  private readonly paid = money.costs.items.map(() => createSignal(0));
  private readonly sourceGroup = createRef<Node>();
  private readonly kept = createRef<Node>();
  private readonly flying = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);
    this.build();
  }

  private total() {
    return this.amounts.reduce((total, amount) => total + amount(), 0) - this.spent();
  }

  private *toss(from: Vector2, to: Vector2, lift: number): ThreadGenerator {
    const coin = createRef<Node>();
    const t = createSignal(0);
    this.flying().add(
      <Node ref={coin} position={() => arc(from, to, lift, t())} rotation={() => t() * 340}>
        <Coin />
      </Node>,
    );
    yield* t(1, 0.62, easeInOutCubic);
    coin().remove();
  }

  private *landing(): ThreadGenerator {
    yield* this.squash(1.025, 0.06, easeOutCubic);
    yield* this.squash(1, 0.12, easeInQuad);
  }

  /** One source at a time: its card pops up, then its coins arc into the jar. */
  public *fill(): ThreadGenerator {
    for (const [i, item] of money.streams.items.entries()) {
      const card = this.sources[i]();
      yield* card.scale(1, 0.35, easeOutBack);
      const coins = item.amount / COIN_VALUE;
      const from = SOURCE_SPOTS[i].addX(i < 2 ? 150 : -150);
      yield* sequence(
        0.09,
        ...Array.from({length: coins}, () => this.pour(i, from)),
      );
    }
  }

  private *pour(index: number, from: Vector2): ThreadGenerator {
    yield* this.toss(from, MOUTH, 240);
    yield this.landing();
    yield* this.amounts[index](this.amounts[index]() + COIN_VALUE, 0.08, linear);
  }

  public *merge(): ThreadGenerator {
    // The cards leave first, so the total has the space to itself.
    yield* this.sourceGroup().opacity(0, 0.35);
    yield* this.merged(1, 0.9, easeInOutCubic);
  }

  /** Each cost lifts its share out of the pot. */
  public *drain(): ThreadGenerator {
    for (const [i, item] of money.costs.items.entries()) {
      yield* this.costCards[i]().scale(1, 0.35, easeOutBack);
      // Half a coin's worth rounds up, so the drawn coins stay whole.
      const coins = Math.ceil(item.amount / COIN_VALUE);
      const value = item.amount / coins;
      yield* sequence(0.1, ...Array.from({length: coins}, () => this.pay(i, value)));
    }
    yield* delay(0.4, this.kept().scale(1, 0.45, easeOutBack));
  }

  private *pay(index: number, value: number): ThreadGenerator {
    yield* this.spent(this.spent() + value, 0.08, linear);
    yield* this.paid[index](this.paid[index]() + value, 0.08, linear);
    yield* this.toss(MOUTH, COST_SPOTS[index].addX(-190), 220);
  }

  private layers() {
    return money.streams.items.map((item, i) => {
      const below = () => this.amounts.slice(0, i).reduce((total, amount) => total + amount(), 0);
      // Costs lower the level from the top.
      const shown = () => Math.max(0, Math.min(this.amounts[i](), this.total() - below())) * PER_DOLLAR;
      const centre = () => BOTTOM - below() * PER_DOLLAR - shown() / 2;
      return (
        <Node>
          <Rect y={centre} width={WIDTH} height={() => shown() + 1} fill={SOURCE_COLORS[item.key]} opacity={() => (shown() > 0 ? 1 : 0)} />
          <Txt {...text} y={centre} fontSize={44} text={() => dollars(this.amounts[i]())} opacity={() => (shown() > 54 ? 1 - this.merged() : 0)} />
        </Node>
      );
    });
  }

  private build() {
    const level = () => this.total() * PER_DOLLAR;

    this.add(
      <>
        <Circle y={BOTTOM + 26} size={[620, 70]} fill={'#000000'} opacity={0.22} />
        <Node y={BOTTOM} scale={() => new Vector2(this.squash(), 2 - this.squash())}>
          <Node y={-BOTTOM}>
            <Rect y={BOTTOM - HEIGHT / 2} width={WIDTH + 34} height={HEIGHT + 34} radius={[44, 44, 112, 112]} fill={'#ffffff'} opacity={0.1} />
            <Rect y={BOTTOM - HEIGHT / 2} width={WIDTH} height={HEIGHT} radius={[30, 30, 96, 96]} clip>
              {/* Child positions are relative to the jar's middle. */}
              <Node y={-(BOTTOM - HEIGHT / 2)}>
                {this.layers()}
                <Node opacity={this.merged}>
                  <Rect y={() => BOTTOM - level() / 2} width={WIDTH} height={() => level() + 1} fill={GOLD} />
                  <Rect y={() => BOTTOM - level() + 9} width={WIDTH} height={18} fill={'#ffe08a'} />
                </Node>
              </Node>
            </Rect>
            <Rect y={BOTTOM - HEIGHT / 2} width={WIDTH + 34} height={HEIGHT + 34} radius={[44, 44, 112, 112]} stroke={'#cfeaff'} lineWidth={12} />
            <Rect y={BOTTOM - HEIGHT - 34} width={WIDTH + 86} height={34} radius={17} fill={'#cfeaff'} />
            <Line points={[[-WIDTH / 2 + 38, -230], [-WIDTH / 2 + 38, 210]]} stroke={'#ffffff'} lineWidth={20} lineCap="round" opacity={0.28} />
          </Node>
        </Node>

        <Node ref={this.sourceGroup}>
          {money.streams.items.map((item, i) => (
            <Node ref={this.sources[i]} position={SOURCE_SPOTS[i]} scale={0}>
              <Rect width={440} height={230} radius={40} fill={'#fdf7ec'} />
              <SourceIcon kind={item.key} x={-140} />
              <Txt {...text} x={60} y={-30} fontSize={52} fill={SOURCE_COLORS[item.key]} text={item.name} />
              <Txt {...text} x={60} y={32} fontSize={30} fontWeight={700} fill={colors.ink} text={item.how} />
            </Node>
          ))}
        </Node>

        {money.costs.items.map((item, i) => (
          <Node ref={this.costCards[i]} position={COST_SPOTS[i]} scale={0}>
            <Rect width={520} height={200} radius={40} fill={'#fdf7ec'} />
            <Txt {...text} y={-38} fontSize={40} fill={colors.ink} text={item.name} />
            <Txt {...text} y={36} fontSize={66} fill={colors.red} text={() => `−${dollars(this.paid[i]())}`} />
          </Node>
        ))}

        <Node x={-640} y={-190}>
          <Node opacity={() => (this.spent() > 0 ? 0 : Math.min(1, this.merged() * 2))}>
            <Txt {...text} fontSize={110} fill={GOLD} text={() => dollars(this.total())} />
            <Txt {...text} y={86} fontSize={36} text={money.streams.total} />
          </Node>
        </Node>
        <Node ref={this.kept} position={[-640, 20]} scale={0}>
          <Rect width={540} height={340} radius={48} fill={'#fdf7ec'} />
          <Txt {...text} y={-110} fontSize={34} fill={colors.ink} text={money.costs.left} />
          <Txt {...text} y={5} fontSize={130} fill={'#d98a00'} text={() => dollars(this.total())} />
          <Txt {...text} y={115} fontSize={38} fontWeight={700} fill={colors.ink} text={money.costs.period} />
        </Node>

        <Node ref={this.flying} />
      </>,
    );
  }
}
