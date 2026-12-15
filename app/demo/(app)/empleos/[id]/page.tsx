"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"
import { CheckCircle2, Lock, MapPin, X } from "lucide-react"
import { SaveButton } from "@/components/demo/cards"
import { Avatar, Button, ButtonLink, Card, Chip, Empty, Label, SectionTitle } from "@/components/demo/ui"
import { companyBy, jobBy } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

export default function Empleo() {
  const { id } = useParams<{ id: string }>()
  const d = useDemo()
  const [confirm, setConfirm] = useState(false)
  const j = jobBy(id)
  if (!j) return <Empty title="Este empleo ya no existe." />
  const c = companyBy(j.company)!
  const applied = d.applications.some((a) => a.job === j.id)
  const matched = j.skills.filter((s) => d.me.skills.includes(s))

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      <div className="space-y-6 min-w-0">
        <Card className="p-6">
          <div className="flex gap-4">
            <Link href={`/demo/empresas/${c.slug}`}><Avatar name={c.name} hue={c.hue} size={64} square /></Link>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold">{j.title}</h1>
              <Link href={`/demo/empresas/${c.slug}`} className="text-[var(--lilac)] hover:underline">{c.name}</Link>
              <p className="text-sm text-[var(--muted-foreground)] flex items-center gap-1 mt-1"><MapPin size={13} />{j.location} · hace {j.postedDays} d · {j.applicants + (applied ? 1 : 0)} postulantes</p>
            </div>
            <SaveButton kind="job" id={j.id} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>{j.area}</Chip><Chip>{j.seniority}</Chip><Chip>{j.type}</Chip><Chip>{j.mode}</Chip>
            {j.salary && <Chip className="!text-[var(--peach)]">{j.salary}</Chip>}
          </div>
        </Card>
        <Card className="p-6 space-y-6">
          <div><SectionTitle title="El puesto" /><p className="text-[var(--cream)]/90">{j.description}</p></div>
          <div><SectionTitle title="Qué vas a hacer" /><ul className="space-y-2">{j.responsibilities.map((r) => <li key={r} className="flex gap-2"><span className="text-[var(--lilac)]">✦</span>{r}</li>)}</ul></div>
          <div><SectionTitle title="Qué buscamos" /><ul className="space-y-2">{j.requirements.map((r) => <li key={r} className="flex gap-2"><span className="text-[var(--lilac)]">✦</span>{r}</li>)}</ul></div>
          {j.skills.length > 0 && <div><SectionTitle title="Skills" /><div className="flex flex-wrap gap-2">{j.skills.map((s) => <Chip key={s} active={d.me.skills.includes(s)}>{s}</Chip>)}</div></div>}
        </Card>
      </div>

      <aside>
        <Card className="p-5 lg:sticky lg:top-24 space-y-4">
          {applied ? (
            <div className="text-center py-2">
              <CheckCircle2 className="mx-auto text-emerald-300" size={36} />
              <p className="mt-2 font-semibold">¡Postulación enviada!</p>
              <p className="text-sm text-[var(--muted-foreground)]">{c.name} ya puede ver tu perfil completo.</p>
            </div>
          ) : (
            <>
              <Label>Postulación en un clic</Label>
              {d.access === "public" ? (
                <>
                  <p className="text-sm text-[var(--muted-foreground)]">Vamos a enviar tu perfil de Lobby. Sin CV, sin formularios.</p>
                  {j.skills.length > 0 && <p className="text-sm">Coincidís en <span className="font-semibold text-[var(--lilac)]">{matched.length}/{j.skills.length}</span> skills.</p>}
                  <Button className="w-full h-12" onClick={() => setConfirm(true)}>Postularme</Button>
                </>
              ) : d.access === "draft" ? (
                <>
                  <div className="rounded-xl bg-[var(--muted)] p-3 text-sm flex gap-2"><Lock size={16} className="shrink-0 mt-0.5 text-[var(--peach)]" /><span>Para postularte tu perfil tiene que estar completo. Te faltan {d.missing.length} ítems.</span></div>
                  <ul className="space-y-1 text-sm">{d.missing.slice(0, 4).map((m) => <li key={m.id} className="text-[var(--muted-foreground)]">• {m.label}</li>)}{d.missing.length > 4 && <li className="text-[var(--muted-foreground)]">…y {d.missing.length - 4} más</li>}</ul>
                  <ButtonLink href="/demo/perfil" className="w-full">Completar perfil</ButtonLink>
                </>
              ) : (
                <>
                  <p className="text-sm text-[var(--muted-foreground)]">Creá tu perfil para postularte en un clic.</p>
                  <Button className="w-full h-12" onClick={() => d.guard("apply")}>Postularme</Button>
                </>
              )}
            </>
          )}
        </Card>
      </aside>

      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setConfirm(false)}>
          <div className="relative w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setConfirm(false)} className="absolute right-4 top-4 text-[var(--muted-foreground)]" aria-label="Cerrar"><X size={18} /></button>
            <h2 className="text-xl font-bold">¿Te postulás a {j.title}?</h2>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[var(--muted)] p-3">
              <Avatar name={d.me.name} hue={d.me.hue} size={44} />
              <div className="min-w-0"><p className="font-semibold">{d.me.name}</p><p className="text-sm text-[var(--muted-foreground)] truncate">{d.me.roles.join(" · ")} · {d.me.games.length} juegos</p></div>
            </div>
            <p className="mt-3 text-sm text-[var(--muted-foreground)]">{c.name} va a ver tu perfil público, tu disponibilidad y tu perfil de trabajo global.</p>
            <div className="mt-6 flex gap-2">
              <Button className="flex-1" onClick={() => { d.apply(j.id); setConfirm(false) }}>Enviar postulación</Button>
              <Button variant="secondary" onClick={() => setConfirm(false)}>Cancelar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
