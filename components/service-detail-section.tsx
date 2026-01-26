"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { BulletList } from "@/components/ui/bullet-list"
import { ImageGrid } from "@/components/ui/image-grid"
import { SingleImage } from "@/components/ui/single-image"
import type { ServiceDetail } from "@/lib/services-data"

type ServiceDetailSectionProps = ServiceDetail

export function ServiceDetailSection({
  title,
  bulletPoints,
  images,
  singleImage,
  description,
  layout,
  bgColor = "white",
}: ServiceDetailSectionProps) {
  const { ref } = useScrollAnimation()

  const bgClass = bgColor === "gray" ? "bg-gray-50" : ""

  // Renderizar contenido según el tipo de layout
  const renderContent = () => {
    switch (layout) {
      case "image-grid-left":
        return (
          <>
            <div>{images && <ImageGrid images={images} />}</div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] font-serif transition-colors duration-300 hover:text-[#fbbf24]">
                {title}
              </h2>
              <BulletList items={bulletPoints} animationDirection="left" />
            </div>
          </>
        )

      case "single-image-right":
        return (
          <>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] font-serif transition-colors duration-300 hover:text-[#fbbf24]">
                {title}
              </h2>
              <BulletList items={bulletPoints} animationDirection="right" />
            </div>
            <div>{singleImage && <SingleImage image={singleImage} />}</div>
          </>
        )

      case "image-grid-right":
        return (
          <>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] font-serif transition-colors duration-300 hover:text-[#fbbf24]">
                {title}
              </h2>
              <BulletList items={bulletPoints} animationDirection="right" />
            </div>
            <div>{images && <ImageGrid images={images} />}</div>
          </>
        )

      case "single-image-left":
        return (
          <>
            <div>{singleImage && <SingleImage image={singleImage} height={450} />}</div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] font-serif transition-colors duration-300 hover:text-[#fbbf24]">
                {title}
              </h2>
              <BulletList items={bulletPoints} animationDirection="left" />
            </div>
          </>
        )

      case "images-bottom":
        return (
          <>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] font-serif transition-colors duration-300 hover:text-[#fbbf24]">
                {title}
              </h2>

              {description && (
                <div className="space-y-4">
                  {description.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              <BulletList items={bulletPoints} animationDirection="right" />
            </div>
            <div>{images && <ImageGrid images={images} variant="grid-2-vertical" />}</div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <section ref={ref} className={`py-16 px-4 max-w-7xl mx-auto ${bgClass}`}>
      <div className="grid md:grid-cols-2 gap-12 items-center">{renderContent()}</div>
    </section>
  )
}
