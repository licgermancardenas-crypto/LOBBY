"use client"

import { useState } from "react"
import { GameCard } from "@/components/demo/cards"
import { Chip, PageHeader } from "@/components/demo/ui"
import { GAMES } from "@/lib/demo/data"

const STATUSES = ["Lanzado", "Early Access", "En desarrollo", "Cancelado"]

export default function Juegos() {
  const [status, setStatus] = useState("")
  const list = GAMES.filter((g) => !status || g.status === status)
  return (
    <>
      <PageHeader title="Juegos" subtitle="Cada juego, con la gente que lo hizo." />
      <div className="flex gap-2 mb-6 flex-wrap">{STATUSES.map((s) => <Chip key={s} active={status === s} onClick={() => setStatus(status === s ? "" : s)}>{s}</Chip>)}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{list.map((g) => <GameCard key={g.slug} g={g} />)}</div>
    </>
  )
}
