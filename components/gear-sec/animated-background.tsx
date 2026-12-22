"use client"

import { useEffect, useRef } from "react"

type Hex = { x: number; y: number; z: number; r: number; s: number; ph: number }
type PNode = { x: number; y: number; vx: number; vy: number; r: number }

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

    const mouse = { x: -9999, y: -9999, active: false }
    let nodes: PNode[] = []

    const seed = () => {
      const count = Math.round(Math.min(110, Math.max(40, (W * H) / 16000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 0.8 + Math.random() * 1.4,
      }))
    }

    const plexus = () => {
      const link = 120
      const reach = 190
      for (const n of nodes) {
        if (mouse.active) {
          const dx = mouse.x - n.x
          const dy = mouse.y - n.y
          const d = Math.hypot(dx, dy)
          if (d < reach && d > 1) {
            n.vx += (dx / d) * 0.012
            n.vy += (dy / d) * 0.012
          }
        }
        n.vx *= 0.985
        n.vy *= 0.985
        const sp = Math.hypot(n.vx, n.vy)
        if (sp < 0.08) {
          n.vx += (Math.random() - 0.5) * 0.05
          n.vy += (Math.random() - 0.5) * 0.05
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = W + 20
        if (n.x > W + 20) n.x = -20
        if (n.y < -20) n.y = H + 20
        if (n.y > H + 20) n.y = -20
      }
      ctx.lineWidth = 0.6
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          if (dx > link || dx < -link) continue
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < link) {
            ctx.strokeStyle = `rgba(255,80,130,${0.1 * (1 - d / link)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      if (mouse.active) {
        ctx.lineWidth = 0.9
        for (const n of nodes) {
          const d = Math.hypot(mouse.x - n.x, mouse.y - n.y)
          if (d < reach) {
            const k = 1 - d / reach
            ctx.strokeStyle = `rgba(255,255,255,${0.45 * k})`
            ctx.beginPath()
            ctx.moveTo(mouse.x, mouse.y)
            ctx.lineTo(n.x, n.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        const near = mouse.active ? Math.max(0, 1 - Math.hypot(mouse.x - n.x, mouse.y - n.y) / reach) : 0
        ctx.fillStyle = near > 0 ? `rgba(255,255,255,${0.5 + 0.5 * near})` : "rgba(255,90,140,0.55)"
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + near * 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = e.pointerType === "mouse"
    }
    const onLeave = () => {
      mouse.active = false
    }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = window.innerWidth
      H = window.innerHeight
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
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

      plexus()

      if (reduce) cancelAnimationFrame(raf)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame)
    }

    size()
    window.addEventListener("resize", size)
    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    document.addEventListener("visibilitychange", onVisibility)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", size)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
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
