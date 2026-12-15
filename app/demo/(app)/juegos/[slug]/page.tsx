"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { GameCover, GameStatusText, SaveButton } from "@/components/demo/cards"
import { Avatar, Card, Chip, Empty, Label, SectionTitle } from "@/components/demo/ui"
import { companyBy, gameBy, PEOPLE } from "@/lib/demo/data"

export default function Juego() {
  const { slug } = useParams<{ slug: string }>()
  const g = gameBy(slug)
  if (!g) return <Empty title="Este juego no existe." />
  const c = companyBy(g.company)
  const credits = PEOPLE.flatMap((p) => p.games.filter((x) => x.game === g.slug).map((x) => ({ p, role: x.role })))
  return (
    <div className="space-y-6">
      <GameCover g={{ ...g, title: "" }} className="h-56 sm:h-72" />
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold">{g.title}</h1>
          <p className="mt-1">{c && <Link href={`/demo/empresas/${c.slug}`} className="text-[var(--lilac)] hover:underline">{c.name}</Link>} · {g.year} · <GameStatusText status={g.status} /></p>
          <div className="mt-3 flex flex-wrap gap-2">{g.genres.map((x) => <Chip key={x}>{x}</Chip>)}{g.platforms.map((x) => <Chip key={x} className="!text-[var(--cream)]">{x}</Chip>)}</div>
        </div>
        <SaveButton kind="game" id={g.slug} />
      </div>
      <div className="grid lg:grid-cols-[1fr_300px] gap-6">
        <div className="space-y-6">
          <Card className="p-6"><SectionTitle title="Sobre el juego" /><p>{g.description}</p></Card>
          <Card className="p-6">
            <SectionTitle title={`Créditos en Lobby (${credits.length})`} />
            <div className="grid sm:grid-cols-2 gap-4">
              {credits.map(({ p, role }) => (
                <Link key={p.handle + role} href={`/demo/p/${p.handle}`} className="flex items-center gap-3 group">
                  <Avatar name={p.name} hue={p.hue} size={40} />
                  <div><p className="font-semibold text-sm group-hover:text-[var(--lilac)]">{p.name}</p><p className="text-xs text-[var(--muted-foreground)]">{role}</p></div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
        <Card className="p-5 h-fit">
          <Label>Estadísticas por plataforma</Label>
          <p className="mt-3 text-sm text-[var(--muted-foreground)]">Próximamente: alcance agregado de Steam, PlayStation, Xbox y Nintendo eShop.</p>
          <Label className="mt-5">Apoyar el juego</Label>
          <p className="mt-3 text-sm text-[var(--muted-foreground)]">Próximamente: la comunidad va a poder financiar proyectos.</p>
        </Card>
      </div>
    </div>
  )
}
