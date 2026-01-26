import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import QuienesSomosSection from "@/components/quienes-somos-section"
import ServicesSection from "@/components/services-section"
import GaleriaSection from "@/components/galeria-section"
import RubrosAtendidosSection from "@/components/rubros-atendidos-section"
import CasoDeExitoSection from "@/components/caso-de-exito-section"
import ClientesSection from "@/components/clientes-section"
import CapacitacionesSection from "@/components/capacitaciones-section"
import ContactanosSection from "@/components/contactanos-section"
import Footer from "@/components/footer"
import { LocalBusinessStructuredData, WebsiteStructuredData } from "@/components/structured-data"

export default function Home() {
  return (
    <main className="min-h-screen">
      <LocalBusinessStructuredData />
      <WebsiteStructuredData />
      <Header />
      <HeroSection />
      <QuienesSomosSection />
      <ServicesSection />
      <GaleriaSection />
      <RubrosAtendidosSection />
      <CasoDeExitoSection />
      <ClientesSection />
      <CapacitacionesSection />
      <ContactanosSection />
      <Footer />
    </main>
  )
}
