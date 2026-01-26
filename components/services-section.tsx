"use client"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import Image from "next/image"

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation()

  const cards = [
    {
      title: "Riesgos Eléctricos",
      desc: "Inspecciones, asesoramiento, corrección y adecuación según AEA 90364",
      iconSrc: "/images/bolt-icon.png",
      iconAlt: "Icono de rayo representando servicios de riesgos eléctricos y norma AEA 90364",
      isYellow: false,
    },
    {
      title: "Mantenimiento edilicio",
      desc: "Pintura, cerrajería, reformas, construcciones menores, traslados de activos, obras llave en mano",
      iconSrc: "/images/building-icon.png",
      iconAlt: "Icono de edificio representando mantenimiento edilicio y reformas",
      isYellow: false,
    },
    {
      title: "Seguridad e Higiene",
      desc: "Sistemas ISO 45001, análisis de riesgos, inspecciones y auditorías. Marco legal argentino, Ley 19587 Higiene y seguridad en el trabajo, Ley de riesgos del trabajo 24557.",
      iconSrc: "/images/secure-shield-icon.png",
      iconAlt: "Icono de escudo de seguridad representando seguridad e higiene laboral ISO 45001",
      isYellow: false,
    },
    {
      title: "Sistemas Contra Incendios",
      desc: "Soluciones integrales para la protección contra incendios en obras civiles, industriales y petroleras",
      iconSrc: "/images/fire-icon.png",
      iconAlt: "Icono de fuego representando sistemas de protección contra incendios",
      isYellow: false,
    },
    {
      title: "Capacitaciones Multisectoriales",
      desc: "Cursos para sectores como construcción, petróleo, energía, alimentación, logística",
      iconSrc: "/images/learning-icon.png",
      iconAlt: "Icono de aprendizaje representando capacitaciones técnicas multisectoriales",
      isYellow: false,
    },
  ]

  return (
    <section id="servicios" className="bg-white" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-4xl md:text-5xl mb-16 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Nuestros servicios
        </h2>

        <div className="flex flex-col items-center gap-6">
          {/* fila 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full justify-items-center">
            {cards.slice(0, 3).map((c, i) => (
              <Card key={i} {...c} index={i} isVisible={isVisible} />
            ))}
          </div>

          {/* fila 2 (centrada) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full justify-items-center lg:max-w-[720px]">
            {cards.slice(3).map((c, i) => (
              <Card key={i} {...c} index={i + 3} isVisible={isVisible} />
            ))}
          </div>
        </div>

        <div
          className={`mt-12 flex justify-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <a
            href="/servicios"
            className="
              inline-flex items-center gap-3
              rounded-full px-8 py-3
              text-lg font-medium
              bg-amber-500 hover:bg-amber-600
              text-white shadow-lg shadow-amber-500/25
              ring-1 ring-amber-600/20
              transition-all duration-300
              hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105
              active:scale-95
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="currentColor"
            >
              <path d="M3 12h14l-4-4 1.4-1.4L21.8 14l-7.4 7.4L13 20l4-4H3z" />
            </svg>
            Saber más
          </a>
        </div>
      </div>
    </section>
  )
}

type CardProps = {
  title: string
  desc: string
  iconSrc: string
  iconAlt: string
  isYellow: boolean
  index: number
  isVisible: boolean
}

function Card({ title, desc, iconSrc, iconAlt, isYellow, index, isVisible }: CardProps) {
  const delay = index * 100

  return (
    <div
      className={`
        w-[300px] md:w-[320px] min-h-[200px]
        rounded-[24px] bg-white
        ring-1 ring-[#2a6aa8]/30
        shadow-md shadow-slate-900/5
        px-6 py-7
        text-center
        flex flex-col items-center justify-start
        transition-all duration-500
        hover:shadow-xl hover:shadow-slate-900/10 hover:scale-105 hover:ring-[#2a6aa8]/50
        cursor-pointer
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-4 transition-transform duration-300 hover:scale-110 hover:rotate-6">
        <Image
          src={iconSrc || "/placeholder.svg"}
          alt={iconAlt}
          width={48}
          height={48}
          className={
            isYellow
              ? ""
              : "brightness-0 saturate-100 invert-[60%] sepia-[93%] saturate-[500%] hue-rotate-[0deg] brightness-[103%] contrast-[101%]"
          }
        />
      </div>
      <h3 className="text-[#194a79] font-bold text-xl leading-snug mb-2 font-display">{title}</h3>
      <p className="text-slate-600 text-sm leading-6">{desc}</p>
    </div>
  )
}
