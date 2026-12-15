"use client"

// Planeta de la comunidad Lobby: globo de puntos en canvas (sin dependencias),
// países iluminados con los colores neón de los botones de la mascota y
// etiquetas HTML que siguen la rotación. Se puede arrastrar.

import { useEffect, useRef } from "react"
import { isLand } from "@/lib/landing/land-mask"
import { formatPeople, type CommunityRegion } from "@/lib/landing/community"

export const ACCENTS: Record<CommunityRegion["accent"], string> = {
  blue: "#5b7cff",
  cyan: "#3fd8f7",
  violet: "#a06bff",
  pink: "#ff5cc0",
  peach: "#ffd9a8",
}

const TILT = (-16 * Math.PI) / 180 // inclinación del eje (muestra un poco más del norte)
const START_LON = -45 // longitud centrada al inicio: América y Europa/África
const SPEED = 5 // grados por segundo
const DEG = Math.PI / 180

// Puntos de tierra sobre una espiral de Fibonacci (distribución uniforme).
function landPoints(n: number) {
  const pts: [number, number][] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const lat = Math.asin(y) / DEG
    const lon = ((((i * golden) / DEG) % 360) + 360) % 360 - 180
    if (isLand(lat, lon)) pts.push([lat * DEG, lon * DEG])
  }
  return pts
}

function project(lat: number, lon: number, rot: number) {
  const cl = Math.cos(lat)
  const x = cl * Math.sin(lon + rot)
  const y = Math.sin(lat)
  const z = cl * Math.cos(lon + rot)
  return { x, y: y * Math.cos(TILT) - z * Math.sin(TILT), z: y * Math.sin(TILT) + z * Math.cos(TILT) }
}

export function LobbyGlobe({ regions, className = "" }: { regions: CommunityRegion[]; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const wrap = wrapRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext("2d")!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pts = landPoints(22000)
    const markers = regions.map((r) => ({ lat: r.lat * DEG, lon: r.lon * DEG, color: ACCENTS[r.accent] }))

    let size = 0, dpr = 1, raf = 0, last = performance.now(), visible = true
    let rot = -START_LON * DEG
    let drag: { x: number; rot: number } | null = null
    let velocity = 0

    const resize = () => {
      size = wrap.clientWidth
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.height = Math.round(size * dpr)
      canvas.style.width = canvas.style.height = `${size}px`
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) { last = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(wrap)

    function frame(now: number) {
      const dt = Math.min(64, now - last) / 1000
      last = now
      if (!drag) {
        if (Math.abs(velocity) > 0.0005) { rot += velocity; velocity *= 0.94 }
        else if (!reduce) rot += SPEED * DEG * dt
      }
      draw(now)
      if (visible) raf = requestAnimationFrame(frame)
    }

    function draw(now: number) {
      const s = size * dpr
      const cx = s / 2, cy = s / 2, R = s * 0.4
      ctx.clearRect(0, 0, s, s)

      // Atmósfera
      const atm = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.25)
      atm.addColorStop(0, "rgba(160,107,255,0.45)")
      atm.addColorStop(0.35, "rgba(139,110,242,0.16)")
      atm.addColorStop(1, "rgba(139,110,242,0)")
      ctx.fillStyle = atm
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill()

      // Esfera con luz desde arriba a la izquierda (sol del cielo de marca)
      const body = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.5, R * 0.05, cx, cy, R)
      body.addColorStop(0, "#4a2f86")
      body.addColorStop(0.55, "#24153d")
      body.addColorStop(1, "#140b22")
      ctx.fillStyle = body
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()

      // Borde iluminado
      const rim = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R)
      rim.addColorStop(0, "rgba(185,173,237,0)")
      rim.addColorStop(1, "rgba(185,173,237,0.35)")
      ctx.fillStyle = rim
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()

      // Tierra
      const dot = Math.max(1.2, R * 0.0072)
      for (const [lat, lon] of pts) {
        const p = project(lat, lon, rot)
        if (p.z <= 0) continue
        const a = 0.25 + p.z * 0.75
        ctx.fillStyle = `rgba(214,200,255,${a})`
        ctx.fillRect(cx + p.x * R - dot / 2, cy - p.y * R - dot / 2, dot, dot)
      }

      // Puntos de la comunidad
      const pulse = (Math.sin(now / 520) + 1) / 2
      markers.forEach((m, i) => {
        const p = project(m.lat, m.lon, rot)
        const x = cx + p.x * R, y = cy - p.y * R
        const el = labelRefs.current[i]
        if (el) {
          const op = Math.max(0, Math.min(1, (p.z - 0.12) * 3))
          el.style.opacity = String(op)
          el.style.transform = `translate(${x / dpr}px, ${y / dpr}px)`
          const lx = x / dpr
          el.dataset.side = p.x >= 0 || lx < 150 ? (lx > size - 150 ? "left" : "right") : "left"
          el.style.zIndex = String(Math.round(p.z * 100))
          el.style.pointerEvents = op > 0.5 ? "auto" : "none"
        }
        if (p.z <= 0) return
        const k = 0.35 + p.z * 0.65
        const halo = ctx.createRadialGradient(x, y, 0, x, y, R * (0.07 + pulse * 0.03))
        halo.addColorStop(0, m.color + "cc")
        halo.addColorStop(1, m.color + "00")
        ctx.globalAlpha = k
        ctx.fillStyle = halo
        ctx.beginPath(); ctx.arc(x, y, R * 0.1, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = "#fff"
        ctx.beginPath(); ctx.arc(x, y, Math.max(2, R * 0.012), 0, Math.PI * 2); ctx.fill()
        ctx.globalAlpha = 1
      })

      // Arcos de conexión entre países visibles (la red)
      ctx.lineWidth = Math.max(1, R * 0.004)
      for (let i = 0; i < markers.length; i++) {
        const a = markers[i], b = markers[(i + 3) % markers.length]
        const pa = project(a.lat, a.lon, rot), pb = project(b.lat, b.lon, rot)
        if (pa.z <= 0.05 || pb.z <= 0.05) continue
        const ax = cx + pa.x * R, ay = cy - pa.y * R, bx = cx + pb.x * R, by = cy - pb.y * R
        const mx = (ax + bx) / 2, my = (ay + by) / 2
        const lift = 1 + Math.hypot(bx - ax, by - ay) / (R * 3.2)
        const qx = cx + (mx - cx) * lift, qy = cy + (my - cy) * lift
        const g = ctx.createLinearGradient(ax, ay, bx, by)
        g.addColorStop(0, a.color + "00"); g.addColorStop(0.5, a.color + "aa"); g.addColorStop(1, b.color + "00")
        ctx.strokeStyle = g
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(qx, qy, bx, by); ctx.stroke()
      }
    }

    const down = (e: PointerEvent) => { drag = { x: e.clientX, rot }; velocity = 0; canvas.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const next = drag.rot + ((e.clientX - drag.x) / size) * Math.PI
      velocity = next - rot
      rot = next
    }
    const up = () => { drag = null }
    canvas.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      canvas.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
    }
  }, [regions])

  return (
    <div ref={wrapRef} className={`relative aspect-square w-full select-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y"
        role="img"
        aria-label={`Lobby community map: ${regions.map((r) => `${r.country} ${formatPeople(r.people)}`).join(", ")}`}
      />
      {regions.map((r, i) => (
        <div
          key={r.code}
          ref={(el) => { labelRefs.current[i] = el }}
          className={`globe-label absolute left-0 top-0 opacity-0 will-change-transform ${i >= 5 ? "max-md:hidden" : ""}`}
          aria-hidden
        >
          <div className="globe-pill" style={{ ["--accent" as string]: ACCENTS[r.accent] }}>
            <span className="globe-dot" />
            <span className="font-semibold text-[var(--cream)]">{r.country}</span>
            <span className="text-[var(--lavender)]">{formatPeople(r.people)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
