"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function CasoDeExitoSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="caso-de-exito" className="bg-white" ref={ref as any}>
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-4xl md:text-5xl mb-12 md:mb-16 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Caso de éxito
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            {/* Contenedor de imágenes superpuestas con bordes visibles */}
            <div className="relative h-[420px] md:h-[480px]">
              {/* Imagen 1 - Panel eléctrico (atrás, arriba-izquierda) */}
              <div className="absolute top-0 left-0 w-[70%] h-[280px] md:h-[320px] rounded-2xl overflow-hidden bg-white border-8 border-white shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:z-10">
                <img
                  src="/images/20221102_095914.jpg"
                  alt="Trabajador inspeccionando tablero eléctrico industrial"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Imagen 2 - Trabajo en campo (adelante, abajo-derecha) */}
              <div className="absolute bottom-0 right-0 w-[65%] h-[260px] md:h-[300px] rounded-2xl overflow-hidden bg-white border-8 border-white shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:z-10">
                <img
                  src="/images/4.jpeg"
                  alt="Técnico realizando mediciones con equipo de prueba"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-[#194a79] text-2xl md:text-3xl font-bold font-display">Resultado</h3>
              <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                Desde que Tecnoservis intervino, el sistema responde automáticamente sin errores. Ganamos seguridad,
                continuidad operativa y tranquilidad frente a los cortes. Y por sobre todo la satisfacción de nuestro
                cliente.
              </p>
            </div>
          </div>

          <div
            className={`space-y-8 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-[#194a79] text-3xl md:text-4xl font-bold leading-tight mb-4 font-display">
                  Automatización y Control en Depósito Industrial
                </h3>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                  Un depósito presentaba fallas en el arranque automático de su grupo electrógeno ante cortes de
                  energía, además de errores por desequilibrio de tensión entre fases, generando riesgos operativos y
                  falta de continuidad en los procesos críticos.
                </p>
              </div>

              <div>
                <h4 className="text-[#194a79] text-xl md:text-2xl font-bold mb-3 font-display">
                  Intervención de Tecnoservis
                </h4>
                <ul className="text-slate-600 leading-relaxed space-y-2 text-base md:text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-[#194a79] mt-1.5">•</span>
                    <span>Instalación de tablero con protecciones contra sobretensión y relé de control de fases.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#194a79] mt-1.5">•</span>
                    <span>Ajuste fino de parámetros del generador para garantizar encendido automático confiable.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#194a79] mt-1.5">•</span>
                    <span>Ensayos y verificación de maniobras ante fallas de red.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-white border-8 border-white shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <img
                src="/images/generador.jpg"
                alt="Generador industrial amarillo con panel de control SmartGen"
                className="w-full h-[280px] md:h-[320px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
