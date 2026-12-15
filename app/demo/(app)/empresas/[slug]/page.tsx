"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { Globe, MapPin, Users } from "lucide-react"
import { GameCard, JobCard, SaveButton } from "@/components/demo/cards"
import { Avatar, Banner, Card, Chip, Empty, Label, SectionTitle } from "@/components/demo/ui"
import { companyBy, GAMES, JOBS, PEOPLE } from "@/lib/demo/data"

export default function Empresa() {
  const { slug } = useParams<{ slug: string }>()
  const c = companyBy(slug)
  if (!c) return <Empty title="Esta empresa no existe." />
  const games = GAMES.filter((g) => g.company === c.slug)
  const jobs = JOBS.filter((j) => j.company === c.slug)
  const team = PEOPLE.filter((p) => p.company === c.slug || p.games.some((g) => g.company === c.slug))

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <Banner hue={c.hue} className="h-32" />
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10">
            <Avatar name={c.name} hue={c.hue} size={88} square className="ring-4 ring-[var(--card)]" />
            <SaveButton kind="company" id={c.slug} />
          </div>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <h1 className="text-3xl font-bold">{c.name}</h1>
            {c.hiring && <Chip className="!text-[var(--pink)] !border-[var(--pink)]/40">Contratando</Chip>}
          </div>
          <p className="text-lg mt-1">{c.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted-foreground)]">
            <span>{c.kind}</span>
            <span className="flex items-center gap-1"><MapPin size={14} />{c.city}, {c.country}</span>
            <span className="flex items-center gap-1"><Users size={14} />{c.size}</span>
            <span>{c.workModel}</span>
            <span className="flex items-center gap-1"><Globe size={14} />{c.website}</span>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-[1fr_300px] gap-6">
        <div className="space-y-6 min-w-0">
          <Card className="p-6"><SectionTitle title="Qué hacemos" /><p className="text-[var(--cream)]/90">{c.about}</p></Card>
          <section>
            <SectionTitle title={`Juegos (${games.length})`} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{games.map((g) => <GameCard key={g.slug} g={g} />)}</div>
          </section>
          <section>
            <SectionTitle title={`Empleos abiertos (${jobs.length})`} />
            {jobs.length ? <div className="space-y-3">{jobs.map((j) => <JobCard key={j.id} j={j} />)}</div> : <p className="text-sm text-[var(--muted-foreground)]">No hay empleos abiertos ahora.</p>}
          </section>
        </div>
        <aside className="space-y-6">
          <Card className="p-5">
            <Label>Cultura</Label>
            <ul className="mt-3 space-y-2 text-sm">{c.culture.map((x) => <li key={x} className="flex gap-2"><span className="text-[var(--lilac)]">✦</span>{x}</li>)}</ul>
            <p className="mt-4 text-xs text-[var(--muted-foreground)]">Fundada en {c.founded}</p>
          </Card>
          <Card className="p-5">
            <Label>Gente en Lobby</Label>
            <div className="mt-3 space-y-3">
              {team.map((p) => (
                <Link key={p.handle} href={`/demo/p/${p.handle}`} className="flex items-center gap-3 group">
                  <Avatar name={p.name} hue={p.hue} size={36} />
                  <div><p className="text-sm font-semibold group-hover:text-[var(--lilac)]">{p.name}</p><p className="text-xs text-[var(--muted-foreground)]">{p.roles[0]}</p></div>
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  )
}
