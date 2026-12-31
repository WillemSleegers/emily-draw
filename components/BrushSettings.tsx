"use client"

import type { BRUSH_SIZES } from "@/lib/constants"
import { isPale } from "@/lib/color"
import { COLOURS } from "@/look/colours"
import { Icon } from "@/look/Icon"

export type BrushSize = keyof typeof BRUSH_SIZES

interface BrushSettingsProps {
  size: BrushSize
  /** Also puts the eraser down. */
  onSizeChange: (size: BrushSize) => void
  /** The crayons have the paint colour. */
  color: string
  isEraser: boolean
  onEraser: () => void
  stayWithinLines: boolean
  onStayWithinLinesChange: (value: boolean) => void
}

/** One of the four things to draw with. The chosen one sticks out further (`.crayon` in app/globals.css). */
function Tool({
  selected,
  onClick,
  label,
  children,
}: {
  selected: boolean
  onClick: () => void
  label: string
  children: React.ReactNode
}) {
  return (
    <button onClick={onClick} aria-label={label} aria-pressed={selected} className="crayon">
      <svg viewBox="0 0 240 68" aria-hidden="true">
        {children}
      </svg>
    </button>
  )
}

/** A crayon lying with its point to the right, at x = 240: lighter paper and a bright point, no more. */
function Crayon({ thickness, color }: { thickness: number; color: string }) {
  const top = 34 - thickness / 2
  const shoulder = 224 - thickness * 0.34
  // A crayon as light as the page needs an outline.
  const outline = isPale(color) ? COLOURS.line : color
  return (
    <>
      <path
        d={`M${shoulder - 4} ${34 - thickness * 0.33}L236 ${34 - thickness * 0.13}V${34 + thickness * 0.13}L${shoulder - 4} ${34 + thickness * 0.33}Z`}
        fill={color}
        stroke={outline}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <rect
        x={-10}
        y={top + 1.5}
        width={shoulder + 10}
        height={thickness - 3}
        rx={Math.min(8, thickness * 0.2)}
        fill={color}
        stroke={outline}
        strokeWidth={3}
      />
      <rect x={-10} y={top} width={shoulder - 4} height={thickness} fill={COLOURS.white} opacity={0.35} />
    </>
  )
}

const SIZES: { value: BrushSize; thickness: number; label: string }[] = [
  { value: "small", thickness: 22, label: "Klein penseel" },
  { value: "medium", thickness: 38, label: "Gewoon penseel" },
  { value: "large", thickness: 58, label: "Groot penseel" },
]

/** One choice, a crayon or the eraser, and apart from it a button for inside the lines or anywhere: a tap changes it. */
export default function BrushSettings({
  size,
  onSizeChange,
  color,
  isEraser,
  onEraser,
  stayWithinLines,
  onStayWithinLinesChange,
}: BrushSettingsProps) {
  return (
    <>
      <div className="brushes">
        {SIZES.map(({ value, thickness, label }) => (
          <Tool key={value} selected={value === size && !isEraser} onClick={() => onSizeChange(value)} label={label}>
            <Crayon thickness={thickness} color={color} />
          </Tool>
        ))}
        <Tool selected={isEraser} onClick={onEraser} label="Gum">
          <rect x={100} y={10} width={140} height={48} rx={14} fill={COLOURS.pink} />
          <path d="M-10 10H206V58H-10Z" fill={COLOURS["deep-blue"]} />
        </Tool>
      </div>

      <button
        onClick={() => onStayWithinLinesChange(!stayWithinLines)}
        aria-label={stayWithinLines ? "Binnen de lijntjes" : "Overal tekenen"}
        className="lines grid place-items-center shrink-0 size-(--option) rounded-full bg-current raised text-deep-blue"
      >
        <Icon name={stayWithinLines ? "inside" : "outside"} className="w-[62%]" />
      </button>
    </>
  )
}
