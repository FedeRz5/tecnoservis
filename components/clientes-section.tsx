"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ClientesSection() {
  const { ref, isVisible } = useScrollAnimation()

  const logos = [
    "/images/logos/jumbo.png",
    "/images/logos/banco-citi.png",
    "/images/logos/camuzzi-gas.png",
    "/images/logos/banco-columbia.png",
    "/images/logos/montagne.png",
    "/images/logos/banco-santander.png",
    "/images/logos/vea.png",
    "/images/logos/cayo-coco.png",
    "/images/logos/movistar.png",
    "/images/logos/musimundo.png",
    "/images/logos/coca-cola-andina.png",
    "/images/logos/sancor-seguros.png",
    "/images/logos/easy.png",
    "/images/logos/hsbc.png",
    "/images/logos/la-caja-seguros.png",
  ]

  return (
    <section id="clientes" className="bg-white" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-16 md:py-20">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-3xl md:text-4xl mb-12 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Empresas que nos eligieron
        </h2>

        <div
          className="
            grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
            gap-x-10 gap-y-10 md:gap-x-12 md:gap-y-12
            place-items-center
          "
        >
          {logos.map((src, i) => (
            <Logo key={i} src={src} alt={`Logo ${i + 1}`} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Logo({ src, alt, index, isVisible }: { src: string; alt: string; index: number; isVisible: boolean }) {
  const delay = index * 50

  return (
    <div
      className={`
        group h-16 md:h-20 w-[140px] md:w-[160px]
        flex items-center justify-center
        transition-all duration-500
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={alt}
    >
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="
          max-h-12 md:max-h-16 w-auto object-contain
          filter grayscale contrast-75 opacity-80
          drop-shadow-sm
          transition-all duration-300 ease-out
          group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100
          group-hover:drop-shadow-lg group-hover:scale-110
        "
      />
    </div>
  )
}
