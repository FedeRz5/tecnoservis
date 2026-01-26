import type React from "react"
import { Suspense } from "react"
import { Space_Grotesk, Inter } from "next/font/google"
import { generateMetadata } from "@/lib/seo"
import { CloudflareAnalytics } from "@/components/cloudflare-analytics"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata = {
  metadataBase: new URL("https://tecnoservis.com.ar"),
  ...generateMetadata({
    url: "/",
  }),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <CloudflareAnalytics />
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </body>
    </html>
  )
}
