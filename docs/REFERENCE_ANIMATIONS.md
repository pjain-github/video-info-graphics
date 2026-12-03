# Animation techniques from the reference video

Studied from still frames of the local reference "AI Just Became Humanity's Biggest Threat"
(21:44): one frame every 5 s, plus closer samples of four moments. It appears to be Kurzgesagt's work.
No footage or image files were reused; everything is drawn in code, and the agent design is our own.

**`agentMechanicsV2` is a practice piece, not ready to publish as original work.** It borrows more than motion:
the mazes as tasks, the glowing hexagon hub, the three-stop route and the stop flashes follow the reference
closely in metaphor, shape or layout, and the beats run in a similar order. Redesign these before publishing.

## Built in `agentMechanicsV2`

| Technique | Seen around | Our version | File (`src/components/mechanicsV2/`) |
|---|---|---|---|
| Maze as a task; paths race to dead ends | 2:25, 4:45–5:20 | Generated mazes, walls draw on, dead ends fade, sealed flag, route over the walls | `Maze.tsx`, `mazeGen.ts` |
| One becomes a wall of many; red spreads | 7:40 | Pull back to 100+ mazes with an outward red wave | `MazeWall.tsx` |
| Typed message beside an agent | 8:00–8:20 | Typewriter card, labelled as not a quote | `TypeCard.tsx` |
| Lit hub with beams, items and crowd; branches grow | 8:15–8:40, 10:50 | Hexagon board, swaying beams, folders, arriving agents, dust, branch tree | `BoardHub.tsx` |
| Route taken over one section at a time | 15:05–15:15 | Three stops, red steps, glitch squares, particle stream | `AttackRoute.tsx` |
| Staggered flashes across a grid | 13:00, 15:50–16:00 | Rows of agents stop at seeded moments; some remain | `StopWave.tsx` |
| Mood carried by background colour and drifting fragments | throughout | Glow that changes colour per beat, rising bits | `Atmosphere.tsx` |

## Not built yet

| Technique | Seen around | Use it could have |
|---|---|---|
| Branching network that grows from the centre | 2:05–2:15 | "Inside the model" |
| Timeline that adds one dated stop at a time | 1:55–2:00 | History or product timelines |
| Isometric (tilted) maze and server tiles | 10:05, 11:25, 16:40 | More depth for sandboxes |
| Delegation tree from one coordinator to many | 11:20, 12:15 | Org charts, money flows |
| Warning cards piling up until they fill the screen | 10:25 | Alerts, market panic |
| Travelling through a 3D-like lattice | 15:20–15:30 | Going inside a system |

## Our agent design

`Bot.tsx`: a rounded screen-head with a two-light visor, one antenna and side grips.
Colour shows state (cyan calm, violet busy, amber on the shared board, red breaching).
Keep it this way; don't drift toward the reference's single-eyed characters.
