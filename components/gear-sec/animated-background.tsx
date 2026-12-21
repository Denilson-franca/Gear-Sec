"use client"

import { useEffect, useRef } from "react"

type Hex = { x: number; y: number; z: number; r: number; s: number; ph: number }

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv?.getContext("2d")
    if (!cv || !ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let W = 0
    let H = 0
    let last = 0
    let raf = 0
    const t0 = performance.now()
    const hexes: Hex[] = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 0.7,
      r: 8 + Math.random() * 26,
      s: (Math.random() - 0.5) * 0.4,
      ph: Math.random() * Math.PI * 2,
    }))

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = window.innerWidth
      H = window.innerHeight
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const hex = (x: number, y: number, r: number, a: number) => {
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const k = a + (i * Math.PI) / 3
        ctx.lineTo(x + r * Math.cos(k), y + r * Math.sin(k))
      }
      ctx.closePath()
    }

    const terrain = (t: number) => {
      const rows = 22
      const cols = 46
      const horizon = H * 0.42
      const base = H * 1.05
      const fov = 1.6
      for (let j = 0; j < rows; j++) {
        const z = 1 - j / rows
        const y0 = horizon + (base - horizon) * Math.pow(1 - z, 1.8)
        const amp = 70 * (1 - z) + 14
        ctx.beginPath()
        for (let i = 0; i <= cols; i++) {
          const u = i / cols - 0.5
          const x = W / 2 + u * W * fov * (0.35 + (1 - z) * 0.9)
          const h =
            Math.sin(u * 7 + t * 0.6 + j * 0.35) * Math.cos(u * 3.1 - t * 0.35 + j * 0.2) +
            0.6 * Math.sin(u * 13 - t * 0.9)
          const y = y0 - Math.max(0, h) * amp
          if (i) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
        }
        const a = 0.08 + (1 - z) * 0.32
        ctx.strokeStyle = j % 2 ? `rgba(80,230,230,${a})` : `rgba(170,90,255,${a * 0.9})`
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - last < 33) return
      last = now
      const t = (now - t0) / 1000

      const g = ctx.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, "#07050a")
      g.addColorStop(0.55, "#12060d")
      g.addColorStop(1, "#0a0a0a")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)

      ctx.globalCompositeOperation = "lighter"
      const rg = ctx.createRadialGradient(W * 0.7, H * 0.35, 0, W * 0.7, H * 0.35, Math.max(W, H) * 0.6)
      rg.addColorStop(0, "rgba(255,26,92,0.16)")
      rg.addColorStop(1, "rgba(255,26,92,0)")
      ctx.fillStyle = rg
      ctx.fillRect(0, 0, W, H)

      for (let k = 0; k < 7; k++) {
        const y = H * (0.18 + k * 0.07) + Math.sin(t * 0.4 + k) * 6
        ctx.strokeStyle = `rgba(255,26,92,${0.05 + 0.03 * Math.sin(t + k)})`
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y + (k - 3) * 14)
        ctx.stroke()
      }

      terrain(t)

      for (const h of hexes) {
        const x = ((h.x + t * 0.01 * h.s + 1) % 1) * W
        const y = h.y * H + Math.sin(t * 0.5 + h.ph) * 12 * h.z
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.3 + h.ph)
        hex(x, y, h.r * h.z, t * 0.2 * h.s + h.ph)
        ctx.strokeStyle = `rgba(255,26,92,${(0.12 + 0.28 * pulse) * h.z})`
        ctx.lineWidth = 1.5 * h.z
        ctx.stroke()
        if (pulse > 0.85) {
          ctx.fillStyle = `rgba(255,40,100,${0.18 * h.z})`
          ctx.fill()
        }
      }

      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = "rgba(10,10,10,0.38)"
      ctx.fillRect(0, 0, W, H)

      if (reduce) cancelAnimationFrame(raf)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame)
    }

    size()
    window.addEventListener("resize", size)
    document.addEventListener("visibilitychange", onVisibility)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", size)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 block h-screen w-screen"
    />
  )
}
