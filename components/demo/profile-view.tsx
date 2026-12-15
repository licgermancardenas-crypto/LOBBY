"use client"

// Perfil de persona — jerarquía del documento maestro §9:
// header → stats → badges → Availability/Open To → Juegos (héroe) → Skills +
// Global Work → Educación → Portfolio, About, Gaming, Achievements, Eventos.

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  BadgeCheck, Clock, ExternalLink, Globe2, GraduationCap, Languages, MapPin, MessageCircle,
  MoreHorizontal, Pencil, Plane, Trophy, UserPlus, Check,
} from "lucide-react"
import { BADGES, companyBy, compact, eventBy, type Person } from "@/lib/demo/data"
import { ME_HANDLE, useDemo } from "@/lib/demo/store"
import { Avatar, BadgeIcon, Banner, Button, ButtonLink, Card, Chip, Label, SectionTitle, StatusPill } from "./ui"
import { MiniGameRow } from "./cards"

export function ProfileView({ p, missions }: { p: Person; missions?: React.ReactNode }) {
  const d = useDemo()
  const router = useRouter()
  const isMe = p.handle === ME_HANDLE
  const [showBadges, setShowBadges] = useState(false)
  const connected = d.connections.includes(p.handle)
  const pending = d.pending.includes(p.handle)
  const company = p.company ? companyBy(p.company) : undefined
  const name = p.name || "Tu nombre"

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6 min-w-0">
        {/* Header */}
        <Card className="overflow-hidden">
          <Banner hue={p.hue} className="h-36" />
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-12 flex-wrap gap-3">
              <Avatar name={name} hue={p.hue} size={104} empty={!p.hasPhoto} className="ring-4 ring-[var(--card)]" />
              <div className="flex gap-2">
                {isMe ? (
                  <ButtonLink href="/demo/perfil/editar" variant="secondary"><Pencil size={15} />Editar perfil</ButtonLink>
                ) : (
                  <>
                    <Button
                      variant={connected || pending ? "secondary" : "primary"}
                      onClick={() => d.connect(p.handle)}
                      disabled={connected || pending}
                    >
                      {connected ? <><Check size={15} />Conectados</> : pending ? "Solicitud enviada" : <><UserPlus size={15} />Conectar</>}
                    </Button>
                    <Button variant="secondary" onClick={() => d.guard("message") && router.push(`/demo/mensajes?con=${p.handle}`)}>
                      <MessageCircle size={15} />Mensaje
                    </Button>
                    <Button variant="ghost" aria-label="Más"><MoreHorizontal size={18} /></Button>
                  </>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <h1 className="text-3xl font-bold">{name}</h1>
              {p.verified && <BadgeCheck className="text-[var(--lilac)]" size={22} aria-label="Verificado" />}
              {p.pronouns && <span className="text-sm text-[var(--muted-foreground)]">({p.pronouns})</span>}
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">@{p.handle}</p>
            <p className="mt-2 text-lg">
              <span className="font-semibold">{p.roles[0] ?? "Tu rol principal"}</span>
              {p.roles.slice(1).length > 0 && <span className="text-[var(--muted-foreground)]"> · {p.roles.slice(1).join(" · ")}</span>}
              {company && <> en <Link href={`/demo/empresas/${company.slug}`} className="text-[var(--lilac)] hover:underline">{company.name}</Link></>}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted-foreground)]">
              {p.city && <span className="flex items-center gap-1"><MapPin size={14} />{p.city}, {p.country}</span>}
              <span className="flex items-center gap-1"><Clock size={14} />{p.timezone}</span>
              {p.languages.length > 0 && <span className="flex items-center gap-1"><Languages size={14} />{p.languages.map((l) => l.lang).join(", ")}</span>}
            </div>
            {p.bio && <p className="mt-4 max-w-2xl text-[var(--cream)]/90">{p.bio}</p>}

            {/* Badges (máx. 3, sin título de sección) */}
            {p.badges.length > 0 && (
              <div className="mt-4 flex items-center gap-2">
                {p.badges.slice(0, 3).map((b) => <BadgeIcon key={b} id={b} />)}
                <button onClick={() => setShowBadges(!showBadges)} className="text-xs text-[var(--muted-foreground)] hover:text-[var(--cream)] ml-1">
                  {showBadges ? "Ocultar" : "Ver todos"}
                </button>
              </div>
            )}
            {showBadges && (
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                {p.badges.map((b) => (
                  <div key={b} className="flex items-center gap-3 rounded-xl bg-[var(--muted)] p-2">
                    <BadgeIcon id={b} />
                    <div><p className="text-sm font-semibold">{BADGES[b].label}</p><p className="text-xs text-[var(--muted-foreground)]">{BADGES[b].desc}</p></div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border)]">
            {[
              ["Años de exp.", p.years ?? "—"],
              ["Juegos", p.games.length],
              ["Skills", p.skills.length],
              ["Seniority", p.seniority || "—"],
            ].map(([k, v], i) => (
              <div key={k as string} className={`p-4 text-center ${i > 0 ? "sm:border-l" : ""} ${i % 2 ? "border-l" : ""} border-[var(--border)]`}>
                <p className="text-xl font-bold">{v}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{k}</p>
              </div>
            ))}
          </div>
        </Card>

        {missions}

        {/* Juegos — portfolio héroe */}
        <Card className="p-6">
          <SectionTitle title="Juegos" action={isMe ? <Link href="/demo/perfil/editar#juegos" className="text-sm text-[var(--lilac)]">+ Agregar</Link> : undefined} />
          {p.games.length ? (
            <div className="grid sm:grid-cols-2 gap-5">{p.games.map((g, i) => <MiniGameRow key={i} slug={g.game} role={g.role} company={g.company} start={g.start} end={g.end} />)}</div>
          ) : (
            <p className="text-sm text-[var(--muted-foreground)]">Todavía no hay juegos. Los juegos son el centro de tu portfolio en Lobby.</p>
          )}
        </Card>

        {/* Métricas de creador (integra lo existente: canales verificados) */}
        {p.creatorStats && (
          <Card className="p-6">
            <SectionTitle title="Audiencia" action={<Link href={`/${p.handle}/kit`} className="text-sm text-[var(--lilac)] flex items-center gap-1">Media kit <ExternalLink size={13} /></Link>} />
            <div className="grid sm:grid-cols-3 gap-3">
              {p.creatorStats.map((s) => (
                <div key={s.platform} className="rounded-xl bg-[var(--muted)] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{s.platform}</p>
                    {s.verified ? <span className="text-[10px] font-semibold text-emerald-300 flex items-center gap-1"><BadgeCheck size={12} />Verificado</span> : <span className="text-[10px] text-[var(--muted-foreground)]">Declarado</span>}
                  </div>
                  <p className="text-2xl font-bold mt-2">{compact(s.followers)}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">seguidores · {compact(s.avgViews)} vistas prom.</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <SectionTitle title="Skills" />
            <div className="flex flex-wrap gap-2">
              {p.skills.length ? p.skills.map((s) => <Chip key={s} className="!text-[var(--cream)]">{s}</Chip>) : <p className="text-sm text-[var(--muted-foreground)]">Sin skills todavía.</p>}
            </div>
          </Card>
          <Card className="p-6">
            <SectionTitle title="Educación" />
            {p.education.length ? p.education.map((e, i) => (
              <div key={i} className="flex gap-3 mb-3 last:mb-0">
                <div className="size-10 rounded-xl bg-[var(--muted)] grid place-items-center text-[var(--lilac)]"><GraduationCap size={18} /></div>
                <div><p className="font-semibold text-sm">{e.institution}</p><p className="text-sm text-[var(--muted-foreground)]">{e.degree}</p><p className="text-xs text-[var(--muted-foreground)]">{e.start}–{e.end ?? "hoy"}</p></div>
              </div>
            )) : <p className="text-sm text-[var(--muted-foreground)]">Opcional.</p>}
          </Card>
        </div>

        {(p.achievements.length > 0 || p.events.length > 0) && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <SectionTitle title="Logros" />
              {p.achievements.length ? p.achievements.map((a, i) => (
                <div key={i} className="flex gap-3 mb-3 last:mb-0">
                  <div className="size-10 rounded-xl bg-[var(--peach)]/15 grid place-items-center text-[var(--peach)]"><Trophy size={18} /></div>
                  <div><p className="font-semibold text-sm">{a.title}</p><p className="text-xs text-[var(--muted-foreground)]">{a.kind} · {a.year}</p></div>
                </div>
              )) : <p className="text-sm text-[var(--muted-foreground)]">—</p>}
            </Card>
            <Card className="p-6">
              <SectionTitle title="Eventos" />
              {p.events.length ? p.events.map((e) => {
                const ev = eventBy(e.event)
                return ev ? (
                  <div key={e.event} className="flex items-center justify-between mb-2 last:mb-0 text-sm">
                    <span>{ev.name}</span>
                    <Chip active={e.state === "Asistiré"}>{e.state}</Chip>
                  </div>
                ) : null
              }) : <p className="text-sm text-[var(--muted-foreground)]">—</p>}
            </Card>
          </div>
        )}
      </div>

      {/* Columna lateral: lo que más mira un recruiter */}
      <aside className="space-y-6">
        <Card className="p-5">
          <Label>Disponibilidad</Label>
          <div className="mt-3"><StatusPill status={p.availability.status} />{!p.availability.status && <span className="text-sm text-[var(--muted-foreground)]">Sin definir</span>}</div>
          {p.availability.types.length > 0 && (
            <div className="mt-3 space-y-1 text-sm">
              <p><span className="text-[var(--muted-foreground)]">Tipo:</span> {p.availability.types.join(", ")}</p>
              <p><span className="text-[var(--muted-foreground)]">Modalidad:</span> {p.availability.modes.join(", ")}</p>
              {p.availability.timing && <p><span className="text-[var(--muted-foreground)]">Desde:</span> {p.availability.timing}</p>}
            </div>
          )}
          <Label className="mt-5">Open to</Label>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.openTo.length ? p.openTo.map((o) => <Chip key={o}>{o}</Chip>) : <span className="text-sm text-[var(--muted-foreground)]">—</span>}
          </div>
        </Card>

        <Card className="p-5">
          <Label>Perfil de trabajo global</Label>
          <div className="mt-3 space-y-2 text-sm">
            {p.languages.map((l) => (
              <div key={l.lang} className="flex justify-between"><span>{l.lang}</span><span className="text-[var(--muted-foreground)]">{l.level}</span></div>
            ))}
            <div className="border-t border-[var(--border)] my-2" />
            <p className="flex items-center gap-2"><Globe2 size={14} className="text-[var(--muted-foreground)]" />{p.globalWork.citizenship || "—"}</p>
            {p.globalWork.workPermit && <p className="text-[var(--muted-foreground)]">Permiso: {p.globalWork.workPermit}</p>}
            <p className="flex items-center gap-2"><Plane size={14} className="text-[var(--muted-foreground)]" />Viajar: {p.globalWork.travel ? "Sí" : "No"} · Relocalizar: {p.globalWork.relocate || "—"}</p>
            {p.globalWork.salary && <p className="text-[var(--muted-foreground)]">Expectativa: {p.globalWork.currency} {p.globalWork.salary}/mes</p>}
          </div>
        </Card>

        <Card className="p-5">
          <Label>Portfolio</Label>
          <div className="mt-3 space-y-2">
            {p.portfolio.length ? p.portfolio.map((l) => (
              <a key={l.url} href="#" onClick={(e) => e.preventDefault()} className="flex items-center justify-between rounded-xl bg-[var(--muted)] px-3 py-2 text-sm hover:ring-1 hover:ring-[var(--lilac)]">
                <span className="font-medium">{l.label}</span>
                <span className="text-xs text-[var(--muted-foreground)] truncate ml-2">{l.url}</span>
              </a>
            )) : <span className="text-sm text-[var(--muted-foreground)]">—</span>}
          </div>
        </Card>

        {p.favorites && p.favorites.games.length > 0 && (
          <Card className="p-5">
            <Label>Gaming</Label>
            <p className="mt-3 text-sm"><span className="text-[var(--muted-foreground)]">Favoritos:</span> {p.favorites.games.join(", ")}</p>
            <p className="text-sm"><span className="text-[var(--muted-foreground)]">Géneros:</span> {p.favorites.genres.join(", ")}</p>
            <p className="text-sm"><span className="text-[var(--muted-foreground)]">Plataformas:</span> {p.favorites.platforms.join(", ")}</p>
          </Card>
        )}
      </aside>
    </div>
  )
}
