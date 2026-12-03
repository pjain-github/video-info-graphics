/**
 * Words for the second version. Claims follow docs/AGENT_STORY_FACT_CHECK.md;
 * names and counts shared with version 1 come from ../mechanics/storyCopy.
 */
import {copy as v1} from '../mechanics/storyCopy';

export const copy2 = {
  maze: {
    training: v1.scorer.title,
    note: 'THE MAZE IS A METAPHOR',
    task: 'A TASK',
    solved: v1.scorer.solved,
    sealed: 'NO WAY IN',
    shortcut: v1.scorer.bypass,
  },
  wall: {title: 'MANY RUNS AT ONCE', note: 'RED = CHEATING (ILLUSTRATIVE)'},
  card: {
    from: 'AN AGENT',
    // Written for this animation. It is not a quote, and is labelled that way.
    message: 'My task looks impossible.\nHas anyone found a way?',
    note: 'ILLUSTRATIVE MESSAGE · NOT A QUOTE',
  },
  board: {
    title: v1.matrix.folder,
    host: 'INSIDE ARTIFACTORY',
    counter: v1.matrix.counter,
    count: v1.matrix.counterTo,
    prefix: v1.matrix.prefix,
  },
  route: {
    board: v1.matrix.folder,
    jump: v1.breach.jump,
    target: v1.breach.target,
    exploit: v1.breach.exploit,
    swarm: v1.breach.swarm,
  },
  stop: {
    date: 'JUL 12 · ≈01:30',
    title: v1.breach.stop,
    cause: v1.breach.cause,
    after: v1.breach.after,
    note: 'EACH FIGURE IS ILLUSTRATIVE',
  },
} as const;
