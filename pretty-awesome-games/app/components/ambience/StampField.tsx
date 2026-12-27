"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import type { AmbienceProps } from "./types"
import styles from "./SmokeField.module.css"

interface StampFieldProps extends AmbienceProps {
  /** The print, as an image with a transparent background. */
  src: string
  /** Seconds between two stamps. */
  every?: number
}

interface Stamp {
  x: number
  y: number
  size: number
  angle: number
  age: number
}

/** Seconds: the press itself, how long the ink stays, and how long it takes to dry away. */
const PRESS = 0.13
const STAY = 7
const FADE = 3
const RESOLUTION = 1.5

const random = (min: number, max: number) => min + Math.random() * (max - min)

/**
 * A rubber stamp comes down on the paper every so often, somewhere new each
 * time, and the ink slowly fades. Behind the characters like every ambience.
 * Each frame is a handful of drawImage calls, and between two stamps nothing
 * on the canvas changes shape, only its alpha.
 */
const StampField: React.FC<StampFieldProps> = ({ src, active, paused = false, every = 1.15, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const control = useRef<{ start: () => void; stop: () => void } | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d", { alpha: true })
    if (!canvas || !ctx) return

    const print = new Image()
    print.src = src

    let width = 0
    let height = 0
    let stamps: Stamp[] = []
    let wait = 0
    let frame = 0
    let running = false
    let last = 0

    /** Away from the stamps that are still there; of a few tries the one with the most room wins. */
    const place = (age: number): Stamp => {
      const size = random(0.09, 0.13) * Math.min(Math.max(width, 560), 1100)
      let best = { x: 0, y: 0, room: -1 }
      for (let i = 0; i < 8; i++) {
        const x = random(0.04, 0.96) * width
        const y = random(0.06, 0.94) * height
        if (y < 0.36 * height && x > 0.3 * width && x < 0.7 * width) continue /* the game's lettering stands there on the home page */
        const room = stamps.reduce((least, s) => Math.min(least, Math.hypot(s.x - x, s.y - y)), 1e6)
        if (room > best.room) best = { x, y, room }
      }
      return { x: best.x, y: best.y, size, angle: random(-0.45, 0.45), age }
    }

    const resize = () => {
      if (canvas.clientWidth === 0 || canvas.clientHeight === 0) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * RESOLUTION)
      canvas.height = Math.round(height * RESOLUTION)
      stamps = []
      const count = Math.floor((STAY + FADE) / every)
      for (let i = 0; i < count; i++) stamps.push(place(PRESS + i * every))
    }

    const draw = (now: number) => {
      if (!running) return
      frame = requestAnimationFrame(draw)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!print.complete || print.naturalWidth === 0) return

      stamps.forEach((s) => (s.age += dt))
      stamps = stamps.filter((s) => s.age < PRESS + STAY + FADE)
      wait -= dt
      if (wait <= 0) {
        stamps.push(place(0))
        wait = every * random(0.75, 1.25)
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of stamps) {
        const press = Math.min(1, s.age / PRESS)
        const size = s.size * (1 + 0.45 * (1 - press) * (1 - press)) * RESOLUTION
        const tall = (size * print.naturalHeight) / print.naturalWidth
        const cos = Math.cos(s.angle)
        const sin = Math.sin(s.angle)
        ctx.setTransform(cos, sin, -sin, cos, s.x * RESOLUTION, s.y * RESOLUTION)
        ctx.globalAlpha = 0.85 * press * Math.min(1, (PRESS + STAY + FADE - s.age) / FADE)
        ctx.drawImage(print, -size / 2, -tall / 2, size, tall)
      }
      ctx.globalAlpha = 1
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
  }, [src, every, reduceMotion])

  /* Start and stop without tearing down, so pausing leaves the stamps where they are. */
  useEffect(() => {
    if (reduceMotion) return
    const sync = () => {
      if (active && !paused && !document.hidden) control.current?.start()
      else control.current?.stop()
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => document.removeEventListener("visibilitychange", sync)
  }, [active, paused, reduceMotion, src])

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className ?? ""}`} aria-hidden="true" />
}

export default StampField
