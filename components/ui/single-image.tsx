import Image from "next/image"
import type { ServiceImage } from "@/lib/services-data"

type SingleImageProps = {
  image: ServiceImage
  height?: number
}

export function SingleImage({ image, height = 400 }: SingleImageProps) {
  return (
    <div
      className="relative w-full max-w-sm mx-auto md:ml-auto md:mr-0 overflow-hidden rounded-[2.5rem] shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-105 group"
      style={{ height: `${height}px` }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />
    </div>
  )
}
