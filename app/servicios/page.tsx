import Header from "@/components/header"
import Footer from "@/components/footer"
import { ServiceDetailSection } from "@/components/service-detail-section"
import { servicesData } from "@/lib/services-data"
import { generateMetadata as genMeta } from "@/lib/seo"
import { ServicesPageStructuredData, BreadcrumbStructuredData } from "@/components/structured-data"

export const metadata = genMeta({
  title: "Servicios Técnicos Especializados",
  description:
    "Mantenimiento industrial, reformas edilicias, riesgos eléctricos, ensayos en media tensión, automatización, plomería, seguridad e higiene, mediciones ambientales e inspección con drones. Soluciones integrales para industrias, comercios y consorcios en Argentina.",
  url: "/servicios",
})

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-white">
      <ServicesPageStructuredData />
      <BreadcrumbStructuredData
        items={[
          { name: "Inicio", url: "/" },
          { name: "Servicios", url: "/servicios" },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section
        aria-label="Nuestros servicios"
        className="relative isolate grid min-h-[60vh] place-items-center overflow-hidden md:min-h-[68vh]"
      >
        {/* BG image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center will-change-transform transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
          style={{ backgroundImage: "url('/images/servicios-hero.jpg')" }}
        />

        <div className="absolute inset-0 -z-10 bg-black/50" />

        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-white via-white/80 to-transparent" />

        {/* Contenido */}
        <div className="relative z-10 w-full max-w-7xl px-6 text-center">
          {/* Eyebrow */}
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
            Servicios
          </span>

          <h1
            className="mt-5 text-balance text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl"
            style={{ textShadow: "0 2px 6px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.4)" }}
          >
            Nuestros servicios
          </h1>

          {/* Acento de color (tu paleta) */}
          <div className="mx-auto mt-6 h-1.5 w-28 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-[#194a79] shadow-[0_0_25px_rgba(255,200,0,0.35)]" />
        </div>

        {/* Wave inferior para fundir con el fondo de la página */}
        <svg
          className="pointer-events-none absolute bottom-[-1px] left-0 right-0 h-[90px] w-full"
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,40 C240,90 480,0 720,40 C960,80 1200,20 1440,60 L1440,90 L0,90 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* Service Sections */}
      {servicesData.map((service) => (
        <ServiceDetailSection key={service.id} {...service} />
      ))}

      <Footer />
    </div>
  )
}
