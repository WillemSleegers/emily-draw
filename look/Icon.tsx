import type { ReactNode } from 'react'
import { COLOURS } from './colours'

/*
 * LK-8: one set of icons for Schooltje, Kleurtje and Puzzeltjes, in the
 * pictures' style (LK-7). A button is a solid circle in one of BUTTONS'
 * colours with a white icon on it. The same file is in all three apps: change it
 * here in Schooltje and copy it.
 */

const { blue, brown, dark, 'deep-blue': deepBlue, orange, pale, pink, white, yellow } = COLOURS

/** A shape's line is in its own colour: it rounds the corners. On a 48 grid. */
const CORNER = 4
export const flat = (colour: string) => ({ fill: colour, stroke: colour })

const points = (ps: [number, number][]) => ps.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
/** A point at a clockwise angle from the top, round (24, cy). */
const round = (angle: number, r: number, cy = 24): [number, number] => [24 + r * Math.sin(angle), cy - r * Math.cos(angle)]

const STAR = points(Array.from({ length: 10 }, (_, i) => round((i * Math.PI) / 5, i % 2 ? 10.5 : 19.5, 25.5)))

/** A hole in the icon: the colour of the button it stands on, which sets it as its text colour. */
const HOLE = 'currentColor'

/** A puzzle piece, drawn on a 256 grid (Phosphor, as the app's icon). */
const PIECE = 'M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16Z'
const PIECE_FIT = 'translate(2.5 3) scale(0.17)'

const DRAWN = {
  house: (
    <>
      <path d="M10 21V42H38V21" {...flat(white)} />
      {/* As a hole: it stands on the blue button. */}
      <path d="M19 42V34A5 5 0 0 1 29 34V42Z" fill={deepBlue} />
      <path d="M5 23L24 6L43 23Z" {...flat(white)} />
    </>
  ),
  plus: <path d="M24 9V39M9 24H39" stroke={white} strokeWidth={9} />,
  check: <path d="M9 26L20 37L40 12" stroke={white} strokeWidth={9} />,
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
      <path d="M24 5L35 22H13Z" {...flat(white)} />
      <path d="M6 30H20V44H6Z" {...flat(white)} />
      <circle cx={36} cy={37} r={9} fill={white} />
    </>
  ),
  outside: <path d="M5 31C7 9 21 8 21 24S32 41 34 25S42 10 44 24" stroke={white} strokeWidth={6.5} />,
  hint: (
    <>
      <path d="M20 42H28" stroke={white} strokeWidth={6} />
      <path d="M18 32C18 27.5 11 25 11 17A13 13 0 0 1 37 17C37 25 30 27.5 30 32Z" {...flat(white)} />
    </>
  ),
  shuffle: (
    <path
      d="M6 34H11C22 34 25 14 36 14H41M34 7L41 14L34 21M6 14H11C22 14 25 34 36 34H41M34 27L41 34L34 41"
      stroke={white}
      strokeWidth={6.5}
    />
  ),
  picture: (
    <>
      <rect x={6} y={9} width={36} height={30} rx={3} stroke={white} strokeWidth={5} />
      <circle cx={16} cy={19} r={3.5} fill={white} />
      <path d="M10 36V34L18 27L25 32L32 24L38 30V36Z" {...flat(white)} strokeWidth={2} />
    </>
  ),
  outlines: <path d={PIECE} transform={PIECE_FIT} stroke={white} strokeWidth={26} strokeDasharray="22 40" />,
  piece: <path d={PIECE} transform={PIECE_FIT} {...flat(orange)} strokeWidth={16} />,
  edit: (
    <g transform="rotate(45 24 24)">
      <path d="M18 4H30V6H18Z" {...flat(white)} />
      <path d="M18 14H30V33L24 44L18 33Z" {...flat(white)} />
    </g>
  ),
  play: <path d="M15 9L39 24L15 39Z" {...flat(white)} strokeWidth={7} />,
  cross: <path d="M12 12L36 36M36 12L12 36" stroke={white} strokeWidth={9} />,
  gear: (
    <>
      <path d="M24 5V43M5 24H43M10.6 10.6L37.4 37.4M37.4 10.6L10.6 37.4" stroke={white} strokeWidth={7.5} />
      <circle cx={24} cy={24} r={13} fill={white} />
      <circle cx={24} cy={24} r={6} fill={HOLE} />
    </>
  ),
  // Not on a button, so in the pictures' colours.
  pencil: (
    <g transform="rotate(45 24 24)">
      <path d="M18 34L24 45L30 34Z" {...flat(brown)} />
      <path d="M18 12H30V34H18Z" {...flat(yellow)} />
      <path d="M18 5H30V10H18Z" {...flat(pink)} />
    </g>
  ),
  camera: (
    <>
      <path d="M17 13L20 8H28L31 13Z" {...flat(pink)} />
      <rect x={5} y={14} width={38} height={26} rx={4} {...flat(pink)} />
      <circle cx={24} cy={27} r={9.5} fill={white} />
      <circle cx={24} cy={27} r={5.5} fill={blue} />
    </>
  ),
  sad: (
    <>
      <circle cx={24} cy={24} r={20} fill={yellow} />
      <path d="M17 19V20M31 19V20M16 34Q24 27 32 34" stroke={dark} />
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
