"use client"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import Image from "next/image"

export default function RubrosAtendidosSection() {
  const { ref, isVisible } = useScrollAnimation()

  const items: { title: string; iconSrc: string; iconAlt: string }[] = [
    {
      title: "Comercios",
      iconSrc: "/images/store-icon.png",
      iconAlt: "Icono de tienda representando servicios técnicos para comercios",
    },
    {
      title: "Alimenticia",
      iconSrc: "/images/restaurant-icon.png",
      iconAlt: "Icono de restaurante representando servicios para industria alimenticia",
    },
    {
      title: "Logísticas Constructoras",
      iconSrc: "/images/wrench-new-icon.png",
      iconAlt: "Icono de herramienta representando servicios para empresas logísticas y constructoras",
    },
    {
      title: "Consorcios",
      iconSrc: "/images/users-group-icon.png",
      iconAlt: "Icono de grupo de personas representando servicios de mantenimiento para consorcios",
    },
    {
      title: "Petróleo y Minería",
      iconSrc: "/images/storm-icon.png",
      iconAlt: "Icono de industria petrolera y minera representando servicios para sector energético",
    },
  ]

  return (
    <section className="bg-slate-100" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-14 md:py-16">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-3xl md:text-4xl mb-10 md:mb-12 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Rubros&nbsp;&nbsp;Atendidos
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-12 place-items-center">
          {items.map(({ title, iconSrc, iconAlt }, i) => (
            <div
              key={i}
              className={`flex flex-col items-center transition-all duration-500 hover:scale-110 cursor-pointer ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white ring-1 ring-slate-200 shadow-sm flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:ring-amber-500/50">
                <div className="relative w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 hover:scale-110 hover:rotate-12">
                  <Image
                    src={iconSrc || "/placeholder.svg"}
                    alt={iconAlt}
                    fill
                    className="object-contain"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(60%) sepia(93%) saturate(1500%) hue-rotate(0deg) brightness(103%) contrast(101%)",
                    }}
                  />
                </div>
              </div>
              <p className="mt-4 text-[#194a79] font-bold text-base md:text-lg text-center leading-snug max-w-[14ch] font-display">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
