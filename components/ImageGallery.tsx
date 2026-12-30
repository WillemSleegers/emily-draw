import Image, { StaticImageData } from "next/image"
import { FESTIVE } from "@/look/colours"

interface ImageOption {
  id: number
  name: string
  src: StaticImageData | string
}

interface ImageGroup {
  name: string
  images: ImageOption[]
}

interface ImageGalleryProps {
  groups: ImageGroup[]
  onSelect: (image: ImageOption) => void
}

export default function ImageGallery({ groups, onSelect }: ImageGalleryProps) {
  return (
    <div className="h-full overflow-y-auto px-6 pt-6 pb-10 bg-cream">
      <h1
        aria-label="Kleurtje"
        className="title text-center text-[clamp(36px,10vw,92px)] font-extrabold tracking-[2px] leading-[1.1]"
      >
        {[..."Kleurtje"].map((letter, index) => (
          <span key={index} style={{ color: FESTIVE[index % FESTIVE.length] }}>
            {letter}
          </span>
        ))}
      </h1>

      {groups.map((group) => (
        <section key={group.name} className="mt-11">
          <h2 className="mb-4 ml-1.5 text-3xl font-extrabold">{group.name}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(210px,calc(50%-10px)),1fr))] gap-x-5 gap-y-7">
            {group.images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => onSelect(image)}
                aria-label={image.name}
                className="aspect-square p-3.5 rounded-[36px] bg-white shadow-[0_8px_0_var(--color-edge)]"
              >
                <Image
                  src={image.src}
                  alt=""
                  width={200}
                  height={200}
                  priority={index === 0}
                  className="size-full rounded-[22px] object-contain"
                />
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
