"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function QuienesSomosSection() {
  const ROTATE = 0 as 0 | 90 | -90 | 180
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="quienes-somos" className="relative bg-white" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <div className="grid md:grid-cols-2 items-center gap-10 md:gap-16">
          <div
            className={`flex md:justify-start justify-center transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <div className="relative overflow-hidden w-full max-w-[420px] aspect-[3/4] rounded-[3rem] transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] cursor-pointer">
              <img
                src="/images/quienes-somos-collage.png"
                alt="Técnicos de Tecnoservis trabajando en diferentes proyectos"
                className={[
                  "absolute inset-0 w-full h-full object-cover rounded-[3rem] origin-center transition-transform duration-500 hover:scale-105",
                  ROTATE === 90 ? "rotate-90 scale-[1.25]" : "",
                  ROTATE === -90 ? "-rotate-90 scale-[1.25]" : "",
                  ROTATE === 180 ? "rotate-180" : "",
                ].join(" ")}
              />
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <h2
              className="
                text-[32px] md:text-4xl lg:text-5xl
                font-semibold tracking-tight
                text-[#194a79]
                mb-6
              "
            >
              Quiénes Somos
            </h2>

            <p className="text-slate-700 text-base md:text-lg leading-7 md:leading-8">
              En <strong>Tecnoservis</strong> brindamos{" "}
              <em>
                servicios de mantenimiento edilicios, asesoramiento en higiene y seguridad laboral, capacitaciones
                técnicas adaptadas a cada industria
              </em>
              . Acompañamos proyectos desde su diseño hasta la operación, integrando normativa, eficiencia y prevención.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
