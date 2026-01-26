"use client"

import type React from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function GaleriaSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative bg-[#1f5590] py-12 md:py-16" ref={ref as any}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <div
            className={`col-span-1 row-span-2 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[400px] md:h-[480px]">
              <img
                src="/images/design-mode/20221102_095817.jpg"
                alt="Trabajadores realizando mantenimiento en panel eléctrico"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>

          <div
            className={`col-span-1 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[195px] md:h-[230px]">
              <img
                src="/images/tecnico-campo-panamerican.jpg"
                alt="Técnico realizando diagnóstico en equipos HVAC"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>

          <div
            className={`col-span-1 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[195px] md:h-[230px]">
              <img
                src="/images/design-mode/20230320_120033.jpg"
                alt="Equipo de medición y herramientas de trabajo"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>

          <div
            className={`col-span-1 row-span-2 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[400px] md:h-[480px]">
              <img
                src="/images/design-mode/1.jpeg"
                alt="Trabajador realizando mantenimiento en altura"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>

          <div
            className={`col-span-1 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[195px] md:h-[230px]">
              <img
                src="/images/design-mode/20230323_150551.jpg"
                alt="Técnico realizando mediciones en instalaciones industriales"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>

          <div
            className={`col-span-1 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <Tile height="h-[195px] md:h-[230px]">
              <img
                src="/images/design-mode/WhatsApp%20Image%202025-08-28%20at%2022.55.02.jpeg"
                alt="Trabajo en subestación eléctrica"
                className="w-full h-full object-cover"
              />
            </Tile>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tile({
  className = "",
  height = "h-full",
  children,
}: { className?: string; height?: string; children?: React.ReactNode }) {
  return (
    <div className={["relative", height, className].join(" ")}>
      <div
        className="
          w-full h-full
          rounded-xl
          ring-1 ring-white/15
          shadow-lg
          overflow-hidden
          bg-white/5
          backdrop-blur-sm
          transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:ring-white/25
        "
      >
        {children}
      </div>
    </div>
  )
}
