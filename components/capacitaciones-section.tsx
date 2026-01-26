"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function CapacitacionesSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="capacitaciones" className="bg-white" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-4xl md:text-5xl leading-tight mb-12 md:mb-16 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Capacitaciones Técnicas
          <br /> y Preventivas
        </h2>

        <div className="grid md:grid-cols-2 items-start gap-12 md:gap-16">
          <figure
            className={`overflow-hidden rounded-[22px] ring-1 ring-slate-200 shadow-xl shadow-slate-900/10 bg-white w-full max-w-[520px] transition-all duration-700 delay-200 hover:scale-105 hover:shadow-2xl ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <img
              src="/images/20230421_124023.jpg"
              alt="Capacitación técnica - presentación"
              className="w-full h-full object-cover aspect-[4/5]"
            />
          </figure>

          <div
            className={`max-w-xl transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <p className="text-slate-700 leading-7 mb-8">
              Diseñamos e impartimos <strong>capacitaciones adaptadas a todo tipo de industria</strong>, respaldadas por
              experiencia real en sectores como construcción, energía, minería, servicios públicos, alimenticia,
              logística y administración edilicia.
            </p>

            <h3 className="text-[#194a79] text-xl md:text-2xl font-bold mb-4 font-display">
              Nuestros programas incluyen:
            </h3>

            <ul className="space-y-2 text-slate-700 leading-7">
              <li>· Riesgo eléctrico y Arc flash.</li>
              <li>· Trabajo en altura y espacios confinados.</li>
              <li>· Uso seguro de herramientas manuales y eléctricas.</li>
              <li>· Seguridad en tareas de pintura, soldadura, albañilería y mantenimiento.</li>
              <li>· Manipulación de materiales y movimientos de carga.</li>
              <li>· Inducciones para personal nuevo y contratistas.</li>
            </ul>
          </div>
        </div>

        <div
          className={`mt-14 md:mt-16 transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="mx-auto max-w-3xl text-center text-slate-600 text-sm leading-6">
            Cada capacitación se adapta al perfil técnico y operativo del público: operarios, supervisores, contratistas
            o personal de oficina técnica. Utilizamos dinámicas prácticas, simulaciones, lenguaje accesible y normativa
            vigente (como la Res. SRT 905/15, ISO 45001, Ley 19.587 y reglamentos específicos del sector).
          </p>
        </div>
      </div>
    </section>
  )
}
