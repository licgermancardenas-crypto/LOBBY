"use client"

import Link from "next/link"
import { Bookmark, BookmarkCheck, Briefcase, Calendar, MapPin, Users } from "lucide-react"
import { DEMO_TODAY, companyBy, gameBy, type Company, type Game, type Job, type LobbyEvent, type Person } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"
import { Avatar, BadgeIcon, Banner, Card, Chip, StatusPill } from "./ui"
import { cn } from "@/components/ui/utils"

export function SaveButton({ kind, id }: { kind: "job" | "person" | "company" | "game" | "event"; id: string }) {
  const { isSaved, toggleSave } = useDemo()
  const on = isSaved(kind, id)
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSave(kind, id) }}
      aria-label={on ? "Quitar de guardados" : "Guardar"}
      className={cn("size-9 grid place-items-center rounded-lg hover:bg-[var(--muted)]", on ? "text-[var(--pink)]" : "text-[var(--muted-foreground)]")}
    >
      {on ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
    </button>
  )
}

export function PersonCard({ p }: { p: Person }) {
  return (
    <Link href={`/demo/p/${p.handle}`} className="block group">
      <Card className="overflow-hidden h-full transition group-hover:border-[var(--lilac)]">
        <Banner hue={p.hue} className="h-16" />
        <div className="px-4 pb-4 -mt-7">
          <div className="flex items-end justify-between">
            <Avatar name={p.name} hue={p.hue} size={56} className="ring-4 ring-[var(--card)]" />
            <div className="flex gap-1">{p.badges.slice(0, 3).map((b) => <BadgeIcon key={b} id={b} size={24} />)}</div>
          </div>
          <p className="mt-2 font-semibold leading-tight">{p.name}</p>
          <p className="text-xs text-[var(--muted-foreground)]">@{p.handle}</p>
          <p className="text-sm mt-1">{p.roles.join(" · ")} <span className="text-[var(--muted-foreground)]">· {p.seniority}</span></p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1 flex items-center gap-1"><MapPin size={12} />{p.city}, {p.country}</p>
          <div className="mt-3 flex items-center justify-between">
            <StatusPill status={p.availability.status} />
            <span className="text-xs text-[var(--muted-foreground)]">{p.games.length} juegos</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}

export function CompanyCard({ c }: { c: Company }) {
  return (
    <Link href={`/demo/empresas/${c.slug}`} className="block group">
      <Card className="p-4 h-full flex gap-4 transition group-hover:border-[var(--lilac)]">
        <Avatar name={c.name} hue={c.hue} size={56} square />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold">{c.name}</p>
            {c.hiring && <Chip className="!text-[var(--pink)] !border-[var(--pink)]/40">Contratando</Chip>}
          </div>
          <p className="text-xs text-[var(--muted-foreground)]">{c.kind} · {c.city}, {c.country} · {c.size}</p>
          <p className="text-sm mt-2 text-[var(--cream)]/90">{c.tagline}</p>
        </div>
      </Card>
    </Link>
  )
}

export function JobCard({ j }: { j: Job }) {
  const c = companyBy(j.company)!
  const { applications } = useDemo()
  const applied = applications.some((a) => a.job === j.id)
  return (
    <Link href={`/demo/empleos/${j.id}`} className="block group">
      <Card className="p-4 flex gap-4 transition group-hover:border-[var(--lilac)]">
        <Avatar name={c.name} hue={c.hue} size={48} square />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{j.title}</p>
          <p className="text-sm text-[var(--muted-foreground)]">{c.name}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip>{j.seniority}</Chip><Chip>{j.type}</Chip><Chip>{j.mode}</Chip>
            <Chip><MapPin size={11} />{j.location}</Chip>
            {j.salary && <Chip className="!text-[var(--peach)]">{j.salary}</Chip>}
          </div>
          <p className="mt-2 text-xs text-[var(--muted-foreground)]">
            hace {j.postedDays} d · {j.applicants} postulantes
            {applied && <span className="ml-2 text-emerald-300 font-semibold">✓ Postulado</span>}
          </p>
        </div>
        <SaveButton kind="job" id={j.id} />
      </Card>
    </Link>
  )
}

export function GameCover({ g, className }: { g: Game; className?: string }) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-xl", className)}
      style={{ backgroundImage: `radial-gradient(circle at 30% 30%, hsl(${g.hue + 30} 90% 70% / .7), transparent 45%), linear-gradient(160deg, hsl(${g.hue} 60% 35%), hsl(${g.hue + 50} 55% 18%))` }}
    >
      <span className="absolute bottom-2 left-3 right-3 font-[family-name:var(--font-heading)] font-semibold text-white drop-shadow leading-tight">
        {g.title}
      </span>
    </div>
  )
}

const STATUS_COLOR: Record<string, string> = {
  Lanzado: "text-emerald-300", "Early Access": "text-[var(--peach)]", "En desarrollo": "text-sky-300", Cancelado: "text-[var(--muted-foreground)]",
}

export function GameCard({ g }: { g: Game }) {
  const c = companyBy(g.company)
  return (
    <Link href={`/demo/juegos/${g.slug}`} className="block group">
      <Card className="p-3 h-full transition group-hover:border-[var(--lilac)]">
        <GameCover g={g} className="aspect-[16/9]" />
        <div className="mt-3 px-1">
          <p className="text-xs text-[var(--muted-foreground)]">{c?.name} · {g.year}</p>
          <p className={cn("text-xs font-semibold mt-1", STATUS_COLOR[g.status])}>● {g.status}</p>
          <div className="mt-2 flex flex-wrap gap-1">{g.platforms.map((p) => <Chip key={p}>{p}</Chip>)}</div>
        </div>
      </Card>
    </Link>
  )
}

export function GameStatusText({ status }: { status: string }) {
  return <span className={cn("text-xs font-semibold", STATUS_COLOR[status])}>● {status}</span>
}

export function EventCard({ e }: { e: LobbyEvent }) {
  const { events, toggleEvent } = useDemo()
  const going = !!events[e.slug]
  const d = new Date(e.date + "T12:00:00")
  const past = d < DEMO_TODAY
  return (
    <Card className="overflow-hidden flex flex-col">
      <div className="h-24 relative" style={{ backgroundImage: `linear-gradient(120deg, hsl(${e.hue} 60% 35%), hsl(${e.hue + 40} 70% 55%))` }}>
        <div className="absolute top-3 left-3 rounded-xl bg-[var(--ink)]/80 backdrop-blur px-3 py-1.5 text-center">
          <p className="text-[10px] uppercase tracking-widest text-[var(--lavender)]">{d.toLocaleDateString("es", { month: "short" })}</p>
          <p className="text-lg font-bold leading-none">{d.getDate()}</p>
        </div>
        <span className="absolute top-3 right-3"><Chip className="bg-[var(--ink)]/70">{e.kind}</Chip></span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="font-semibold">{e.name}</p>
        <p className="text-xs text-[var(--muted-foreground)] flex items-center gap-1 mt-1"><MapPin size={12} />{e.city}, {e.country}</p>
        <p className="text-sm mt-2 text-[var(--cream)]/80 flex-1">{e.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-[var(--muted-foreground)] flex items-center gap-1"><Users size={12} />{e.attendees + (going ? 1 : 0)} en Lobby</span>
          {past ? (
            <span className="text-xs text-[var(--muted-foreground)] flex items-center gap-1"><Calendar size={12} />Finalizado</span>
          ) : (
            <button
              onClick={() => toggleEvent(e.slug)}
              className={cn("text-sm font-semibold rounded-lg px-3 h-8 border", going ? "border-emerald-400/40 text-emerald-300" : "border-[var(--border)] hover:border-[var(--lilac)]")}
            >
              {going ? "✓ Asistiré" : "Asistiré"}
            </button>
          )}
        </div>
      </div>
    </Card>
  )
}

export function MiniGameRow({ slug, role, company, start, end }: { slug: string; role: string; company: string; start: string; end?: string }) {
  const g = gameBy(slug)
  if (!g) return null
  const c = companyBy(company)
  return (
    <Link href={`/demo/juegos/${g.slug}`} className="flex gap-3 items-center group">
      <GameCover g={{ ...g, title: "" }} className="size-14 shrink-0" />
      <div className="min-w-0">
        <p className="font-semibold group-hover:text-[var(--lilac)]">{g.title}</p>
        <p className="text-sm text-[var(--muted-foreground)]">{role} · {c?.name ?? company}</p>
        <p className="text-xs text-[var(--muted-foreground)] flex items-center gap-2"><Briefcase size={11} />{start.slice(0, 4)}–{end ? end.slice(0, 4) : "hoy"} · <GameStatusText status={g.status} /></p>
      </div>
    </Link>
  )
}
