import {Circle, Node, NodeProps} from '@motion-canvas/2d';
import {ThreadGenerator, createSignal, linear} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {Bot, BotTone} from './Bot';
import {clamp01, seeded} from './random';

const COLUMNS = 14;
const ROWS = 6;
const TONE_CYCLE: BotTone[] = ['calm', 'busy', 'calm', 'busy', 'shared'];

/** Rows of agents that stop at staggered moments, each in a brief white flash. */
export class StopWave extends Node {
  private readonly wave = createSignal(0);
  private readonly shown = createSignal(0);

  public constructor({clock, ...props}: NodeProps & {clock: () => number}) {
    super(props);
    const random = seeded(77);

    this.add(
      Array.from({length: COLUMNS * ROWS}, (_, i) => {
        const x = ((i % COLUMNS) - (COLUMNS - 1) / 2) * 122;
        const y = (Math.floor(i / COLUMNS) - (ROWS - 1) / 2) * 118;
        // About one in six keeps going. The rest stop between 0 and 0.9.
        const stopsAt = random() < 0.16 ? 2 : Math.pow(random(), 0.8) * 0.86;
        const appears = random() * 0.6;
        const flash = () => clamp01((this.wave() - stopsAt) / 0.12);
        return (
          <Node position={[x, y]}>
            <Bot clock={clock} phase={i * 0.37} tone={() => TONE_CYCLE[i % TONE_CYCLE.length]} scale={() => 0.62 * clamp01((this.shown() - appears) / 0.4)} opacity={() => (flash() > 0.3 ? 0 : 1)} />
            <Circle size={() => 30 + flash() * 150} fill={'#e0f2fe'} opacity={() => (flash() > 0 && flash() < 1 ? (1 - flash()) * 0.3 : 0)} />
            <Circle size={() => 62 * (1 - flash())} fill={mech.text} shadowColor={'#e0f2fe'} shadowBlur={40} opacity={() => (flash() > 0 && flash() < 1 ? 1 - flash() * flash() : 0)} />
          </Node>
        );
      }),
    );
  }

  public *appear(): ThreadGenerator {
    yield* this.shown(1, 1.2, linear);
  }

  public *stop(duration = 4.6): ThreadGenerator {
    yield* this.wave(1.05, duration, linear);
  }
}
