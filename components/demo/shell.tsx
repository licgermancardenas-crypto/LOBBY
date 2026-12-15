"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import {
  Bell, Bookmark, Briefcase, Building2, CalendarDays, Gamepad2, Home, Lock, MessageCircle,
  RotateCcw, Search, Settings, User, Users, X,
} from "lucide-react"
import { Wordmark } from "@/components/brand/wordmark"
import { NOTIFICATIONS, CONVERSATIONS } from "@/lib/demo/data"
import { useDemo, VISITOR_DEEP_LIMIT, type GateReason } from "@/lib/demo/store"
import { Avatar, Button, ButtonLink } from "./ui"
import { cn } from "@/components/ui/utils"

const NAV = [
  { href: "/demo/inicio", label: "Inicio", icon: Home },
  { href: "/demo/personas", label: "Personas", icon: Users },
  { href: "/demo/empresas", label: "Empresas", icon: Building2 },
  { href: "/demo/empleos", label: "Empleos", icon: Briefcase },
  { href: "/demo/juegos", label: "Juegos", icon: Gamepad2 },
  { href: "/demo/eventos", label: "Eventos", icon: CalendarDays },
]
const NAV_ME = [
  { href: "/demo/mensajes", label: "Mensajes", icon: MessageCircle, badge: "msg" },
  { href: "/demo/notificaciones", label: "Notificaciones", icon: Bell, badge: "notif" },
  { href: "/demo/guardados", label: "Guardados", icon: Bookmark },
  { href: "/demo/ajustes", label: "Ajustes", icon: Settings },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const d = useDemo()
  const [q, setQ] = useState("")
  const unreadMsgs = CONVERSATIONS.filter((c) => c.unread).length
  const unreadNotifs = d.readNotifications ? 0 : NOTIFICATIONS.length

  const link = (item: { href: string; label: string; icon: React.ComponentType<{ size?: number }>; badge?: string }) => {
    const active = path.startsWith(item.href)
    const locked = d.access === "visitor" && !!item.badge
    const count = item.badge === "msg" ? unreadMsgs : item.badge === "notif" ? unreadNotifs : 0
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 h-10 text-sm transition",
          active ? "bg-[var(--muted)] text-[var(--cream)] font-semibold" : "text-[var(--muted-foreground)] hover:text-[var(--cream)] hover:bg-[var(--muted)]/60",
        )}
      >
        <item.icon size={18} />
        <span className="flex-1">{item.label}</span>
        {locked ? <Lock size={13} /> : count > 0 && d.access !== "visitor" ? (
          <span className="min-w-5 h-5 px-1 grid place-items-center rounded-full bg-[var(--pink)] text-[10px] font-bold text-white">{count}</span>
        ) : null}
      </Link>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-[var(--border)] px-4 py-5 sticky top-0 h-screen">
        <Link href="/demo" className="text-[var(--cream)] px-2 mb-6"><Wordmark className="h-7 w-auto" /></Link>
        <nav className="space-y-1">{NAV.map(link)}</nav>
        <div className="my-4 border-t border-[var(--border)]" />
        <nav className="space-y-1">{NAV_ME.map(link)}</nav>
        <div className="mt-auto">
          {d.access === "visitor" ? (
            <div className="rounded-2xl bg-[var(--muted)] p-4 space-y-3">
              <p className="text-sm font-semibold">Estás de visita.</p>
              <p className="text-xs text-[var(--muted-foreground)]">Creá tu perfil para conectar, escribir y postularte.</p>
              <ButtonLink href="/demo/entrar" className="w-full">Crear cuenta</ButtonLink>
            </div>
          ) : (
            <Link href="/demo/perfil" className="flex items-center gap-3 rounded-xl p-2 hover:bg-[var(--muted)]">
              <Avatar name={d.me.name || "Yo"} hue={d.me.hue} size={36} empty={!d.me.hasPhoto} />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{d.me.name || "Tu perfil"}</p>
                <p className={cn("text-xs", d.access === "draft" ? "text-[var(--peach)]" : "text-emerald-300")}>
                  {d.access === "draft" ? `Borrador · faltan ${d.missing.length}` : "Perfil público"}
                </p>
              </div>
            </Link>
          )}
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur">
          <div className="h-16 px-4 sm:px-6 flex items-center gap-3">
            <Link href="/demo" className="lg:hidden text-[var(--cream)]"><Wordmark className="h-6 w-auto" /></Link>
            <form
              className="flex-1 max-w-xl"
              onSubmit={(e) => { e.preventDefault(); router.push(`/demo/buscar?q=${encodeURIComponent(q)}`) }}
            >
              <label className="flex items-center gap-2 h-10 rounded-xl border border-[var(--border)] bg-[var(--muted)] px-3 focus-within:border-[var(--lilac)]">
                <Search size={16} className="text-[var(--muted-foreground)]" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Buscar personas, empresas, juegos, empleos…"
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-[var(--muted-foreground)]/70"
                />
              </label>
            </form>
            {d.access === "visitor" ? (
              <div className="flex gap-2">
                <ButtonLink href="/demo/entrar" variant="ghost" className="hidden sm:inline-flex">Iniciar sesión</ButtonLink>
                <ButtonLink href="/demo/entrar">Crear perfil</ButtonLink>
              </div>
            ) : (
              <Link href="/demo/perfil" className="lg:hidden"><Avatar name={d.me.name || "Yo"} hue={d.me.hue} size={34} empty={!d.me.hasPhoto} /></Link>
            )}
          </div>
          {d.access === "draft" && (
            <Link href="/demo/perfil" className="block bg-gradient-to-r from-[var(--purple)] to-[var(--lilac)] px-4 sm:px-6 py-2 text-sm">
              <span className="font-semibold">Tu perfil está en borrador.</span>{" "}
              Completá {d.missing.length} {d.missing.length === 1 ? "misión" : "misiones"} para aparecer en búsquedas y postularte →
            </Link>
          )}
        </header>

        {/* Mobile nav */}
        <nav className="lg:hidden flex gap-1 overflow-x-auto px-3 py-2 border-b border-[var(--border)]">
          {[...NAV, ...NAV_ME].map((i) => (
            <Link key={i.href} href={i.href} className={cn("shrink-0 rounded-lg px-3 py-1.5 text-sm", path.startsWith(i.href) ? "bg-[var(--muted)] font-semibold" : "text-[var(--muted-foreground)]")}>
              {i.label}
            </Link>
          ))}
        </nav>

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-6xl w-full mx-auto">{children}</main>
      </div>

      <GateModal />
      <DemoSwitcher />
    </div>
  )
}

const GATE_COPY: Record<GateReason, string> = {
  connect: "conectar", message: "enviar mensajes", apply: "postularte", react: "reaccionar",
  comment: "comentar", save: "guardar", browse: "seguir explorando", follow: "marcar asistencia",
}

export function GateModal() {
  const d = useDemo()
  const router = useRouter()
  if (!d.gate) return null
  const close = () => d.setGate(null)
  const visitor = d.access === "visitor"
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4" onClick={close}>
      <div role="dialog" aria-modal className="relative w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6" onClick={(e) => e.stopPropagation()}>
        <button onClick={close} className="absolute right-4 top-4 text-[var(--muted-foreground)]" aria-label="Cerrar"><X size={18} /></button>
        <div className="size-12 grid place-items-center rounded-2xl bg-gradient-to-br from-[var(--purple)] to-[var(--lilac)] mb-4">
          <Lock size={20} />
        </div>
        {visitor ? (
          <>
            <h2 className="text-2xl font-bold">Hay más acá adentro.</h2>
            <p className="mt-2 text-[var(--muted-foreground)]">Para {GATE_COPY[d.gate]} necesitás una cuenta. Es gratis y tarda un minuto.</p>
            <div className="mt-6 flex gap-2">
              <Button className="flex-1" onClick={() => { close(); router.push("/demo/entrar") }}>Crear cuenta</Button>
              <Button variant="secondary" onClick={close}>Ahora no</Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold">Terminá tu perfil primero.</h2>
            <p className="mt-2 text-[var(--muted-foreground)]">
              Para {GATE_COPY[d.gate]} tu perfil tiene que ser público. Así cuidamos la calidad para recruiters y para vos. Te falta:
            </p>
            <ul className="mt-4 space-y-2">
              {d.missing.map((m) => (
                <li key={m.id} className="flex items-center gap-2 text-sm"><span className="size-1.5 rounded-full bg-[var(--peach)]" />{m.label}</li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2">
              <Button className="flex-1" onClick={() => { close(); router.push("/demo/perfil") }}>Ir a mis misiones</Button>
              <Button variant="secondary" onClick={close}>Después</Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/** Límite de navegación profunda para visitantes (documento maestro §6). */
export function useDeepBrowse() {
  const d = useDemo()
  const blocked = d.access === "visitor" && d.deepViews > VISITOR_DEEP_LIMIT
  return { blocked, count: d.countDeepView }
}

export function DeepBrowseWall() {
  return (
    <div className="relative">
      <div className="pointer-events-none select-none blur-sm opacity-40 space-y-4" aria-hidden>
        {[0, 1, 2].map((i) => <div key={i} className="h-40 rounded-2xl bg-[var(--card)]" />)}
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <div className="max-w-md text-center rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8">
          <h2 className="text-2xl font-bold">There&apos;s always something new to discover.</h2>
          <p className="mt-2 text-[var(--muted-foreground)]">Ya viste {VISITOR_DEEP_LIMIT} perfiles como visitante. Creá tu cuenta para seguir explorando Lobby.</p>
          <ButtonLink href="/demo/entrar" className="mt-6">Crear cuenta gratis</ButtonLink>
        </div>
      </div>
    </div>
  )
}

function DemoSwitcher() {
  const d = useDemo()
  const [open, setOpen] = useState(false)
  const states = [
    { id: "visitor", label: "Visitante" },
    { id: "draft", label: "Borrador" },
    { id: "public", label: "Público" },
  ] as const
  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--ink)] p-3 shadow-2xl w-64">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--pink)]">Modo demo</p>
            <button onClick={() => setOpen(false)} aria-label="Cerrar"><X size={14} /></button>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {states.map((s) => (
              <button
                key={s.id}
                onClick={() => d.setAccess(s.id)}
                className={cn("rounded-lg py-1.5 text-xs font-semibold", d.access === s.id ? "bg-[var(--lilac)] text-white" : "bg-[var(--muted)] text-[var(--muted-foreground)]")}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button onClick={() => d.reset()} className="mt-2 w-full flex items-center justify-center gap-1 text-xs text-[var(--muted-foreground)] hover:text-[var(--cream)] py-1">
            <RotateCcw size={12} /> Reiniciar demo
          </button>
          <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">Datos ficticios, guardados en este navegador.</p>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="rounded-full border border-[var(--border)] bg-[var(--ink)] px-4 h-9 text-xs font-semibold shadow-xl flex items-center gap-2">
          <User size={13} /> Demo: {states.find((s) => s.id === d.access)?.label}
        </button>
      )}
    </div>
  )
}
