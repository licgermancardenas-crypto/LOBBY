"use client"

import { CompanyCard, EventCard, GameCard, JobCard, PersonCard } from "@/components/demo/cards"
import { ButtonLink, Empty, PageHeader, SectionTitle } from "@/components/demo/ui"
import { companyBy, eventBy, gameBy, jobBy, personBy } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

export default function Guardados() {
  const { saved, access } = useDemo()
  if (access === "visitor") return <Empty icon="Bookmark" title="Guardá empleos, juegos y personas." action={<ButtonLink href="/demo/entrar">Crear cuenta</ButtonLink>} />
  const of = (k: string) => saved.filter((s) => s.kind === k).map((s) => s.id)
  const jobs = of("job").map(jobBy).filter(Boolean)
  const companies = of("company").map(companyBy).filter(Boolean)
  const games = of("game").map(gameBy).filter(Boolean)
  const people = of("person").map(personBy).filter(Boolean)
  const events = of("event").map(eventBy).filter(Boolean)
  return (
    <>
      <PageHeader title="Guardados" />
      {saved.length === 0 && <Empty icon="Bookmark" title="Todavía no guardaste nada." text="Tocá el ícono de guardar en empleos, empresas o juegos." action={<ButtonLink href="/demo/empleos" variant="secondary">Explorar empleos</ButtonLink>} />}
      <div className="space-y-8">
        {jobs.length > 0 && <section><SectionTitle title="Empleos" /><div className="space-y-3">{jobs.map((j) => <JobCard key={j!.id} j={j!} />)}</div></section>}
        {companies.length > 0 && <section><SectionTitle title="Empresas" /><div className="grid md:grid-cols-2 gap-4">{companies.map((c) => <CompanyCard key={c!.slug} c={c!} />)}</div></section>}
        {games.length > 0 && <section><SectionTitle title="Juegos" /><div className="grid sm:grid-cols-3 gap-4">{games.map((g) => <GameCard key={g!.slug} g={g!} />)}</div></section>}
        {people.length > 0 && <section><SectionTitle title="Personas" /><div className="grid sm:grid-cols-3 gap-4">{people.map((p) => <PersonCard key={p!.handle} p={p!} />)}</div></section>}
        {events.length > 0 && <section><SectionTitle title="Eventos" /><div className="grid sm:grid-cols-3 gap-4">{events.map((e) => <EventCard key={e!.slug} e={e!} />)}</div></section>}
      </div>
    </>
  )
}
