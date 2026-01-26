import Script from "next/script"
import { siteConfig } from "@/lib/seo"

export function LocalBusinessStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: "Tecnoservis - Mantenimiento Industrial y Seguridad",
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Comodoro Rivadavia",
      addressRegion: "Chubut",
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -45.8649,
      longitude: -67.4811,
    },
    image: `${siteConfig.url}/images/logo.png`,
    logo: `${siteConfig.url}/images/logo.png`,
    description: siteConfig.description,
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [siteConfig.social.facebook, siteConfig.social.linkedin],
    areaServed: [
      {
        "@type": "City",
        name: "Comodoro Rivadavia",
      },
      {
        "@type": "State",
        name: "Chubut",
      },
      {
        "@type": "State",
        name: "Patagonia",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios Técnicos Industriales",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Mantenimiento Industrial",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Mantenimiento y Reformas Edilicias",
                description: "Pintura, reformas, construcciones menores, cerrajería y traslados de activos",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Plomería y Servicios Sanitarios",
                description: "Reparaciones e instalaciones de cañerías, mantenimiento preventivo",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Automatización y Control",
                description: "Sistemas de control de iluminación, motores, bombas, PLC y sensores",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Servicios Eléctricos",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Asesoramiento en Riesgos Eléctricos",
                description: "Diagnóstico según Norma AEA 90364, verificación de protecciones diferenciales",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ensayos en Media Tensión",
                description: "Medición de rigidez dieléctrica, ensayos normalizados, terminales MT",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Seguridad e Higiene",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Seguridad e Higiene en el Trabajo",
                description: "Sistemas ISO 45001, análisis de riesgos, auditorías internas",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Estudios y Mediciones Ambientales",
                description: "Protocolos de iluminación, ruido, ergonomía, puesta a tierra",
              },
            },
          ],
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Servicios de Inspecciones con Drones",
            description:
              "Inspección de estructuras, techos, naves industriales, obras viales con tecnología de drones",
          },
        },
      ],
    },
  }

  return (
    <Script
      id="local-business-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function WebsiteStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteConfig.url}/servicios?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    ],
    inLanguage: "es-AR",
  }

  return (
    <Script
      id="website-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  }

  return (
    <Script
      id="breadcrumb-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function ServicesPageStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios Técnicos Especializados",
    description: "Catálogo completo de servicios técnicos industriales de Tecnoservis",
    itemListElement: [
      {
        "@type": "Service",
        position: 1,
        name: "Mantenimiento y Reformas Edilicias",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Mantenimiento Industrial",
        description:
          "Servicios integrales de pintura, reformas, construcciones menores, cerrajería y traslados de activos para consorcios y empresas",
      },
      {
        "@type": "Service",
        position: 2,
        name: "Plomería y Servicios Sanitarios",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Plomería Industrial",
        description:
          "Reparaciones e instalaciones de cañerías, sistemas de agua, efluentes y mantenimiento preventivo de instalaciones sanitarias",
      },
      {
        "@type": "Service",
        position: 3,
        name: "Asesoramiento en Riesgos Eléctricos",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Seguridad Eléctrica",
        description:
          "Diagnóstico y asesoramiento según Norma AEA 90364, verificación de protecciones diferenciales y sistemas de puesta a tierra",
      },
      {
        "@type": "Service",
        position: 4,
        name: "Ensayos en Media Tensión",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Ensayos Eléctricos",
        description:
          "Medición de rigidez dieléctrica, ensayos normalizados y análisis de terminales en media tensión",
      },
      {
        "@type": "Service",
        position: 5,
        name: "Automatización y Control",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Automatización Industrial",
        description:
          "Sistemas de control de iluminación, motores, bombas, control de procesos con PLC y sensores industriales",
      },
      {
        "@type": "Service",
        position: 6,
        name: "Seguridad e Higiene en el Trabajo",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Seguridad Laboral",
        description:
          "Implementación de sistemas ISO 45001, análisis de riesgos, auditorías internas y gestión de la seguridad laboral",
      },
      {
        "@type": "Service",
        position: 7,
        name: "Estudios y Mediciones Ambientales",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Mediciones Ambientales",
        description:
          "Protocolos de medición de iluminación, ruido, ergonomía, puesta a tierra según normativas vigentes",
      },
      {
        "@type": "Service",
        position: 8,
        name: "Servicios de Inspecciones con Drones",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        areaServed: {
          "@type": "State",
          name: "Patagonia",
        },
        serviceType: "Inspección Técnica",
        description:
          "Inspección de estructuras, techos, naves industriales y obras viales con tecnología de drones profesionales",
      },
    ],
  }

  return (
    <Script
      id="services-page-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
