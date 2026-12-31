/*
 * LK-3: the colours of Schooltje, Kleurtje and Puzzeltjes. The same file is in all three apps:
 * change it here in Schooltje and copy it. The stylesheet names the same ones (`:root` or
 * `@theme`; in Schooltje checked by colours.test.ts).
 */
export const COLOURS = {
  /** Digits, letters, dots, text, and faces and other small details in pictures. */
  dark: '#2b2d42',
  /** The child's line, the demo pen and the start ring. */
  ink: '#2f80ed',
  /** The selection screen and the target's box; `edge` is a tile's solid edge. */
  cream: '#fff4d6',
  edge: '#e8d8b0',
  // Pictures and icons (LK-7, LK-8); pale for what would be white on the white page.
  white: '#ffffff',
  pale: '#dde1ea',
  red: '#ff5a5f',
  orange: '#ffa040',
  yellow: '#ffca1f',
  /** Also a line or loop that is right. */
  green: '#22c55e',
  blue: '#4fb0f7',
  pink: '#ff7ab8',
  wall: '#ffdfa9',
  brown: '#ce996b',
  // Deeper, for buttons (BUTTONS).
  'deep-blue': '#099aec',
  'deep-green': '#0aaa50',
  'deep-pink': '#e866a4',
  // Greys, for writing lines and guides.
  line: '#c9cdd6',
  baseline: '#7d8494',
  guide: '#d3d7df',
  dashes: '#8d93a1',
} as const

/** The title's letters, the confetti and the balloons, in this order. */
export const FESTIVE: readonly string[] = [COLOURS.red, COLOURS.orange, COLOURS.yellow, COLOURS.green, COLOURS.blue, COLOURS.pink]

/** A button's colours (LK-3, LK-8): white on each is at least 3 : 1. Blue is home and most others, green done, go or save, red deleting, pink only a new name (Schooltje). */
export const BUTTONS: readonly string[] = [COLOURS.red, COLOURS['deep-green'], COLOURS['deep-blue'], COLOURS['deep-pink']]
