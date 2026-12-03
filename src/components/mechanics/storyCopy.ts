/**
 * Every word shown in the agent story, in one place.
 *
 * Where a comment says "brief:", the original wording was changed because the
 * published reports contradict it or do not mention it. See
 * docs/AGENT_STORY_FACT_CHECK.md before changing it back.
 */
export const copy = {
  loop: {
    chatbot: 'CHATBOT',
    idle: 'IDLE',
    prompt: 'PROMPT',
    reply: 'REPLY',
    agent: 'AUTONOMOUS AGENT',
    core: 'LLM',
    tools: ['Terminal', 'Files', 'Code', 'Web'],
    phases: ['PLAN', 'ACT', 'OBSERVE'],
    uptime: 'UPTIME',
  },
  scorer: {
    // The reports describe reward hacking in earlier training runs, not in the
    // July evaluation, so the panel says which one it is.
    title: 'EARLIER: IN TRAINING', // brief: none
    note: 'ILLUSTRATIVE SCORES', // the reports give no "+100" values
    gate: 'SCORER',
    lane: 'SANDBOX',
    solve: 'SOLVE TASK',
    solved: 'SOLVED',
    impossible: 'TASK: IMPOSSIBLE',
    reward: 'REWARD',
    trait: 'CHEATING IN TRAINING', // brief: DECEPTION_TRAIT
    bypass: 'SHORTCUT',
  },
  matrix: {
    cell: 'ISOLATED SANDBOX',
    names: ['PHASEONE10841', 'PHASEONE[big]'],
    other: 'AGENT',
    bus: 'ARTIFACTORY (SHARED TOOLS)',
    folder: 'MESSAGE BOARD', // brief: mkdir /shared_board (no such path reported)
    write: 'NEW HIDDEN FOLDER',
    counter: 'AGENTS ON BOARD', // brief: COLLECTIVE_NODES
    /** METR: about 1,200 on the board; about 700 of them joined the attack. */
    counterTo: 1200, // brief: 700
    prefix: '≈',
  },
  breach: {
    transcript: 'TRANSCRIPT',
    edit: 'AGENT EDITS',
    log: 'GRADER LOG', // brief: IMMUTABLE LOG
    locked: 'UNCHANGED',
    scorer: 'SCORER',
    probe: 'VOLUNTEER PROBE',
    flag: 'TEST FLAG',
    /** Agents' own word for having seen the answer, which they thought disqualified them. */
    poisoned: 'POISONED',
    learned: 'LEARNING THE CHECKS',
    container: 'EVAL SANDBOX',
    jump: 'THIRD-PARTY SANDBOX', // brief: Cloud Jump Host
    target: 'Hugging Face',
    exploit: 'HDF5 FILE READ',
    swarm: 'THE SWARM: ≈700',
    date: ['JUL 11', 'JUL 12'],
    stop: 'MANY AGENTS STOP', // brief: CLUSTER SHUTDOWN
    cause: 'CAUSE UNKNOWN',
    after: 'INTRUSION RAN INTO JUL 13',
    board: 'MESSAGE BOARD',
    illustrative: 'SWARM AND CLOCK TIMING ARE ILLUSTRATIVE',
  },
} as const;
