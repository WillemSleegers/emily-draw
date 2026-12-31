"use client"

import type { BRUSH_SIZES } from "@/lib/constants"
import { Icon } from "@/look/Icon"

export type BrushSize = keyof typeof BRUSH_SIZES

interface BrushSettingsProps {
  size: BrushSize
  /** Also puts the eraser down. */
  onSizeChange: (size: BrushSize) => void
  isEraser: boolean
  onEraser: () => void
  stayWithinLines: boolean
  onStayWithinLinesChange: (value: boolean) => void
}

const BUTTON = "grid place-items-center shrink-0 size-(--option) rounded-full bg-current"

/**
 * One of the four things to draw with: solid blue when it is chosen, else cream with a blue
 * icon. The text colour is the button's, for the holes in the icon.
 */
function Option({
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
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={selected}
      className={`${BUTTON} ${selected ? "text-deep-blue" : "idle text-cream"}`}
    >
      {children}
    </button>
  )
}

const SIZES: { value: BrushSize; dot: string; label: string }[] = [
  { value: "small", dot: "w-[17%]", label: "Klein penseel" },
  { value: "medium", dot: "w-[32%]", label: "Gewoon penseel" },
  { value: "large", dot: "w-[50%]", label: "Groot penseel" },
]

/** One choice, a brush or the eraser, and apart from it a button for inside the lines or anywhere: a tap changes it. */
export default function BrushSettings({
  size,
  onSizeChange,
  isEraser,
  onEraser,
  stayWithinLines,
  onStayWithinLinesChange,
}: BrushSettingsProps) {
  return (
    <div className="flex shrink-0 justify-between landscape:flex-col">
      <div className="flex gap-3.5 landscape:flex-col">
        {SIZES.map(({ value, dot, label }) => {
          const selected = value === size && !isEraser
          return (
            <Option key={value} selected={selected} onClick={() => onSizeChange(value)} label={label}>
              <span className={`${dot} aspect-square rounded-full ${selected ? "bg-white" : "bg-deep-blue"}`} />
            </Option>
          )
        })}
        <Option selected={isEraser} onClick={onEraser} label="Gum">
          <Icon name="eraser" className="w-[62%]" />
        </Option>
      </div>

      <button
        onClick={() => onStayWithinLinesChange(!stayWithinLines)}
        aria-label={stayWithinLines ? "Binnen de lijntjes" : "Overal tekenen"}
        className={`${BUTTON} text-deep-blue`}
      >
        <Icon name={stayWithinLines ? "inside" : "outside"} className="w-[62%]" />
      </button>
    </div>
  )
}
