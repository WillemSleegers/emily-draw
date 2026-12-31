import Image, { StaticImageData } from "next/image"
import { FESTIVE } from "@/look/colours"

interface ImageOption {
  id: number
  name: string
  src: StaticImageData | string
}

interface ImageGalleryProps {
  images: ImageOption[]
  onSelect: (image: ImageOption) => void
}

export default function ImageGallery({ images, onSelect }: ImageGalleryProps) {
  return (
    <div className="gallery h-full overflow-y-auto px-6 pt-[max(24px,env(safe-area-inset-top))] pb-10 bg-cream">
      <h1
        aria-label="Kleurtje"
        className="title text-center text-[clamp(36px,11.1vw,92px)] font-extrabold tracking-[2px] leading-[1.1]"
      >
        {[..."Kleurtje"].map((letter, index) => (
          <span key={index} style={{ color: FESTIVE[index % FESTIVE.length] }}>
            {letter}
          </span>
        ))}
      </h1>

      <div className="mt-10 grid grid-cols-[repeat(auto-fill,min(220px,calc(50%-10px)))] justify-center gap-5">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => onSelect(image)}
            aria-label={image.name}
            className="relative aspect-square rounded-[36px] bg-white shadow-[0_8px_0_var(--color-edge)]"
          >
            <Image
              src={image.src}
              alt=""
              width={200}
              height={200}
              priority={index === 0}
              className="absolute inset-3 size-[calc(100%-24px)] rounded-3xl object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
