// Colores principales del tema (extraídos de los valores hardcoded en la app)
export const COLORS = {
  primary: {
    blue: "#194a79", // Color azul principal usado en toda la app
    darkBlue: "#1e3a8a", // Azul oscuro usado en servicios
    footerDark: "#0a2d47",
    footerMid: "#0f3b5d",
  },
  accent: {
    yellow: "#fbbf24", // Amarillo/dorado para acentos
    amber: "#f59e0b",
  },
} as const

// Clases reutilizables de Tailwind
export const TEXT_STYLES = {
  heading: "text-3xl md:text-4xl font-bold font-serif",
  sectionTitle: "text-[#1e3a8a] transition-colors duration-300 hover:text-[#fbbf24]",
} as const
