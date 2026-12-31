"use client"

import { useState, useMemo, useRef } from "react"
import Canvas, { type CanvasRef } from "@/components/Canvas"
import OutlineOverlay from "@/components/OutlineOverlay"
import ColorPicker from "@/components/ColorPicker"
import BrushSettings, { type BrushSize } from "@/components/BrushSettings"
import { BRUSH_SIZES, ERASER_SIZE } from "@/lib/constants"
import { ProcessedImageData } from "@/lib/processImage"
import { generateLayers, createLayerLookupTable } from "@/lib/layerGeneration"
import { saveDrawing } from "@/lib/saveDrawing"
import { playColorNote, playUiSound } from "@/lib/sound"
import { Icon, type IconName } from "@/look/Icon"

interface DrawingScreenProps {
  data: ProcessedImageData
  onBack: () => void
}

/**
 * One round button: solid, with a white icon (LK-8 in Schooltje's SPEC.md).
 * The colour is set as text colour too, for the holes in the icon.
 */
function ToolButton({
  icon,
  color,
  label,
  onClick,
  disabled,
}: {
  icon: IconName
  color: string
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`grid place-items-center shrink-0 size-19 rounded-full bg-current ${color}`}
    >
      <Icon name={icon} className="w-[62%]" />
    </button>
  )
}

export default function DrawingScreen({ data, onBack }: DrawingScreenProps) {
  const [fillColor, setFillColor] = useState("#FF0000")
  const [brushSize, setBrushSize] = useState<BrushSize>("medium")
  const [isEraser, setIsEraser] = useState(false)
  const [stayWithinLines, setStayWithinLines] = useState(true)
  const { regionMap, outlineImage } = data

  // Canvas dimensions come from the source image, not a hardcoded constant, so
  // a non-1000px asset lines up instead of silently misaligning.
  const { width: canvasWidth, height: canvasHeight } = regionMap

  // Kept as an explicit useMemo despite the React Compiler: these canvases hold
  // the child's drawing, so they must be created once per picture, not merely
  // "usually" cached.
  const layers = useMemo(() => generateLayers(regionMap), [regionMap])

  // Create O(1) lookup table for fast layer-at-point queries (memoized)
  const lookupTable = useMemo(
    () => createLayerLookupTable(layers, canvasWidth, canvasHeight),
    [layers, canvasWidth, canvasHeight]
  )

  // Ref to access Canvas undo and save
  const canvasRef = useRef<CanvasRef>(null)

  // Track undo availability in state to trigger re-renders
  const [canUndo, setCanUndo] = useState(false)

  const handleSave = () => {
    const canvas = canvasRef.current?.saveToCanvas(outlineImage || undefined)
    if (!canvas) return
    playUiSound("save")
    void saveDrawing(canvas)
  }

  // Choosing a colour or a brush also puts the eraser down - a child who left
  // the eraser on and taps a colour expects to colour, not to keep rubbing out.
  const handleColorChange = (color: string) => {
    setFillColor(color)
    setIsEraser(false)
    playColorNote(color)
  }

  const handleSizeChange = (size: BrushSize) => {
    setBrushSize(size)
    setIsEraser(false)
  }

  const handleHistoryChange = () => {
    setCanUndo(canvasRef.current?.canUndo() ?? false)
  }

  return (
    <div className="drawing flex portrait:flex-col landscape:justify-center portrait:justify-between gap-3.5 h-full w-full p-4 bg-white touch-none">
      {/* The house stands apart, so it isn't tapped by accident: it drops the drawing. */}
      <div className="flex shrink-0 justify-between landscape:flex-col">
        <ToolButton
          icon="house"
          color="text-deep-blue"
          label="Terug naar de platen"
          onClick={onBack}
        />
        <div className="flex gap-3.5 landscape:flex-col">
          <ToolButton
            icon="undo"
            color="text-deep-blue"
            label="Ongedaan maken"
            onClick={() => {
              canvasRef.current?.undo()
              playUiSound("undo")
            }}
            disabled={!canUndo}
          />
          <ToolButton
            icon="save"
            color="text-deep-green"
            label="Tekening bewaren"
            onClick={handleSave}
          />
        </div>
      </div>

      {/* The picture: as large as fits in what the buttons leave free. Nothing
          may lie on top of it. */}
      <div className="@container-size grid place-items-center shrink aspect-square portrait:w-full portrait:min-h-0 landscape:h-full landscape:min-w-0">
        <div
          className="relative w-[min(100cqw,100cqh)] border-5 border-cream rounded-[28px] overflow-hidden"
          style={{ aspectRatio: `${canvasWidth} / ${canvasHeight}` }}
        >
          <Canvas
            ref={canvasRef}
            layers={layers}
            lookupTable={lookupTable}
            fillColor={fillColor}
            brushSize={isEraser ? ERASER_SIZE : BRUSH_SIZES[brushSize]}
            isEraser={isEraser}
            stayWithinLines={stayWithinLines}
            onHistoryChange={handleHistoryChange}
          />
          {outlineImage && (
            <OutlineOverlay
              outlineImage={outlineImage}
              width={canvasWidth}
              height={canvasHeight}
            />
          )}
        </div>
      </div>

      {/* All you paint with, together. */}
      <div className="flex shrink-0 gap-3.5 portrait:flex-col landscape:h-full landscape:min-h-0">
        <BrushSettings
          size={brushSize}
          onSizeChange={handleSizeChange}
          isEraser={isEraser}
          onEraser={() => setIsEraser(true)}
          stayWithinLines={stayWithinLines}
          onStayWithinLinesChange={setStayWithinLines}
        />
        <ColorPicker selectedColor={fillColor} onColorChange={handleColorChange} />
      </div>
    </div>
  )
}
