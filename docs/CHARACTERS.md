# Characters and backgrounds

The channel's own 2D people, drawn entirely with Motion Canvas shapes (no image files). The `characters` project shows them all: a line-up, six solo scenes, a group discussion and a meeting.

## The look (keep it consistent)

- Large rounded heads, oval eyes with one white glint, thick brows.
- Bendable round-ended limbs, mitten hands, rounded shoes.
- Flat colors, no outlines, and one soft shade down the right side.

## Use a character

Any character works on any background, because every background shares the same floor line. A character's position is the point between its feet.

```tsx
import {FLOOR, backgrounds} from '../../lib/backgrounds';
import {Person} from '../../lib/characters/Person';
import {cast} from '../../lib/characters/looks';

const hero = createRef<Person>();
view.add(
  <>
    <backgrounds.park />
    <Person ref={hero} look={cast.womanFormal} x={0} y={FLOOR} scale={1.2} />
  </>,
);

yield hero().live(); // breathing and blinking; also needed for talking and tears
yield* hero().walkTo(300, 1.5);
yield* hero().emote('happy');
yield* hero().wave();
```

| Option | Values |
|---|---|
| `cast` | `manCasual`, `manFormal`, `womanCasual`, `womanFormal`, `boy`, `girl` |
| `backgrounds` | `park`, `city`, `office`, `cafe`, `school`, `bedroom`, `lounge`, `meetingRoom` (room only; the table and screen are in the meeting scene), `studio` |
| `emote()` | `neutral`, `happy`, `sad`, `angry`, `surprised` |
| `pose()` | `rest`, `wave`, `explain`, `present`, `point`, `hips`, `crossed`, `think`, `cheer`, `table` |
| Actions | `walkTo(x, seconds)`, `talk(seconds)`, `wave(seconds)`, `jump(height)`, `glance(x, y)` |
| Props | `Bubble` with `idea`, `question`, `chart`, `no`, `check`, `heart`; show it with `showBubble` |

To run the full acting routine with another pairing, change one line in a solo scene:

```ts
yield* soloShowcase(view, 'boy', 'city', 'Teen boy');
```

## Make more people

Use `variant` for crowds, so everyone stays in the same style:

```ts
const colleague = variant(cast.manCasual, {
  skin: '#8d5a40',
  skinShade: '#744631',
  hairStyle: 'tousled',
  outfit: {topColor: '#8c6cff'},
});
```

Give people in a group different `seed` values so they don't blink and breathe in sync.

## Where to change things

| File in `src/lib/` | Contains |
|---|---|
| `characters/looks.ts` | Body proportions, skin, hair and outfits |
| `characters/emotions.ts` | Face and posture settings for each emotion |
| `characters/poses.ts` | Arm angles for each pose |
| `characters/hair.ts` | Hair shapes |
| `characters/Person.tsx` | Drawing and movement |
| `characters/props.tsx` | Speech bubbles and name tags |
| `backgrounds/index.tsx` | Backgrounds |

## Limits

- Characters face the front. There is no side or back view; walking is a front-facing step.
- Sitting is only for people behind a table: the table hides their legs.
- The mouth moves in a generic talking pattern. It isn't lip-synced to audio.
