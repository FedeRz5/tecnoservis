import Script from "next/script"

// Cloudflare Web Analytics
// Obtén tu token en: https://dash.cloudflare.com/
const CLOUDFLARE_TOKEN = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN || ""

export function CloudflareAnalytics() {
  if (!CLOUDFLARE_TOKEN) {
    return null
  }

  return (
    <Script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={`{"token": "${CLOUDFLARE_TOKEN}"}`}
      strategy="afterInteractive"
    />
  )
}
