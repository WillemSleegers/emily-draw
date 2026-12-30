import { Icon } from "@/look/Icon"

export default function LoadingScreen() {
  return (
    <div
      role="status"
      aria-label="Laden"
      className="h-full grid place-items-center bg-white"
    >
      <Icon name="pencil" className="scribble size-36" />
    </div>
  )
}
