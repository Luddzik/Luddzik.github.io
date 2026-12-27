"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import type { AmbienceProps } from "./types"
import styles from "./SmokeField.module.css"

interface Slip {
  x: number
  y: number
  size: number
  shape: number
  /** Where in its swing it is, how fast it swings and falls. */
  turn: number
  swing: number
  fall: number
}

const RESOLUTION = 1.5
const PAPER = ["#FEEBD0", "#FFF6E6", "#F3D3AC"]
const INK = "#3A1710"

const random = (min: number, max: number) => min + Math.random() * (max - min)

/** One torn slip with empty writing lines, drawn once and then only copied. */
const tear = (paper: string): HTMLCanvasElement => {
  const canvas = document.createElement("canvas")
  canvas.width = 240
  canvas.height = 140
  const ctx = canvas.getContext("2d")
  if (!ctx) return canvas
  ctx.beginPath()
  for (let i = 0; i <= 12; i++) ctx.lineTo(10 + i * 18.3, 12 + random(-4, 4))
  for (let i = 1; i <= 6; i++) ctx.lineTo(230 + random(-2, 2), 12 + i * 19)
  for (let i = 12; i >= 0; i--) ctx.lineTo(10 + i * 18.3, 126 + random(-6, 6))
  ctx.closePath()
  ctx.fillStyle = paper
  ctx.fill()
  ctx.lineJoin = "round"
  ctx.lineWidth = 4
  ctx.strokeStyle = INK
  ctx.stroke()
  ctx.lineCap = "round"
  ctx.lineWidth = 3
  ctx.globalAlpha = 0.28
  for (const y of [52, 84]) {
    ctx.beginPath()
    ctx.moveTo(38, y)
    ctx.lineTo(y === 52 ? 200 : 150, y + random(-2, 2))
    ctx.stroke()
  }
  return canvas
}

/** Answer slips sail down like paper does: from side to side, turning, each at its own pace. */
const SlipField: React.FC<AmbienceProps> = ({ active, paused = false, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const control = useRef<{ start: () => void; stop: () => void } | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d", { alpha: true })
    if (!canvas || !ctx) return

    const shapes = PAPER.map(tear)
    let width = 0
    let height = 0
    let slips: Slip[] = []
    let frame = 0
    let running = false
    let last = 0

    const slip = (y: number): Slip => ({
      /* Down the two sides: in the middle stand the lettering and the cat. */
      x: (Math.random() < 0.5 ? random(0, 0.3) : random(0.7, 1)) * width,
      y,
      size: random(0.07, 0.13) * Math.min(Math.max(width, 620), 1300),
      shape: Math.floor(random(0, shapes.length)),
      turn: random(0, Math.PI * 2),
      swing: random(0.5, 0.9),
      fall: random(16, 34),
    })

    const resize = () => {
      if (canvas.clientWidth === 0 || canvas.clientHeight === 0) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * RESOLUTION)
      canvas.height = Math.round(height * RESOLUTION)
      const count = Math.max(6, Math.min(16, Math.round((width * height) / 80000)))
      slips = Array.from({ length: count }, (_, i) => slip(((i + Math.random()) / count) * height))
    }

    const draw = (now: number) => {
      if (!running) return
      frame = requestAnimationFrame(draw)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      slips.forEach((s, i) => {
        s.turn += dt * s.swing
        /* Falls faster in the middle of a swing and nearly rests at its ends. */
        s.y += dt * s.fall * (0.35 + Math.abs(Math.cos(s.turn)) * 1.1)
        if (s.y - s.size > height) slips[i] = slip(-s.size)
        const x = (s.x + Math.sin(s.turn) * s.size * 0.8) * RESOLUTION
        const angle = Math.cos(s.turn) * 0.42
        const w = s.size * RESOLUTION
        const h = (w * 140) / 240
        ctx.setTransform(Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle), x, s.y * RESOLUTION)
        ctx.drawImage(shapes[s.shape], -w / 2, -h / 2, w, h)
      })
    }

    const start = () => {
      if (running) return
      if (width === 0) resize()
      running = true
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }
    control.current = { start, stop }

    const observer = new ResizeObserver(() => {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize()
    })
    observer.observe(canvas)
    return () => {
      stop()
      control.current = null
      observer.disconnect()
    }
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) return
    const sync = () => {
      if (active && !paused && !document.hidden) control.current?.start()
      else control.current?.stop()
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => document.removeEventListener("visibilitychange", sync)
  }, [active, paused, reduceMotion])

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className ?? ""}`} aria-hidden="true" />
}

export default SlipField
