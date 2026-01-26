import Image from "next/image"
import type { ServiceImage } from "@/lib/services-data"

type ImageGridProps = {
  images: ServiceImage[]
  variant?: "grid-4" | "grid-2-vertical"
}

export function ImageGrid({ images, variant = "grid-4" }: ImageGridProps) {
  // Grid de 4 imágenes (2x2)
  if (variant === "grid-4" && images.length === 4) {
    return (
      <div className="relative h-[500px] md:h-[600px]">
        <div className="grid grid-cols-2 gap-4 h-full">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden bg-white border-4 border-white shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:z-10"
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Grid de 2x2 con padding (usado en automatización)
  if (variant === "grid-4" && images.length >= 4) {
    return (
      <div className="grid grid-cols-2 gap-4 w-full max-w-2xl mx-auto">
        {images.slice(0, 4).map((img, index) => (
          <div
            key={index}
            className="relative h-[250px] rounded-2xl overflow-hidden bg-white border-4 border-white shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:z-10"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    )
  }

  // Grid de 2 imágenes verticales (drones)
  if (variant === "grid-2-vertical") {
    return (
      <div className="grid grid-cols-1 gap-4 w-full max-w-sm mx-auto md:ml-auto md:mr-0">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative h-[250px] overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-105 group bg-white border-4 border-white"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    )
  }

  // Grid de 2x2 con diseño especial (ensayos media tensión)
  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-2xl mx-auto">
      {images.map((img, index) => (
        <div
          key={index}
          className="relative h-[250px] overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-105 group bg-white p-2"
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>
      ))}
    </div>
  )
}
