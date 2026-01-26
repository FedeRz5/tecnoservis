"use client"

import { useEffect, useState } from "react"

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-4 h-full">
        <div className="relative overflow-hidden">
          <img
            src="/images/trabajador-torre.jpeg"
            alt="Trabajador en estructura metálica"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        </div>
        <div className="relative overflow-hidden">
          <img
            src="/images/tecnico-equipos.jpeg"
            alt="Técnico con equipos industriales"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 delay-100 ${isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        </div>
        <div className="relative overflow-hidden">
          <img
            src="/images/capacitacion-seguridad.jpeg"
            alt="Capacitación de seguridad"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 delay-200 ${isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        </div>
        <div className="relative overflow-hidden">
          <img
            src="/images/tecnicos-campo.jpeg"
            alt="Técnicos en campo"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 delay-300 ${isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white via-white/80 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`text-center text-white transition-all duration-1000 delay-500 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ textShadow: "0 2px 6px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.4)" }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display tracking-tight">
            Soluciones técnicas
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-display font-medium">con compromiso real</p>
        </div>
      </div>
    </section>
  )
}
