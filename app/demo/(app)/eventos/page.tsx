"use client"

import { EventCard } from "@/components/demo/cards"
import { PageHeader } from "@/components/demo/ui"
import { EVENTS } from "@/lib/demo/data"

export default function Eventos() {
  const sorted = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date))
  return (
    <>
      <PageHeader title="Eventos" subtitle="Conferencias, ferias y game jams. Marcá a cuáles vas y encontrate con tu red." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{sorted.map((e) => <EventCard key={e.slug} e={e} />)}</div>
    </>
  )
}
