"use client"

import { BRUSH_SIZES } from "@/lib/constants"
import { Icon } from "@/look/Icon"

export type BrushType = "solid" | "soft"
export type BrushSize = "small" | "medium" | "large"

interface BrushSettingsProps {
  size: BrushSize
  onSizeChange: (size: BrushSize) => void
  brushType: BrushType
  onBrushTypeChange: (type: BrushType) => void
  isEraser: boolean
  onEraserChange: (value: boolean) => void
  stayWithinLines: boolean
  onStayWithinLinesChange: (value: boolean) => void
}

/**
 * One setting: a neutral round button, with a blue ring when it is chosen.
 * `selected` is both the visual state and the accessible state.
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
      className={`grid place-items-center shrink-0 size-(--option) rounded-full bg-current text-setting ${selected ? "chosen" : ""}`}
    >
      {children}
    </button>
  )
}

/** Options that belong together. */
function Group({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-4 landscape:flex-col">{children}</div>
}

/** The dot on a brush-size / brush-type button; `size` is its share of the button. */
function Dot({ size, soft }: { size: `${number}%`; soft?: boolean }) {
  return (
    <span
      className={`aspect-square rounded-full bg-white ${soft ? "blur-[5px]" : ""}`}
      style={{ width: size }}
    />
  )
}

const SIZE_OPTIONS: { value: BrushSize; dot: `${number}%`; label: string }[] = [
  { value: "small", dot: "17%", label: "Klein penseel" },
  { value: "medium", dot: "30%", label: "Gewoon penseel" },
  { value: "large", dot: "50%", label: "Groot penseel" },
]

export default function BrushSettings({
  size,
  onSizeChange,
  brushType,
  onBrushTypeChange,
  isEraser,
  onEraserChange,
  stayWithinLines,
  onStayWithinLinesChange,
}: BrushSettingsProps) {
  return (
    <div className="flex shrink-0 justify-between portrait:order-3 portrait:px-1 portrait:pt-1 landscape:flex-col landscape:py-1">
      <Group>
        {SIZE_OPTIONS.map(({ value, dot, label }) => (
          <Option
            key={value}
            selected={size === value}
            onClick={() => onSizeChange(value)}
            label={label}
          >
            <Dot size={dot} />
          </Option>
        ))}
      </Group>

      {/* What the finger does: one of the three is chosen. */}
      <Group>
        <Option
          selected={brushType === "solid" && !isEraser}
          onClick={() => onBrushTypeChange("solid")}
          label="Dekkend penseel"
        >
          <Dot size="42%" />
        </Option>
        <Option
          selected={brushType === "soft" && !isEraser}
          onClick={() => onBrushTypeChange("soft")}
          label="Zacht penseel"
        >
          <Dot size="47%" soft />
        </Option>
        <Option
          selected={isEraser}
          onClick={() => onEraserChange(!isEraser)}
          label="Gum"
        >
          <Icon name="eraser" className="w-[62%]" />
        </Option>
      </Group>

      <Group>
        <Option
          selected={stayWithinLines}
          onClick={() => onStayWithinLinesChange(true)}
          label="Binnen de lijntjes"
        >
          <Icon name="inside" className="w-[62%]" />
        </Option>
        <Option
          selected={!stayWithinLines}
          onClick={() => onStayWithinLinesChange(false)}
          label="Overal tekenen"
        >
          <Icon name="outside" className="w-[62%]" />
        </Option>
      </Group>
    </div>
  )
}

// Export helper to convert BrushSize to pixel value
export function getBrushSizePixels(size: BrushSize): number {
  return BRUSH_SIZES[size]
}
