"use client"

import { useState } from "react"
import { JobCard } from "@/components/demo/cards"
import { Chip, Empty, inputCls, PageHeader } from "@/components/demo/ui"
import { AREAS, EMPLOYMENT_TYPES, JOBS, WORK_MODES } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

export default function Empleos() {
  const { applications } = useDemo()
  const [area, setArea] = useState("")
  const [mode, setMode] = useState("")
  const [type, setType] = useState("")
  const [mine, setMine] = useState(false)
  const list = JOBS.filter((j) =>
    (!area || j.area === area) && (!mode || j.mode === mode) && (!type || j.type === type) &&
    (!mine || applications.some((a) => a.job === j.id)))
  return (
    <>
      <PageHeader title="Empleos" subtitle="Postulate en un clic con tu perfil de Lobby." action={<Chip active={mine} onClick={() => setMine(!mine)}>Mis postulaciones ({applications.length})</Chip>} />
      <div className="flex flex-wrap gap-3 mb-6">
        <select className={inputCls + " w-auto"} value={area} onChange={(e) => setArea(e.target.value)}><option value="">Todas las áreas</option>{AREAS.map((a) => <option key={a}>{a}</option>)}</select>
        <select className={inputCls + " w-auto"} value={type} onChange={(e) => setType(e.target.value)}><option value="">Cualquier tipo</option>{EMPLOYMENT_TYPES.map((a) => <option key={a}>{a}</option>)}</select>
        <div className="flex gap-2 items-center">{WORK_MODES.map((m) => <Chip key={m} active={mode === m} onClick={() => setMode(mode === m ? "" : m)}>{m}</Chip>)}</div>
      </div>
      {list.length ? <div className="space-y-3">{list.map((j) => <JobCard key={j.id} j={j} />)}</div>
        : <Empty icon="Briefcase" title="No hay empleos con esos filtros." />}
    </>
  )
}
