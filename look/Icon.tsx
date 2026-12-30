import type { ReactNode } from 'react'
import { COLOURS } from './colours'

/*
 * LK-8: one set of icons for Schooltje, Kleurtje and Puzzeltjes, in the
 * pictures' style (LK-7). A button is a solid circle in one of BUTTONS'
 * colours with a white icon on it. Copied from Schooltje, where the LK numbers
 * are explained (SPEC.md). `pencil` and `sad` are from Puzzeltjes; from `redo`
 * on, the icons were added here.
 */

const { blue, brown, cream, dark, 'deep-blue': deepBlue, pale, pink, white, yellow } = COLOURS

/** A shape's line is in its own colour: it rounds the corners. On a 48 grid. */
const CORNER = 4
const flat = (colour: string) => ({ fill: colour, stroke: colour })

const points = (ps: [number, number][]) => ps.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
/** A point at a clockwise angle from the top, round (24, cy). */
const round = (angle: number, r: number, cy = 24): [number, number] => [24 + r * Math.sin(angle), cy - r * Math.cos(angle)]

const STAR = points(Array.from({ length: 10 }, (_, i) => round((i * Math.PI) / 5, i % 2 ? 10.5 : 19.5, 25.5)))

/** Eight teeth round a wheel, as one outline. */
const GEAR = points(
  Array.from({ length: 8 }, (_, i) =>
    ([[-0.27, 14.5], [-0.17, 20], [0.17, 20], [0.27, 14.5]] as const).map(([da, r]) => round((i * Math.PI) / 4 + da, r)),
  ).flat(),
)

/** A hole in the icon: the colour of the button it stands on, which sets it as its text colour. */
const HOLE = 'currentColor'

const HEART = 'M24 42C10 31 5 24 5 16A9.5 9.5 0 0 1 24 13A9.5 9.5 0 0 1 43 16C43 24 38 31 24 42Z'

const DRAWN = {
  house: (
    <>
      <path d="M10 21V42H38V21" {...flat(white)} />
      {/* As a hole: it stands on the blue button. */}
      <path d="M19 42V34A5 5 0 0 1 29 34V42Z" fill={deepBlue} />
      <path d="M5 23L24 6L43 23Z" {...flat(white)} />
    </>
  ),
  gear: (
    <>
      <polygon points={GEAR} {...flat(blue)} />
      {/* As a hole: it stands on cream. */}
      <circle cx={24} cy={24} r={5.5} fill={cream} />
    </>
  ),
  star: <polygon points={STAR} {...flat(yellow)} />,
  'star-empty': <polygon points={STAR} {...flat(pale)} />,
  back: <path d="M39 24H10M21 12L9 24L21 36" stroke={white} strokeWidth={9} />,
  sound: (
    <>
      <path d="M5 18H13L25 8V40L13 30H5Z" {...flat(white)} />
      <path d="M33 18Q37 24 33 30M39 11Q47 24 39 37" stroke={white} strokeWidth={5} />
    </>
  ),
  undo: <path d="M10 16H27A12 12 0 0 1 27 40H18M18 8L10 16L18 24" stroke={white} strokeWidth={9} />,
  pencil: (
    <g transform="rotate(45 24 24)">
      <path d="M18 34L24 45L30 34Z" {...flat(brown)} />
      <path d="M18 12H30V34H18Z" {...flat(yellow)} />
      <path d="M18 5H30V10H18Z" {...flat(pink)} />
    </g>
  ),
  sad: (
    <>
      <circle cx={24} cy={24} r={20} fill={yellow} />
      <path d="M17 19V20M31 19V20M16 34Q24 27 32 34" stroke={dark} />
    </>
  ),
  redo: <path d="M38 16H21A12 12 0 0 0 21 40H30M30 8L38 16L30 24" stroke={white} strokeWidth={9} />,
  'sound-off': (
    <>
      <path d="M5 18H13L25 8V40L13 30H5Z" {...flat(white)} />
      <path d="M33 19L43 29M43 19L33 29" stroke={white} strokeWidth={5} />
    </>
  ),
  bin: (
    <>
      <path d="M19 9V6H29V9" stroke={white} strokeWidth={5} />
      <path d="M11 19H37L34 42H14Z" {...flat(white)} />
      <path d="M8 12H40" stroke={white} strokeWidth={6} />
      <path d="M20 25V36M28 25V36" stroke={HOLE} />
    </>
  ),
  save: (
    <>
      <rect x={4} y={6} width={35} height={29} rx={3} {...flat(white)} />
      <circle cx={13} cy={15} r={4} fill={HOLE} />
      <path d="M8 32L18 22L25 29L31 23" stroke={HOLE} />
      <circle cx={35} cy={34} r={14} fill={HOLE} />
      <path d="M35 25V42M27 35L35 43L43 35" stroke={white} strokeWidth={6} />
    </>
  ),
  eraser: (
    <g transform="rotate(-45 24 24)">
      <path d="M5 15H43V33H5Z" {...flat(white)} />
      <path d="M20 12V36" stroke={HOLE} />
      <path d="M8 18H17V30H8Z" fill={HOLE} />
    </g>
  ),
  inside: (
    <>
      <path d={HEART} stroke={white} strokeWidth={5} />
      <path d={HEART} fill={white} transform="translate(7.4 7.6) scale(0.69)" />
    </>
  ),
  outside: (
    <>
      <path d={HEART} stroke={white} strokeWidth={5} />
      <path d="M1 23L31 9L12 28L47 17L20 35L40 31" stroke={HOLE} strokeWidth={11} />
      <path d="M1 23L31 9L12 28L47 17L20 35L40 31" stroke={white} strokeWidth={5} />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof DRAWN
export const ICONS = Object.keys(DRAWN) as IconName[]

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" strokeWidth={CORNER} strokeLinecap="round" strokeLinejoin="round">
      {DRAWN[name]}
    </svg>
  )
}
