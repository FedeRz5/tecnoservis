type BulletListProps = {
  items: string[]
  animationDirection?: "left" | "right"
}

export function BulletList({ items, animationDirection = "left" }: BulletListProps) {
  return (
    <div className="space-y-4 text-gray-700">
      {items.map((item, index) => {
        const staggerClass = `stagger-${Math.min(index + 1, 6)}`
        return (
          <div
            key={index}
            className={`flex items-start space-x-3 animate-slide-in-${animationDirection} ${staggerClass}`}
          >
            <div className="w-2 h-2 bg-[#1e3a8a] rounded-full mt-2 flex-shrink-0 transition-all duration-300 hover:scale-150 hover:bg-[#fbbf24]" />
            <p className="transition-transform duration-300 hover:translate-x-1">{item}</p>
          </div>
        )
      })}
    </div>
  )
}
