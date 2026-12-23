"use client"

import type React from "react"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { PhoneIcon, WhatsappIcon, MailIcon, FacebookIcon, LinkedinIcon } from "@/components/icons"

// Sección Contactanos (calcada a la referencia)
export default function ContactanosSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="contacto" className="bg-slate-100" ref={ref as any}>
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-12 py-16 md:py-20">
        <h2
          className={`text-center text-[#194a79] font-bold tracking-tight text-4xl md:text-5xl mb-10 md:mb-12 font-display transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Contactanos
        </h2>

        {/* Layout principal */}
        <div className="grid md:grid-cols-[1.2fr_0.8fr] items-start gap-10 md:gap-14">
          <div
            className={`
              rounded-[20px] bg-[#e7e8eb]
              shadow-md shadow-slate-900/5
              ring-1 ring-slate-300
              px-6 md:px-8 lg:px-10 py-8
              transition-all duration-700 delay-200
              hover:shadow-xl hover:scale-105
              ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
            `}
          >
            <div className="grid sm:grid-cols-[1fr_auto] gap-8 items-center">
              {/* Texto */}
              <div>
                <p className="text-[#194a79] font-semibold text-lg leading-7 mb-4">
                  ¿Buscás soluciones técnicas confiables, capacitaciones a medida o asistencia integral para tu empresa,
                  consorcio o proyecto?
                </p>
                <p className="text-slate-800 leading-7">
                  En <strong>Tecnoservis</strong> te damos una{" "}
                  <strong>respuesta clara, rápida y adaptada a tus necesidades</strong>: mantenimiento, seguridad,
                  reformas, automatización o asesoramiento técnico.
                </p>
              </div>

              {/* QR de WhatsApp de Comodoro Rivadavia */}
              <div className="justify-self-center">
                <div className="bg-white p-3 rounded-[16px] shadow-md transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <Image
                    src="/images/qr-tecnoservis.png"
                    alt="QR de WhatsApp de Comodoro Rivadavia"
                    width={200}
                    height={200}
                    className="w-[200px] h-[200px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Columna de datos de contacto */}
          <div className="space-y-6">
            <ContactRow
              icon={<PhoneIcon className="w-6 h-6 text-amber-500" />}
              text="0297-4603160"
              index={0}
              isVisible={isVisible}
            />
            <ContactRow
              icon={<WhatsappIcon className="w-6 h-6 text-amber-500" />}
              text="+5492974603160"
              index={1}
              isVisible={isVisible}
            />
            <ContactRow
              icon={<WhatsappIcon className="w-6 h-6 text-amber-500" />}
              text="+5492995320835 (Neuquén)"
              index={2}
              isVisible={isVisible}
            />
            <ContactRow
              icon={<MailIcon className="w-6 h-6 text-amber-500" />}
              text="Tecnoservis_gch@yahoo.com.ar"
              index={3}
              isVisible={isVisible}
            />
            <ContactRow
              icon={<MailIcon className="w-6 h-6 text-amber-500" />}
              text="guillermod.choque@yahoo.com"
              index={4}
              isVisible={isVisible}
            />
          </div>
        </div>

        <div
          className={`mt-12 flex items-center justify-center gap-8 transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <a
            href="https://www.facebook.com/tecnoservismantenimiento"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="grid place-items-center w-11 h-11 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <FacebookIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/guillermo-choque-6847072b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid place-items-center w-11 h-11 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <LinkedinIcon />
          </a>
        </div>

        {/* Leyenda inferior */}
        <p
          className={`mt-8 text-center text-slate-600 transition-all duration-700 delay-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          Consultanos hoy y descubrí cómo podemos ayudarte a crecer de forma segura y eficiente.
        </p>
      </div>
    </section>
  )
}

/* ---------- Componentes auxiliares ---------- */

function ContactRow({
  icon,
  text,
  index,
  isVisible,
}: {
  icon: React.ReactNode
  text: string
  index: number
  isVisible: boolean
}) {
  const delay = (index + 4) * 100

  return (
    <div
      className={`flex items-center gap-4 transition-all duration-500 hover:translate-x-2 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="shrink-0 transition-transform duration-300 hover:scale-110">{icon}</span>
      <span className="text-slate-800">{text}</span>
    </div>
  )
}
