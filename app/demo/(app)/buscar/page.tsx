"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { CompanyCard, EventCard, GameCard, JobCard, PersonCard } from "@/components/demo/cards"
import { Chip, Empty, PageHeader, SectionTitle } from "@/components/demo/ui"
import { COMPANIES, EVENTS, GAMES, JOBS, PEOPLE } from "@/lib/demo/data"

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
const TABS = ["Todo", "Personas", "Empresas", "Juegos", "Empleos", "Eventos"] as const

function Results() {
  const sp = useSearchParams()
  const router = useRouter()
  const q = sp.get("q") ?? ""
  const [tab, setTab] = useState<(typeof TABS)[number]>("Todo")
  const has = (...fields: (string | string[] | undefined)[]) => !q || fields.flat().some((f) => f && norm(f).includes(norm(q)))

  const people = PEOPLE.filter((p) => has(p.name, p.handle, p.roles, p.skills, p.areas, p.city, p.country))
  const companies = COMPANIES.filter((c) => has(c.name, c.kind, c.city, c.country, c.tagline))
  const games = GAMES.filter((g) => has(g.title, g.genres, g.platforms))
  const jobs = JOBS.filter((j) => has(j.title, j.area, j.skills, j.location))
  const events = EVENTS.filter((e) => has(e.name, e.city, e.kind))
  const total = people.length + companies.length + games.length + jobs.length + events.length
  const show = (t: string) => tab === "Todo" || tab === t

  return (
    <>
      <PageHeader title={q ? `Resultados para “${q}”` : "Buscar"} subtitle={`${total} resultados`} />
      <div className="flex gap-2 mb-6 flex-wrap">
        {TABS.map((t) => <Chip key={t} active={tab === t} onClick={() => setTab(t)}>{t}</Chip>)}
        {q && <Chip onClick={() => router.push("/demo/buscar")}>Limpiar ✕</Chip>}
      </div>
      {total === 0 && <Empty icon="SearchX" title="No encontramos nada." text="Probá con un rol (Producer), una skill (Unity) o una ciudad." />}
      <div className="space-y-8">
        {show("Personas") && people.length > 0 && <section><SectionTitle title="Personas" /><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{people.map((p) => <PersonCard key={p.handle} p={p} />)}</div></section>}
        {show("Empresas") && companies.length > 0 && <section><SectionTitle title="Empresas" /><div className="grid md:grid-cols-2 gap-4">{companies.map((c) => <CompanyCard key={c.slug} c={c} />)}</div></section>}
        {show("Juegos") && games.length > 0 && <section><SectionTitle title="Juegos" /><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{games.map((g) => <GameCard key={g.slug} g={g} />)}</div></section>}
        {show("Empleos") && jobs.length > 0 && <section><SectionTitle title="Empleos" /><div className="space-y-3">{jobs.map((j) => <JobCard key={j.id} j={j} />)}</div></section>}
        {show("Eventos") && events.length > 0 && <section><SectionTitle title="Eventos" /><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{events.map((e) => <EventCard key={e.slug} e={e} />)}</div></section>}
      </div>
    </>
  )
}

export default function Buscar() {
  return <Suspense><Results /></Suspense>
}
