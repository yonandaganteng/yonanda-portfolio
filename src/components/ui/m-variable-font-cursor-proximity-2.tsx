"use client"
import { useRef } from "react"
import { VariableFontCursorProximity } from "@/components/ui/variable-font-cursor-proximity"

export interface VariableFontCursorProximityDualProps {
  topText?: string
  bottomText?: string
  className?: string
  topClassName?: string
  bottomClassName?: string
}

export default function VariableFontCursorProximityDual({
  topText = "Architecting Systems",
  bottomText = "Directing Live Visuals",
  className = "",
  topClassName = "text-4xl md:text-6xl leading-tight text-white",
  bottomClassName = "text-4xl md:text-6xl leading-tight text-cyan-400",
}: VariableFontCursorProximityDualProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className={`flex flex-col justify-center gap-1 ${className}`}
      ref={containerRef}
    >
      <VariableFontCursorProximity
        className={topClassName}
        containerRef={containerRef}
        falloff="gaussian"
        fromFontVariationSettings="'wght' 300, 'slnt' 0"
        radius={130}
        toFontVariationSettings="'wght' 900, 'slnt' -12"
      >
        {topText}
      </VariableFontCursorProximity>
      <VariableFontCursorProximity
        className={bottomClassName}
        containerRef={containerRef}
        falloff="gaussian"
        fromFontVariationSettings="'wght' 800, 'slnt' -12"
        radius={130}
        toFontVariationSettings="'wght' 300, 'slnt' 0"
      >
        {bottomText}
      </VariableFontCursorProximity>
    </div>
  )
}