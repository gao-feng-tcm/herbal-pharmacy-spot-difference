/**
 * Herbal Pharmacy Night Shift - Spot the Difference
 * Entry point description. The complete playable game is the single
 * self-contained index.html in the repository root: all artwork is
 * drawn in code (SVG), zero external assets, playable offline.
 * Two side-by-side scenes in a traditional Chinese herbal pharmacy
 * at night: hundred-drawer herb cabinet, steelyard scale, oil lamp,
 * prescription slip, abacus and a sleeping orange cat.
 * Difficulties: Apprentice 5, Assistant 7, Shopkeeper 9 differences.
 * Click either panel to mark a find; wrong clicks cost points and
 * time; 3-hint system, live timer and score, sound effects,
 * star-rated win screen. To play, open index.html in a browser.
 */

export const game = {
  title: "Herbal Pharmacy Night Shift - Spot the Difference",
  entryFile: "index.html",
  screenshot: "screenshot.png",
  difficulties: { apprentice: 5, assistant: 7, shopkeeper: 9 },
  hints: 3,
  offline: true,
  externalAssets: false,
} as const;

export default game;
