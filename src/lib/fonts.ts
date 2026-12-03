// Bundled locally so renders look the same offline and on every machine.
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/900.css';

/**
 * Waits for the fonts before any text is measured. Without this, boxes can be
 * sized for the fallback font. Call as `yield loadFonts()` at the top of a scene.
 */
export function loadFonts() {
  return Promise.all(
    ['600', '700', '900'].map(weight => document.fonts.load(`${weight} 52px Nunito`)),
  );
}
