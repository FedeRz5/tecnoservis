import Image from "next/image"
import { MailIcon, PhoneIcon, WhatsappIcon, FacebookIcon, LinkedinIcon } from "./icons"
import ContactRow from "./ContactRow"

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#0a2d47] via-[#0f3b5d] to-[#0a2d47] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="grid gap-12 md:gap-16 grid-cols-1 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left Column: Navigation */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6 text-amber-400 tracking-wide">Navegación</h3>
            <nav>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Inicio</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#quienes-somos"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Quiénes Somos</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#servicios"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Servicios</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#clientes"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Clientes</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#capacitaciones"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Capacitación</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#contacto"
                    className="group flex items-center gap-2 text-white/80 hover:text-amber-400 transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300" />
                    <span>Contacto</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Center Column: Brand */}
          <div className="flex flex-col items-center justify-start lg:px-12 lg:border-x lg:border-white/10">
            <div className="transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/tecnoservis-white-removebg.png"
                alt="Tecnoservis - Mantenimiento Seguridad e Higiene"
                width={450}
                height={135}
                className="h-32 w-auto"
              />
            </div>
            <p className="mt-6 text-white/70 text-center text-sm max-w-xs leading-relaxed">
              Soluciones técnicas con compromiso real
            </p>

            <div className="mt-8 flex flex-col items-center gap-6">
              <div className="bg-white p-3 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <Image
                  src="/images/qr-tecnoservis.png"
                  alt="QR de WhatsApp de Comodoro Rivadavia"
                  width={96}
                  height={96}
                  className="w-24 h-24 object-contain rounded-lg"
                />
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/tecnoservismantenimiento"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="grid place-items-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-amber-400 hover:text-[#0f3b5d] transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/guillermo-choque-6847072b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid place-items-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-amber-400 hover:text-[#0f3b5d] transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6 text-amber-400 tracking-wide">Contacto</h3>
            <div className="space-y-4">
              <ContactRow icon={<MailIcon className="w-5 h-5" />} text="Tecnoservis_gch@yahoo.com.ar" />
              <ContactRow icon={<MailIcon className="w-5 h-5" />} text="guillermod.choque@yahoo.com" />
              <ContactRow icon={<PhoneIcon className="w-5 h-5" />} text="0297-4603160" />
              <ContactRow icon={<WhatsappIcon className="w-5 h-5" />} text="+5492974603160" />
              <ContactRow icon={<WhatsappIcon className="w-5 h-5" />} text="+5492995320835 (Neuquén)" />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>© {new Date().getFullYear()} Tecnoservis. Todos los derechos reservados.</p>
            <p className="text-center md:text-right">Mantenimiento, Seguridad e Higiene Industrial</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
