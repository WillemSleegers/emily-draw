"use client"

import { hexToHsl } from "@/lib/color"

interface ColorPickerProps {
  selectedColor: string
  onColorChange: (color: string) => void
}

const COLORS = [
  // Reds (light to dark)
  { name: "Lichtroze", value: "#FFB6C1" },
  { name: "Roze", value: "#FF4081" },
  { name: "Zuurstokroze", value: "#FF69B4" },
  { name: "Felroze", value: "#FF1493" },
  { name: "Rood", value: "#FF0000" },
  { name: "Donkerrood", value: "#C62828" },

  // Oranges (light to dark)
  { name: "Perzik", value: "#FFDAB9" },
  { name: "Lichtoranje", value: "#FFB347" },
  { name: "Koraal", value: "#FF7F50" },
  { name: "Oranje", value: "#FF8C00" },
  { name: "Donkeroranje", value: "#FF6347" },

  // Yellows (light to dark)
  { name: "Crème", value: "#FFFACD" },
  { name: "Citroengeel", value: "#FFF44F" },
  { name: "Lichtgeel", value: "#FFEB3B" },
  { name: "Geel", value: "#FFD700" },
  { name: "Goud", value: "#DAA520" },

  // Greens (light to dark)
  { name: "Mint", value: "#98FF98" },
  { name: "Lichtgroen", value: "#90EE90" },
  { name: "Limoengroen", value: "#32CD32" },
  { name: "Groen", value: "#00C853" },
  { name: "Bosgroen", value: "#228B22" },
  { name: "Donkergroen", value: "#2E7D32" },

  // Blues (light to dark)
  { name: "Lichtblauw", value: "#87CEEB" },
  { name: "Hemelsblauw", value: "#87CEFA" },
  { name: "Blauw", value: "#2196F3" },
  { name: "Blauwgroen", value: "#008080" },
  { name: "Donkerblauw", value: "#1565C0" },
  { name: "Marineblauw", value: "#000080" },

  // Purples (light to dark)
  { name: "Lavendel", value: "#E6E6FA" },
  { name: "Lichtpaars", value: "#E1BEE7" },
  { name: "Violet", value: "#EE82EE" },
  { name: "Paars", value: "#9C27B0" },
  { name: "Donkerpaars", value: "#6A1B9A" },

  // Browns (light to dark)
  { name: "Beige", value: "#F5F5DC" },
  { name: "Zand", value: "#D2B48C" },
  { name: "Lichtbruin", value: "#A1887F" },
  { name: "Bruin", value: "#795548" },
  { name: "Donkerbruin", value: "#5D4037" },

  // Neutrals (light to dark)
  { name: "Wit", value: "#FFFFFF" },
  { name: "Lichtgrijs", value: "#E0E0E0" },
  { name: "Grijs", value: "#9E9E9E" },
  { name: "Donkergrijs", value: "#616161" },
  { name: "Zwart", value: "#000000" },
]

/** So light that it would vanish on the white page. */
const isPale = (color: string) => hexToHsl(color).l >= 0.9

/** One row of colours (portrait) or one column (landscape), which scrolls. */
export default function ColorPicker({
  selectedColor,
  onColorChange,
}: ColorPickerProps) {
  return (
    // A cream tray, as the target's box in Schooltje and the board in Puzzeltjes, with the
    // drawing's corners. With this gap a colour is cut off at the end: there are more.
    <div className="flex gap-3 shrink-0 p-4 rounded-[28px] bg-cream portrait:overflow-x-auto landscape:flex-col landscape:overflow-y-auto">
      {COLORS.map((color) => {
        const isSelected = selectedColor === color.value
        return (
          <button
            key={color.name}
            onClick={() => onColorChange(color.value)}
            aria-label={color.name}
            aria-pressed={isSelected}
            className={`shrink-0 size-16 rounded-full ${isPale(color.value) ? "inset-ring-3 inset-ring-pale" : ""} ${isSelected ? "chosen" : ""}`}
            style={{ backgroundColor: color.value }}
          />
        )
      })}
    </div>
  )
}
