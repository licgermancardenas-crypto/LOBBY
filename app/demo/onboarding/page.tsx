"use client"

// Onboarding personal (documento maestro §5): rápido, sin pedir el CV entero.
// Al terminar, el usuario queda en modo Borrador y completa misiones.

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowLeft, FileUp, Plus, X } from "lucide-react"
import { Wordmark } from "@/components/brand/wordmark"
import { Button, Field, inputCls, Label, MultiPick } from "@/components/demo/ui"
import { AREAS, AVAILABILITY, COUNTRIES, LANG_LEVELS, OPEN_TO, ROLES, type AvailabilityStatus } from "@/lib/demo/data"
import { EMPTY_ME, useDemo } from "@/lib/demo/store"
import { cn } from "@/components/ui/utils"

const STEPS = ["Vos", "Qué hacés", "Dónde estás", "Qué buscás", "Atajo"]

function age(dob: string) {
  if (!dob) return 0
  const b = new Date(dob), n = new Date()
  let a = n.getFullYear() - b.getFullYear()
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--
  return a
}

export default function Onboarding() {
  const router = useRouter()
  const d = useDemo()
  const [step, setStep] = useState(0)
  const [f, setF] = useState({
    name: "", handle: "", dob: "", areas: [] as string[], roles: [] as string[],
    country: "", city: "", languages: [{ lang: "Español", level: "Nativo" }], bio: "",
    status: "" as AvailabilityStatus | "", openTo: [] as string[], cv: false,
  })
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((s) => ({ ...s, [k]: v }))

  const tooYoung = f.dob !== "" && age(f.dob) < 16
  const valid = [
    f.name.trim() && /^[a-z0-9._]{3,20}$/.test(f.handle) && f.dob && !tooYoung,
    f.areas.length > 0 && f.roles.length > 0,
    f.country && f.city && f.languages.length > 0 && f.bio.trim().length >= 20,
    f.status && f.openTo.length > 0,
    true,
  ][step]

  function finish() {
    d.updateMe({
      ...EMPTY_ME,
      name: f.name.trim(), areas: f.areas, roles: f.roles, country: f.country, city: f.city,
      languages: f.languages, bio: f.bio.trim(),
      availability: { status: f.status, types: [], modes: [], timing: "" },
      openTo: f.openTo,
      // CV import (mock): prefill de skills, educación e idiomas.
      ...(f.cv ? {
        skills: ["Unity", "C#", "Game Design Docs"],
        education: [{ institution: "Universidad Nacional de Rosario", degree: "Lic. en Diseño Multimedial", start: "2016", end: "2021" }],
        years: 4,
      } : {}),
    })
    d.signUp()
    router.push("/demo/perfil?bienvenida=1")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="max-w-3xl w-full mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/demo"><Wordmark className="h-7 w-auto text-[var(--cream)]" /></Link>
        <span className="text-sm text-[var(--muted-foreground)]">Paso {step + 1} de {STEPS.length}</span>
      </header>
      <div className="max-w-3xl w-full mx-auto px-6">
        <div className="flex gap-2">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={cn("h-1.5 rounded-full", i <= step ? "bg-gradient-to-r from-[var(--lilac)] to-[var(--pink)]" : "bg-[var(--muted)]")} />
              <p className={cn("mt-2 text-xs", i === step ? "text-[var(--cream)]" : "text-[var(--muted-foreground)]")}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10">
        {step === 0 && (
          <div className="space-y-5 max-w-md">
            <h1 className="text-3xl font-bold">Empecemos por vos.</h1>
            <Field label="Nombre y apellido"><input className={inputCls} value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Alex Moreno" /></Field>
            <Field label="Usuario" hint="3–20 caracteres: minúsculas, números, punto o guion bajo. Será lobby.gg/tu-usuario">
              <div className="flex items-center"><span className="h-10 px-3 grid place-items-center rounded-l-xl border border-r-0 border-[var(--border)] text-[var(--muted-foreground)] text-sm">@</span>
                <input className={inputCls + " rounded-l-none"} value={f.handle} onChange={(e) => set("handle", e.target.value.toLowerCase())} placeholder="alex.moreno" /></div>
            </Field>
            <Field label="Fecha de nacimiento" hint="No se muestra en tu perfil. Solo la usamos para validar que tenés 16 años o más.">
              <input type="date" className={inputCls} value={f.dob} onChange={(e) => set("dob", e.target.value)} />
            </Field>
            {tooYoung && <p className="text-sm text-[var(--pink)]">Lobby es para mayores de 16 años.</p>}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold">¿Qué hacés en la industria?</h1>
            <div><Label>Áreas · hasta 2</Label><div className="mt-3"><MultiPick options={AREAS} value={f.areas} onChange={(v) => set("areas", v)} max={2} /></div></div>
            <div><Label>Roles · hasta 3</Label><div className="mt-3"><MultiPick options={ROLES} value={f.roles} onChange={(v) => set("roles", v)} max={3} /></div></div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 max-w-xl">
            <h1 className="text-3xl font-bold">¿Dónde estás?</h1>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="País"><select className={inputCls} value={f.country} onChange={(e) => set("country", e.target.value)}><option value="">Elegí…</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
              <Field label="Ciudad"><input className={inputCls} value={f.city} onChange={(e) => set("city", e.target.value)} placeholder="Rosario" /></Field>
            </div>
            <Field label="Idiomas">
              <div className="space-y-2">
                {f.languages.map((l, i) => (
                  <div key={i} className="flex gap-2">
                    <input className={inputCls} value={l.lang} onChange={(e) => set("languages", f.languages.map((x, j) => j === i ? { ...x, lang: e.target.value } : x))} />
                    <select className={inputCls + " w-32"} value={l.level} onChange={(e) => set("languages", f.languages.map((x, j) => j === i ? { ...x, level: e.target.value } : x))}>{LANG_LEVELS.map((x) => <option key={x}>{x}</option>)}</select>
                    {f.languages.length > 1 && <button type="button" onClick={() => set("languages", f.languages.filter((_, j) => j !== i))} className="px-2 text-[var(--muted-foreground)]" aria-label="Quitar idioma"><X size={16} /></button>}
                  </div>
                ))}
                <button type="button" onClick={() => set("languages", [...f.languages, { lang: "Inglés", level: "B2" }])} className="text-sm text-[var(--lilac)] flex items-center gap-1"><Plus size={14} />Agregar idioma</button>
              </div>
            </Field>
            <Field label="Bio" hint={`${f.bio.trim().length}/20 caracteres mínimo. Corta, en primera persona.`}>
              <textarea rows={3} className={inputCls + " h-auto py-2"} value={f.bio} onChange={(e) => set("bio", e.target.value)} placeholder="Game designer que viene del modding…" />
            </Field>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold">¿Qué estás buscando?</h1>
            <div><Label>Disponibilidad</Label><div className="mt-3"><MultiPick options={AVAILABILITY} value={f.status ? [f.status] : []} onChange={(v) => set("status", (v[0] ?? "") as AvailabilityStatus)} max={1} /></div></div>
            <div><Label>Estoy abierte a</Label><div className="mt-3"><MultiPick options={OPEN_TO} value={f.openTo} onChange={(v) => set("openTo", v)} /></div></div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 max-w-xl">
            <h1 className="text-3xl font-bold">¿Tenés un CV a mano?</h1>
            <p className="text-[var(--muted-foreground)]">Opcional. Lo usamos para precompletar skills, educación y experiencia. Vos revisás todo antes de publicar.</p>
            <button
              onClick={() => set("cv", !f.cv)}
              className={cn("w-full rounded-2xl border-2 border-dashed p-10 text-center transition", f.cv ? "border-emerald-400/60 bg-emerald-400/5" : "border-[var(--border)] hover:border-[var(--lilac)]")}
            >
              <FileUp className="mx-auto text-[var(--lilac)]" size={32} />
              <p className="mt-3 font-semibold">{f.cv ? "✓ alex-moreno-cv.pdf importado" : "Subir CV (PDF)"}</p>
              <p className="text-sm text-[var(--muted-foreground)]">{f.cv ? "Encontramos 3 skills, 1 educación y 4 años de experiencia." : "Prototipo: hacé clic para simular la importación."}</p>
            </button>
          </div>
        )}
      </main>

      <footer className="max-w-3xl w-full mx-auto px-6 pb-10 flex justify-between">
        <Button variant="ghost" onClick={() => (step ? setStep(step - 1) : router.push("/demo/entrar"))}><ArrowLeft size={16} />Atrás</Button>
        {step < STEPS.length - 1 ? (
          <Button disabled={!valid} onClick={() => setStep(step + 1)}>Siguiente</Button>
        ) : (
          <Button onClick={finish}>{f.cv ? "Entrar a Lobby" : "Saltar y entrar a Lobby"}</Button>
        )}
      </footer>
    </div>
  )
}
