import { Icon } from "@/look/Icon"

/**
 * The "something went wrong" screen. Hardly any words on purpose - a
 * three-year-old can't read an error message, but they can tap the big house.
 */
export default function ErrorScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-12 h-full w-full p-8 bg-cream">
      <Icon name="sad" className="size-48" />
      <h1 className="text-6xl font-extrabold">Oeps!</h1>
      <button
        onClick={onReset}
        aria-label="Terug naar de platen"
        className="grid place-items-center size-32 rounded-full bg-current text-deep-blue"
      >
        <Icon name="house" className="w-[62%]" />
      </button>
    </div>
  )
}
