# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Kleurtje** (formerly Emily Draw; the repo is still `emily-draw`) is a digital coloring book application designed for young children (around 3 years old) to color images on touchscreen devices like iPads.

### Core Features

- **Region-Locked Drawing**: Intelligent stay-within-the-lines functionality that automatically detects bounded regions in outline images and prevents coloring outside them
- **Apple Pencil Optimized**: Touch event fallback system ensures reliable drawing with Apple Pencil on iPad, even during quick taps and short strokes
- **Touch-Optimized**: Designed primarily for iPad/touchscreen use with large, easy-to-tap controls and proper touch-action handling
- **Child-Friendly UI**: Large round buttons with visual-only indicators (no text labels) for brush size selection
- **Brush Controls**:
  - Three brush sizes (small, medium, large)
  - Eraser tool for corrections
- **Color Picker**: Simple color selection interface with visual feedback
- **Undo**: The last 30 strokes
- **Save/Export**: Download completed artwork as PNG images
- **Relaxing Sound** (off for now: `SOUND_ON` in `lib/sound.ts`): Synthesised (Web Audio, no files) music-box notes while drawing, a soft whoosh for the eraser, and small phrases for buttons; no mute button: the iPad silent switch is respected
- **Automatic Drawing Continuation**: Seamlessly resume drawing when re-entering the canvas while holding down, maintaining the original region

### Technical Stack

This is a Next.js 16 application using the App Router, TypeScript, and Tailwind CSS v4.

Package manager: **pnpm** (`packageManager` is pinned in `package.json`; pnpm-only settings such as `overrides` live in `pnpm-workspace.yaml`, since pnpm 11 no longer reads the `pnpm` field of `package.json`).

```bash
pnpm install
pnpm dev      # next dev --turbopack
pnpm build
pnpm lint
```

## Architecture

### Tech Stack

- **Framework**: Next.js 16 with App Router and Turbopack
- **React**: v19.2, with the React Compiler enabled (`reactCompiler: true`) - prefer it over manual `useMemo`/`useCallback`
- **TypeScript**: Strict mode enabled (target: ES2017)
- **Styling**: Tailwind CSS v4 with PostCSS
- **Look**: shared with Schooltje and Puzzeltjes - colours in `look/colours.ts`, icons in `look/Icon.tsx`

### Project Structure

- `/app` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout
  - `page.tsx` - Home page component with image selection
  - `globals.css` - Global styles with Tailwind v4 and theme configuration
- `/components` - React components
  - `ImageGallery.tsx` - Picture chooser
  - `DrawingScreen.tsx` - Main drawing interface, reflowing between portrait and landscape
  - `Canvas.tsx` - Drawing canvas with region-locked painting logic
  - `OutlineOverlay.tsx` - Overlay that displays the outline image on top of canvas
  - `ColorPicker.tsx` - Color selection component
  - `BrushSettings.tsx` - Brush size and type controls (child-friendly buttons)
  - `LoadingScreen.tsx` / `ErrorScreen.tsx` - Wordless loading and failure states
  - `ErrorBoundary.tsx` - Catches render errors and shows `ErrorScreen`
- `/look` - The style shared with Schooltje and Puzzeltjes
  - `colours.ts` - Every colour (paint colours are in `ColorPicker.tsx`)
  - `Icon.tsx` - The icon set
  - Both are copies: change them in Schooltje (`src/look`), then copy them to the other two apps
- `/lib` - Core utilities and algorithms
  - `layerGeneration.ts` - Generate drawable layers from regions with native clipping
  - `regionDetection.ts` - Region detection using a flat-typed-array flood fill
  - `canvasUtils.ts` - Client-space to image-space coordinate conversion
  - `imageLoader.ts` - Image loading and pixel extraction
  - `processImage.ts` - Image processing pipeline
  - `saveDrawing.ts` - Export the finished artwork (Web Share on iPad, download elsewhere)
  - `sound.ts` - Synthesised drawing sounds (off for now: `SOUND_ON`), and audio unlock on first gesture
  - `color.ts` - Hex to HSL conversion (picks each colour's note)
  - `constants.ts` - Application-wide constants (brush sizes, thresholds, etc.)
- `/assets` - Static assets
  - `/images` - Coloring book outline images, square SVG (and PNG), imported statically in `app/page.tsx`

### Path Aliases

The project uses `@/*` alias pointing to the root directory:

- `@/components` - UI components
- `@/lib` - Utilities and algorithms
- `@/look` - Colours and icons

## Styling Approach

Tailwind CSS v4. The three apps Schooltje, Kleurtje and Puzzeltjes share one style; the rules are in
the `schooltje` repo, `SPEC.md` (LK-3, LK-7, LK-8, HOME-1).

- **Colours**: `look/colours.ts`, and the same ones as theme variables in `app/globals.css`. No other
  colours in the interface.
- **No dark lines** in the interface: flat, rounded shapes. The colouring pictures do have them.
- **Text** is Dutch, also the `aria-label`s.

## UI/UX Design Principles for Children

**Target Audience**: 3-year-old children using iPads and touchscreen devices

### Core Principles

1. **Large Touch Targets**: All interactive elements should be large enough for small fingers to tap accurately (76px, smaller only where the screen is)
2. **Visual-Only Interface**: Avoid text labels - use visual indicators only (icons, colors, shapes, sizes)
3. **Simple Color Coding**: Use color to indicate state (blue is what is chosen)
4. **Immediate Feedback**: Provide clear visual feedback on interaction (scale effects, color changes)
5. **Round Buttons**: Solid circles with a white icon, as in Schooltje and Puzzeltjes; the crayons and the eraser are drawn as the things themselves
6. **Minimal Cognitive Load**: Keep interfaces simple with only essential controls visible
7. **Touch-Optimized**: Use `touch-none` on canvas areas to prevent scrolling/zooming during drawing
8. **Separate Control Groups**: Use space to separate different control types

### Design Patterns

- The drawing screen is as the start screen: a cream page, with the drawing and the tray with paint colours as
  white tiles. Everything on it has the tiles' solid edge below, 8px (`.tile`, `.raised` and `.crayon` in
  `app/globals.css`)
- The paint colours are on the right, everything else on the left. A phone has no room for that: there the
  crayons stand in the tray
- Buttons: a solid circle with a white icon - blue, but green for saving. Eight things to tap on the drawing
  screen besides the colours, on purpose: think twice before adding one
- Grouped by space, no box behind a group: the house; the crayons and the eraser; inside the lines or anywhere;
  undo and save
- The crayons and the eraser are one choice: they stick out from the edge of the screen, the chosen one further.
  The crayons have the paint colour; very light ones get a grey outline (`isPale` in `lib/color.ts`)
- Inside the lines or anywhere is one button that changes with a tap: three shapes, or a squiggle
- Chosen paint colour: a blue ring (the `chosen` class)
- Tiles: white, with a solid edge below and no soft shadow
- Nothing lies on top of the picture; the layout and the sizes are worked out in `.drawing` in `app/globals.css`

## Important Implementation Details

### Apple Pencil and Touch Events

The Canvas component uses a dual event system to ensure reliable input across all devices:

1. **Pointer Events** (primary): Standard cross-device input handling
2. **Touch Events** (fallback): Catches quick Apple Pencil taps that Safari's Pointer API filters out

Key implementation details:
- Both sources are normalised to a small internal `DrawInput` shape rather than
  casting hand-built objects to `PointerEvent`
- **Input-source arbitration**, not debouncing: whichever source fires first
  claims the gesture via `activeInputSourceRef`, and the other is ignored until
  it ends, so a stroke is never drawn twice
- Only the source owning the gesture may end it, so a stray `pointerup` can't
  cut a Touch-owned Pencil stroke short
- Pointer moves are expanded with `getCoalescedEvents()` so fast Pencil strokes
  follow every sample rather than 60 Hz chords
- `requestAnimationFrame` used for non-blocking initial dot rendering

### Canvas Drawing Performance

- **Layer-based architecture**: Each region is its own `<canvas>`, sized to the
  region's bounding box and clipped natively via `source-atop`
- **O(1) region lookup**: `Uint16Array` lookup table for instant region detection
- **Cached bounds**: The container's `DOMRect` is cached for the duration of a
  stroke - reading it per pointer move forces a layout on every sample
- **Non-blocking rendering**: Use `requestAnimationFrame` for drawing operations
- **Global pointer tracking**: Window-level listeners track position only when pointer is over canvas to eliminate edge gaps

### Drawing State Management

- Use refs (not React state) for `activeLayer` to avoid race conditions
- Preserve active layer when leaving/re-entering canvas to maintain region consistency
- Clear active layer only on final pointer up, not on pointer leave
- **Undo snapshots are taken lazily**, per layer, the first time a stroke paints
  into it (`rememberLayerForUndo`), and committed as one entry when the gesture
  ends. Snapshotting every layer up front would cost ~18 MB per entry on a
  300-region picture in free-draw mode.
- The window-level gesture-end listener is what commits the entry when the
  pointer is released *outside* the canvas, where the element's own handlers
  never fire.

## TypeScript Configuration

- Strict mode enabled
- Path alias `@/*` for imports from root
- JSX preserved (handled by Next.js)
- Module resolution: bundler
- Target: ES2017

## ESLint Configuration

Uses Next.js recommended configs:

- `next/core-web-vitals`
- `next/typescript`

Ignores: `node_modules/`, `.next/`, `out/`, `build/`, `next-env.d.ts`

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
