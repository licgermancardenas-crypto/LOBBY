"use client"

import Link from "next/link"
import { Heart, MessageSquare, Share2 } from "lucide-react"
import { Avatar, ButtonLink, Card, Label, SectionTitle } from "@/components/demo/ui"
import { EventCard, JobCard } from "@/components/demo/cards"
import { EVENTS, JOBS, PEOPLE, POSTS, personBy, timeAgo } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

export default function Inicio() {
  const d = useDemo()
  const preview = d.access === "public" ? POSTS : POSTS.slice(0, 2)
  const suggested = PEOPLE.filter((p) => !d.connections.includes(p.handle)).slice(0, 4)

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6 min-w-0">
        <div>
          <h1 className="text-3xl font-bold">{d.access === "visitor" ? "Bienvenide a Lobby" : `Hola, ${d.me.name.split(" ")[0] || "vos"}`}</h1>
          <p className="text-[var(--muted-foreground)]">There&apos;s always something new to discover.</p>
        </div>

        {d.access === "draft" && (
          <Card className="p-5 flex items-center gap-4 bg-gradient-to-r from-[var(--purple)]/40 to-transparent">
            <div className="flex-1">
              <Label className="!text-[var(--peach)]">Siguiente misión</Label>
              <p className="font-semibold mt-1">{d.missing[0]?.mission ?? "Publicá tu perfil"}</p>
              <p className="text-sm text-[var(--muted-foreground)]">{d.reqs.length - d.missing.length} de {d.reqs.length} completas</p>
            </div>
            <ButtonLink href="/demo/perfil">Continuar</ButtonLink>
          </Card>
        )}

        <section>
          <SectionTitle title="Empleos para vos" action={<Link href="/demo/empleos" className="text-sm text-[var(--lilac)]">Ver todos</Link>} />
          <div className="space-y-3">{JOBS.slice(0, 3).map((j) => <JobCard key={j.id} j={j} />)}</div>
        </section>

        <section>
          <SectionTitle title="Novedades de la industria" />
          <div className="space-y-4">
            {preview.map((post) => {
              const a = personBy(post.author)!
              return (
                <Card key={post.id} className="p-5">
                  <Link href={`/demo/p/${a.handle}`} className="flex items-center gap-3">
                    <Avatar name={a.name} hue={a.hue} size={40} />
                    <div><p className="font-semibold text-sm">{a.name}</p><p className="text-xs text-[var(--muted-foreground)]">{a.roles[0]} · {timeAgo(post.minutes)}</p></div>
                  </Link>
                  <p className="mt-3">{post.text}</p>
                  <div className="mt-4 flex gap-6 text-sm text-[var(--muted-foreground)]">
                    <button onClick={() => d.guard("react")} className="flex items-center gap-1.5 hover:text-[var(--pink)]"><Heart size={16} />{post.likes}</button>
                    <button onClick={() => d.guard("comment")} className="flex items-center gap-1.5 hover:text-[var(--cream)]"><MessageSquare size={16} />{post.comments}</button>
                    <button className="flex items-center gap-1.5 hover:text-[var(--cream)]"><Share2 size={16} />Compartir</button>
                  </div>
                </Card>
              )
            })}
            {d.access !== "public" && (
              <Card className="p-6 text-center">
                <p className="font-semibold">Hay {POSTS.length - preview.length} publicaciones más.</p>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">{d.access === "visitor" ? "Creá tu cuenta para ver el feed completo." : "Publicá tu perfil para ver el feed completo."}</p>
                <ButtonLink href={d.access === "visitor" ? "/demo/entrar" : "/demo/perfil"} className="mt-4" variant="secondary">
                  {d.access === "visitor" ? "Crear cuenta" : "Completar perfil"}
                </ButtonLink>
              </Card>
            )}
          </div>
        </section>
      </div>

      <aside className="space-y-6">
        <Card className="p-5">
          <Label>Personas que quizás conozcas</Label>
          <div className="mt-4 space-y-4">
            {suggested.map((p) => (
              <div key={p.handle} className="flex items-center gap-3">
                <Link href={`/demo/p/${p.handle}`}><Avatar name={p.name} hue={p.hue} size={40} /></Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/demo/p/${p.handle}`} className="text-sm font-semibold hover:text-[var(--lilac)] block truncate">{p.name}</Link>
                  <p className="text-xs text-[var(--muted-foreground)] truncate">{p.roles[0]}</p>
                </div>
                <button onClick={() => d.connect(p.handle)} disabled={d.pending.includes(p.handle)} className="text-xs font-semibold text-[var(--lilac)] disabled:text-[var(--muted-foreground)]">
                  {d.pending.includes(p.handle) ? "Enviada" : "Conectar"}
                </button>
              </div>
            ))}
          </div>
        </Card>
        <div><Label className="mb-3">Próximo evento</Label><EventCard e={EVENTS[5]} /></div>
      </aside>
    </div>
  )
}
