"use client"

import { useState } from "react"
import { PersonCard } from "@/components/demo/cards"
import { Chip, Empty, inputCls, PageHeader } from "@/components/demo/ui"
import { AREAS, AVAILABILITY, COUNTRIES, PEOPLE } from "@/lib/demo/data"

export default function Personas() {
  const [area, setArea] = useState("")
  const [country, setCountry] = useState("")
  const [status, setStatus] = useState("")
  const list = PEOPLE.filter((p) => (!area || p.areas.includes(area)) && (!country || p.country === country) && (!status || p.availability.status === status))
  return (
    <>
      <PageHeader title="Personas" subtitle="Profesionales de toda la industria." />
      <div className="flex flex-wrap gap-3 mb-6">
        <select className={inputCls + " w-auto"} value={area} onChange={(e) => setArea(e.target.value)}><option value="">Todas las áreas</option>{AREAS.map((a) => <option key={a}>{a}</option>)}</select>
        <select className={inputCls + " w-auto"} value={country} onChange={(e) => setCountry(e.target.value)}><option value="">Todos los países</option>{COUNTRIES.map((a) => <option key={a}>{a}</option>)}</select>
        <div className="flex flex-wrap gap-2 items-center">
          {AVAILABILITY.slice(0, 3).map((s) => <Chip key={s} active={status === s} onClick={() => setStatus(status === s ? "" : s)}>{s}</Chip>)}
        </div>
      </div>
      {list.length ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{list.map((p) => <PersonCard key={p.handle} p={p} />)}</div>
      ) : <Empty icon="SearchX" title="Nadie con esos filtros." text="Probá con menos filtros." />}
    </>
  )
}
