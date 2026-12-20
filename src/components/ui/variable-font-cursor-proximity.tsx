"use client"

import React, { forwardRef, useMemo, useRef, useEffect } from "react"
import { motion, useAnimationFrame, useReducedMotion } from "framer-motion"

interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  fromFontVariationSettings: string
  toFontVariationSettings: string
  containerRef: React.RefObject<HTMLElement | null>
  radius?: number
  falloff?: "linear" | "exponential" | "gaussian"
}

export const VariableFontCursorProximity = forwardRef<HTMLSpanElement, TextProps>(
  (
    {
      children,
      fromFontVariationSettings,
      toFontVariationSettings,
      containerRef,
      radius = 100,
      falloff = "gaussian",
      className = "",
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion()
    const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
    const mousePos = useRef({ x: -9999, y: -9999 })
    const hasPointerMovedRef = useRef(false)
    const dirtyRef = useRef(false)

    useEffect(() => {
      if (prefersReducedMotion) return

      const handleMouseMove = (e: MouseEvent) => {
        mousePos.current = { x: e.clientX, y: e.clientY }
        hasPointerMovedRef.current = true
        dirtyRef.current = true
      }

      const markDirty = () => {
        if (hasPointerMovedRef.current) {
          dirtyRef.current = true
        }
      }

      window.addEventListener("mousemove", handleMouseMove, { passive: true })
      window.addEventListener("scroll", markDirty, { passive: true })
      window.addEventListener("resize", markDirty, { passive: true })
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("scroll", markDirty)
        window.removeEventListener("resize", markDirty)
      }
    }, [prefersReducedMotion])

    const parsedSettings = useMemo(() => {
      const parse = (str: string) => {
        const map = new Map<string, number>()
        str.split(",").forEach((part) => {
          const [axis, val] = part.trim().split(/\s+/)
          if (axis && val) map.set(axis.replace(/['"]/g, ""), parseFloat(val))
        })
        return map
      }
      const fromMap = parse(fromFontVariationSettings)
      const toMap = parse(toFontVariationSettings)
      return Array.from(fromMap.entries()).map(([axis, fromValue]) => ({
        axis,
        fromValue,
        toValue: toMap.get(axis) ?? fromValue,
      }))
    }, [fromFontVariationSettings, toFontVariationSettings])

    useAnimationFrame(() => {
      if (prefersReducedMotion || !dirtyRef.current || !containerRef.current) {
        return
      }
      dirtyRef.current = false
      const { x: mx, y: my } = mousePos.current

      letterRefs.current.forEach((el) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dist = Math.hypot(mx - cx, my - cy)

        if (dist >= radius) {
          el.style.fontVariationSettings = fromFontVariationSettings
          return
        }

        const norm = Math.min(Math.max(1 - dist / radius, 0), 1)
        const factor =
          falloff === "exponential"
            ? norm ** 2
            : falloff === "gaussian"
            ? Math.exp(-((dist / (radius / 2)) ** 2) / 2)
            : norm

        const interpolated = parsedSettings
          .map(({ axis, fromValue, toValue }) => {
            const v = fromValue + (toValue - fromValue) * factor
            return `'${axis}' ${v.toFixed(1)}`
          })
          .join(", ")

        el.style.fontVariationSettings = interpolated
      })
    })

    const words = String(children).split(" ")
    const totalChars = words.reduce((sum, word) => sum + word.length, 0)
    let charIndex = 0

    useEffect(() => {
      letterRefs.current.length = totalChars
    }, [totalChars])

    return (
      <span ref={ref} className={`inline-block ${className}`} {...props}>
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {word.split("").map((char) => {
              const idx = charIndex++
              return (
                <motion.span
                  key={idx}
                  ref={(el) => {
                    letterRefs.current[idx] = el
                  }}
                  className="inline-block"
                  style={{ fontVariationSettings: fromFontVariationSettings }}
                >
                  {char}
                </motion.span>
              )
            })}
            {wIdx < words.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
        <span className="sr-only">{children}</span>
      </span>
    )
  }
)

VariableFontCursorProximity.displayName = "VariableFontCursorProximity"
export default VariableFontCursorProximity