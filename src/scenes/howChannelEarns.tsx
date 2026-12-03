/**
 * Sample: "How do free videos make money?" for a made-up channel.
 * Our cast and backgrounds, with no cuts: the camera moves from the lounge into
 * its TV, the story plays there, and the camera comes back.
 *
 * Markers: ask, zoom_in, making, views, streams, merge, costs, takeaway, end.
 * Every word and number is in src/components/money/copy.ts.
 */
import {Camera, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  Vector2,
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutBack,
  waitFor,
  waitUntil,
} from '@motion-canvas/core';

import {createCameraScene} from '../components/mechanics/createCameraScene';
import {zoomLerp} from '../components/mechanics/primitives';
import {zoomFromWhiteboard} from '../components/mechanics/zoomFromWhiteboard';
import {MoneyJar} from '../components/money/MoneyJar';
import {SOURCE_COLORS, SourceIcon} from '../components/money/art';
import {money} from '../components/money/copy';
import {MakingPage, ViewsPage} from '../components/money/pages';
import {FLOOR, backgrounds} from '../lib/backgrounds';
import {Person} from '../lib/characters/Person';
import {cast} from '../lib/characters/looks';
import {Bubble, showBubble} from '../lib/characters/props';
import {loadFonts} from '../lib/fonts';
import {colors, text} from '../lib/theme';

// 16:9, one third of the frame, so the story inside is drawn at 1/3 size.
const TV = {width: 640, height: 360, y: -150};
const PAGE = 1920;

export default makeScene2D(function* (view) {
  yield loadFonts();

  const camera = createRef<Camera>();
  const tv = createRef<Rect>();
  const poster = createRef<Node>();
  const story = createRef<Node>();
  const strip = createRef<Node>();
  const making = createRef<MakingPage>();
  const views = createRef<ViewsPage>();
  const jar = createRef<MoneyJar>();
  const creator = createRef<Person>();
  const friend = createRef<Person>();
  const question = createRef<Node>();
  const idea = createRef<Node>();
  const opening = createRef<Node>();
  const ending = createRef<Node>();
  const title = createSignal('');
  const heading = createRef<Txt>();

  view.add(
    <>
      <Camera ref={camera} scene={createCameraScene(() => camera())}>
        <backgrounds.lounge />

        <Rect y={TV.y} width={TV.width + 30} height={TV.height + 30} radius={22} fill={'#2b2760'} />
        <Rect ref={tv} y={TV.y} width={TV.width} height={TV.height} fill={'#2a2470'} clip>
          <Node scale={TV.width / 1920}>
            {/* What the TV shows from across the room. */}
            <Node ref={poster}>
              {money.streams.items.map((item, i) => (
                <Node position={[-540 + i * 360, 0]}>
                  <Rect width={300} height={300} radius={60} fill={SOURCE_COLORS[item.key]} />
                  <SourceIcon kind={item.key} scale={1.6} />
                </Node>
              ))}
              <Txt {...text} y={-320} fontSize={170} text={'?'} />
            </Node>

            <Node ref={story} opacity={0}>
              <backgrounds.studio />
              <Node ref={strip}>
                <MakingPage ref={making} />
                <ViewsPage ref={views} x={PAGE} />
                <MoneyJar ref={jar} x={PAGE * 2} y={50} />
              </Node>
              <Txt ref={heading} {...text} y={-446} fontSize={68} text={title} opacity={0} />
              <Txt {...text} y={492} fontSize={30} fontWeight={700} opacity={0.75} text={money.note} />
            </Node>
          </Node>
        </Rect>

        <Person ref={friend} look={cast.manCasual} seed={1.4} x={-600} y={FLOOR + 40} scale={1.1} />
        <Person ref={creator} look={cast.womanCasual} seed={0.3} x={600} y={FLOOR + 40} scale={1.1} emotion="happy" />
        <Bubble ref={question} icon="question" x={-790} y={-345} scale={0} />
        <Bubble ref={idea} icon="idea" x={790} y={-345} scale={0} />
      </Camera>

      <Node ref={opening} y={-452} scale={0}>
        <Rect width={1120} height={116} radius={58} fill={colors.white} />
        <Txt {...text} fontSize={58} fill={colors.ink} text={money.question} />
      </Node>
      <Node ref={ending} y={-440} scale={0}>
        <Rect width={1240} height={170} radius={60} fill={colors.white} />
        <Txt {...text} y={-30} fontSize={56} fill={colors.ink} text={money.takeaway.title} />
        <Txt {...text} y={40} fontSize={36} fontWeight={700} fill={colors.ink} text={money.takeaway.small} />
      </Node>
    </>,
  );

  yield creator().live();
  yield friend().live();
  yield views().live();

  function* retitle(next: string) {
    yield* heading().opacity(0, 0.25);
    title(next);
    yield* heading().opacity(1, 0.35);
  }

  /** Slides to the next page inside the TV. */
  function* turnTo(page: number, next: string) {
    yield* all(strip().x(-PAGE * page, 1.2, easeInOutCubic), delay(0.35, retitle(next)));
  }

  // 1. In the lounge: a friend asks.
  yield* waitUntil('ask');
  yield* opening().scale(1, 0.45, easeOutBack);
  yield* all(friend().emote('surprised'), friend().pose('think'), creator().glance(-1, 0));
  yield* all(showBubble(question(), 1.8), friend().talk(1.6), friend().glance(1, 0));
  yield* all(creator().emote('happy'), creator().pose('present'), friend().emote('neutral'), friend().pose('rest'));
  yield* all(showBubble(idea(), 1.8), creator().talk(1.6), delay(0.5, friend().glance(0.9, -0.4)));

  // 2. Into the TV.
  yield* waitUntil('zoom_in');
  title(money.making.title);
  yield* all(
    opening().scale(0, 0.3),
    zoomFromWhiteboard(camera(), tv(), 1.8),
    delay(0.5, story().opacity(1, 0.8)),
    delay(1.4, heading().opacity(1, 0.4)),
  );
  poster().remove();

  yield* waitUntil('making');
  yield* making().play();

  yield* waitUntil('views');
  yield* turnTo(1, money.views.title);
  yield* views().play();

  yield* waitUntil('streams');
  yield* turnTo(2, money.streams.title);
  yield* jar().fill();

  yield* waitUntil('merge');
  yield* all(jar().merge(), retitle(money.streams.merged));

  yield* waitUntil('costs');
  yield* retitle(money.costs.title);
  yield* jar().drain();

  // 3. Back to the room.
  yield* waitUntil('takeaway');
  yield* all(
    camera().centerOn(new Vector2(0, 0), 1.8, easeInOutCubic),
    camera().zoom(1, 1.8, easeInOutCubic, zoomLerp),
    friend().emote('surprised'),
    creator().emote('happy'),
    creator().pose('rest'),
  );
  yield* ending().scale(1, 0.45, easeOutBack);
  yield* all(friend().emote('happy'), friend().pose('explain'), friend().glance(0.9, 0));
  yield* all(friend().talk(1.2), delay(0.6, creator().wave(1.6)));

  yield* waitUntil('end');
  yield* waitFor(1);
});
