import {Node, NodeProps, Rect, Txt} from '@motion-canvas/2d';
import {ThreadGenerator, createSignal, linear} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {Label} from '../mechanics/primitives';
import {Bot} from './Bot';
import {copy2} from './copy';

const WIDTH = 940;

/** An agent and its message, typed out a character at a time. */
export class TypeCard extends Node {
  private readonly typed = createSignal(0);
  private readonly time: () => number;

  public constructor({clock, ...props}: NodeProps & {clock: () => number}) {
    super(props);
    this.time = clock;
    const text = copy2.card.message;
    const shown = () => text.slice(0, Math.floor(this.typed()));
    const cursor = () => (this.time() % 0.8 < 0.4 || this.typed() < text.length ? '▌' : ' ');

    this.add(
      <>
        <Bot x={-590} scale={2} clock={clock} />
        <Node x={70}>
          <Rect x={-WIDTH / 2} size={44} rotation={45} fill={mech.surface} />
          <Rect width={WIDTH} height={330} radius={28} fill={mech.surface} stroke={mech.cyan} lineWidth={3} shadowColor={mech.cyan} shadowBlur={40} />
          <Label position={[-WIDTH / 2 + 56, -108]} offset={[-1, 0]} fontSize={30} fill={mech.cyan} text={copy2.card.from} />
          <Txt position={[-WIDTH / 2 + 56, -52]} offset={[-1, -1]} fontFamily={'Nunito'} fontWeight={700} fontSize={52} lineHeight={74} fill={mech.text} textWrap={'pre'} text={() => shown() + cursor()} />
          <Label y={215} fontSize={24} fill={mech.muted} letterSpacing={2} text={copy2.card.note} />
        </Node>
      </>,
    );
  }

  public *type(duration = 2.6): ThreadGenerator {
    yield* this.typed(copy2.card.message.length, duration, linear);
  }
}
