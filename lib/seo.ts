import type { Metadata } from "next"

export const siteConfig = {
  name: "Tecnoservis",
  title: "Tecnoservis - Mantenimiento Industrial, Seguridad e Higiene | Servicios Técnicos en Argentina",
  description:
    "Empresa líder en mantenimiento industrial, reformas edilicias, seguridad e higiene laboral en Argentina. Especialistas en riesgos eléctricos, ensayos en media tensión, automatización y control. Certificados ISO 45001. Servicios para industrias, comercios y consorcios.",
  url: "https://tecnoservis.com.ar",
  ogImage: "/images/og-image.jpg",
  keywords: [
    "mantenimiento industrial Argentina",
    "seguridad e higiene laboral",
    "riesgos eléctricos AEA 90364",
    "ensayos media tensión",
    "reformas edilicias",
    "automatización industrial",
    "plomería industrial",
    "inspección con drones",
    "ISO 45001",
    "mantenimiento preventivo",
    "servicios técnicos industriales",
    "electricidad industrial",
    "capacitaciones seguridad",
    "mediciones ambientales",
    "protocolos SRT 900/15",
    "Comodoro Rivadavia",
    "Patagonia Argentina",
    "mantenimiento consorcios",
    "emergencias eléctricas",
    "auditorías seguridad",
  ],
  authors: [
    {
      name: "Tecnoservis",
      url: "https://tecnoservis.com.ar",
    },
  ],
  creator: "Tecnoservis",
  publisher: "Tecnoservis",
  contact: {
    email: "Tecnoservis_gch@yahoo.com.ar",
    phone: "+5492974603160",
    address: "Comodoro Rivadavia, Chubut, Argentina",
  },
  social: {
    facebook: "https://www.facebook.com/tecnoservismantenimiento",
    linkedin: "https://www.linkedin.com/in/guillermo-choque-6847072b/",
  },
}

export function generateMetadata({
  title,
  description,
  image,
  url,
  type = "website",
  noIndex = false,
}: {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: "website" | "article"
  noIndex?: boolean
} = {}): Metadata {
  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const metaDescription = description || siteConfig.description
  const metaImage = image || siteConfig.ogImage
  const metaUrl = url ? `${siteConfig.url}${url}` : siteConfig.url

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: siteConfig.keywords,
    authors: siteConfig.authors,
    creator: siteConfig.creator,
    publisher: siteConfig.publisher,
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type,
      locale: "es_AR",
      url: metaUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: "@tecnoservis",
    },
    alternates: {
      canonical: metaUrl,
    },
    verification: {
      google: "google-site-verification-code-here", // El usuario debe agregar su código
    },
    other: {
      "application-name": siteConfig.name,
      "msapplication-TileColor": "#194a79",
      "theme-color": "#194a79",
    },
  }
}
