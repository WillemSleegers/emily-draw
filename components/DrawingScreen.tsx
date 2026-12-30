"use client"

import { useState, useMemo, useRef, useSyncExternalStore } from "react"
import Canvas, { type CanvasRef } from "@/components/Canvas"
import OutlineOverlay from "@/components/OutlineOverlay"
import ColorPicker from "@/components/ColorPicker"
import BrushSettings, {
  type BrushType,
  type BrushSize,
  getBrushSizePixels,
} from "@/components/BrushSettings"
import { ProcessedImageData } from "@/lib/processImage"
import { generateLayers, createLayerLookupTable } from "@/lib/layerGeneration"
import { saveDrawing } from "@/lib/saveDrawing"
import {
  isMuted,
  setMuted,
  subscribeMuted,
  playColorNote,
  playUiSound,
} from "@/lib/sound"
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
  className = "",
}: {
  icon: IconName
  color: string
  label: string
  onClick: () => void
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`grid place-items-center shrink-0 size-(--tool) rounded-full bg-current ${color} ${className}`}
    >
      <Icon name={icon} className="w-[62%]" />
    </button>
  )
}

export default function DrawingScreen({ data, onBack }: DrawingScreenProps) {
  const [fillColor, setFillColor] = useState("#FF0000")
  const [brushSize, setBrushSize] = useState<BrushSize>("medium")
  const [brushType, setBrushType] = useState<BrushType>("solid")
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

  // Ref to access Canvas undo/redo methods
  const canvasRef = useRef<CanvasRef>(null)

  // Track undo/redo availability in state to trigger re-renders
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)

  const muted = useSyncExternalStore(subscribeMuted, isMuted, () => false)

  const handleSave = () => {
    const canvas = canvasRef.current?.saveToCanvas(outlineImage || undefined)
    if (!canvas) return
    playUiSound("save")
    void saveDrawing(canvas)
  }

  // Choosing a colour or a brush type only makes sense for painting, so it
  // also puts the eraser down - a child who left the eraser on and taps a
  // colour expects to colour, not to keep rubbing out. Brush size is left
  // alone: the eraser uses it too.
  const handleColorChange = (color: string) => {
    setFillColor(color)
    setIsEraser(false)
    playColorNote(color)
  }

  const handleBrushTypeChange = (type: BrushType) => {
    setBrushType(type)
    setIsEraser(false)
  }

  const toggleMuted = () => {
    setMuted(!muted)
    if (muted) playUiSound("unmute") // just switched on: confirm it audibly
  }

  // Callback from Canvas when drawing state changes
  const handleHistoryChange = () => {
    setCanUndo(canvasRef.current?.canUndo() ?? false)
    setCanRedo(canvasRef.current?.canRedo() ?? false)
  }

  return (
    <div className="drawing flex portrait:flex-col landscape:justify-center gap-3.5 h-full w-full p-3.5 bg-white touch-none">
      {/* The house stands apart from the rest, so it isn't tapped by accident:
          it drops the drawing. */}
      <div className="flex shrink-0 gap-3.5 landscape:flex-col">
        <ToolButton
          icon="house"
          color="text-deep-blue"
          label="Terug naar de platen"
          onClick={onBack}
          className="portrait:mr-auto landscape:mb-auto"
        />
        <ToolButton
          icon="undo"
          color="text-deep-pink"
          label="Ongedaan maken"
          onClick={() => {
            canvasRef.current?.undo()
            playUiSound("undo")
          }}
          disabled={!canUndo}
        />
        <ToolButton
          icon="redo"
          color="text-deep-pink"
          label="Opnieuw doen"
          onClick={() => {
            canvasRef.current?.redo()
            playUiSound("redo")
          }}
          disabled={!canRedo}
        />
        <ToolButton
          icon="bin"
          color="text-red"
          label="Alles wissen"
          onClick={() => {
            canvasRef.current?.clear()
            setIsEraser(false) // nothing left to erase
            playUiSound("clear")
          }}
        />
        <ToolButton
          icon="save"
          color="text-deep-green"
          label="Tekening bewaren"
          onClick={handleSave}
        />
        <ToolButton
          icon={muted ? "sound-off" : "sound"}
          color="text-setting"
          label={muted ? "Geluid aan" : "Geluid uit"}
          onClick={toggleMuted}
        />
      </div>

      <BrushSettings
        size={brushSize}
        onSizeChange={setBrushSize}
        brushType={brushType}
        onBrushTypeChange={handleBrushTypeChange}
        isEraser={isEraser}
        onEraserChange={setIsEraser}
        stayWithinLines={stayWithinLines}
        onStayWithinLinesChange={setStayWithinLines}
      />

      {/* The picture: as large as fits in what the buttons leave free. Nothing
          may lie on top of it. */}
      <div className="@container-size grid place-items-center shrink aspect-square portrait:order-2 portrait:w-full portrait:min-h-0 landscape:h-full landscape:min-w-0">
        <div
          className="relative w-[min(100cqw,100cqh)] border-5 border-edge rounded-[28px] overflow-hidden"
          style={{ aspectRatio: `${canvasWidth} / ${canvasHeight}` }}
        >
          <Canvas
            ref={canvasRef}
            layers={layers}
            lookupTable={lookupTable}
            fillColor={fillColor}
            brushSize={getBrushSizePixels(brushSize)}
            brushType={brushType}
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

      <ColorPicker selectedColor={fillColor} onColorChange={handleColorChange} />
    </div>
  )
}
