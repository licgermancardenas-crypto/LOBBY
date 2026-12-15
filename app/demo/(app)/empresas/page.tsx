"use client"

import { useState } from "react"
import { CompanyCard } from "@/components/demo/cards"
import { Chip, PageHeader } from "@/components/demo/ui"
import { COMPANIES } from "@/lib/demo/data"

export default function Empresas() {
  const [hiring, setHiring] = useState(false)
  const list = COMPANIES.filter((c) => !hiring || c.hiring)
  return (
    <>
      <PageHeader title="Empresas" subtitle="Estudios, publishers, organizaciones y servicios." action={<Chip active={hiring} onClick={() => setHiring(!hiring)}>Solo contratando</Chip>} />
      <div className="grid md:grid-cols-2 gap-4">{list.map((c) => <CompanyCard key={c.slug} c={c} />)}</div>
    </>
  )
}
