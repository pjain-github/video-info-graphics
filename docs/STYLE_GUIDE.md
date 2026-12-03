# Style guide

The goal is the clarity of Kurzgesagt-style explainers with far less detail. Make original art; don't copy their characters or assets.

## Story

1. **Hook:** open with a question the viewer cares about.
2. **Setup:** introduce the one or two things needed to answer it.
3. **Mechanism:** show how it works, one step at a time.
4. **Payoff:** answer the opening question in one plain sentence.

Each scene covers one idea. Write the script first, then animate it.

## Visuals

- Flat shapes, no outlines. Suggest depth with translucent circles (glow) and gradients.
- Take colors from `src/lib/theme.ts`. Use bright objects on a dark or single-hue background.
- Use about three accent colors per scene, unless color is the subject.
- Keep one focal point on screen at a time.
- Keep important content away from the bottom strip, which belongs to captions.

## Motion

- Things enter with a bounce (`popIn`) and never just appear.
- Nothing important sits completely still: use `float` and `Buddy.idle`.
- Stagger groups with `sequence` (about 0.1 s apart).
- Most moves take 0.3–1.2 s. Leave a short pause after each reveal.

## Captions

- One short sentence at a time, ideally under 55 characters.
- Hold long enough to read it twice: about 2–3 s.

## Coordinates

The frame is 1920×1080 with `(0, 0)` in the center. Positive `y` points down.
