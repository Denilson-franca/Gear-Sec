"use client"

export function GearLogo({ size = "default" }: { size?: "small" | "default" | "large" }) {
  const sizeClasses = {
    small: "text-lg",
    default: "text-2xl",
    large: "text-3xl"
  }

  return (
    <div className="flex items-center justify-center">
      <span 
        className={`font-display ${sizeClasses[size]} font-extrabold tracking-tight text-white`}
      >
        Gear<span className="text-[#ff1a5c]">Sec</span>
      </span>
    </div>
  )
}
