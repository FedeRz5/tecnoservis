import type React from "react"

export default function ContactRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="group flex items-start gap-3 transition-all duration-300 hover:translate-x-1">
      <span className="grid place-items-center min-w-10 w-10 h-10 rounded-lg bg-white/5 backdrop-blur-sm ring-1 ring-white/10 transition-all duration-300 group-hover:ring-amber-400 group-hover:bg-amber-400/10 group-hover:scale-110">
        <span className="text-white/80 group-hover:text-amber-400 transition-colors duration-300">{icon}</span>
      </span>
      <span className="text-sm md:text-base text-white/70 group-hover:text-white transition-colors duration-300 leading-relaxed pt-2">
        {text}
      </span>
    </div>
  )
}
