"use client"

import { useState } from "react"
import { Camera, Plus, Trash2 } from "lucide-react"
import { Avatar, Button, ButtonLink, Card, Chip, Field, inputCls, Label, MultiPick, PageHeader } from "@/components/demo/ui"
import {
  AREAS, AVAILABILITY, COMPANIES, COUNTRIES, EMPLOYMENT_TYPES, GAMES, LANG_LEVELS, OPEN_TO, ROLES,
  SENIORITY, SKILLS, TIMING, WORK_MODES, gameBy, type AvailabilityStatus,
} from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

function Section({ id, title, required, children }: { id: string; title: string; required?: boolean; children: React.ReactNode }) {
  return (
    <Card as="section" id={id} className="p-6 scroll-mt-24">
      <div className="flex items-center gap-2 mb-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        {required ? <Chip className="!text-[var(--peach)] !border-[var(--peach)]/40">Requerido</Chip> : <Chip>Opcional</Chip>}
      </div>
      <div className="space-y-5">{children}</div>
    </Card>
  )
}

const PORTFOLIO_KINDS = ["Website", "GitHub", "ArtStation", "Behance", "Steam", "itch.io", "LinkedIn", "Twitch", "YouTube", "TikTok", "Instagram", "X", "Discord"]
const PLATFORMS = ["PC", "PS5", "Xbox", "Switch", "Mobile"]

export default function EditarPerfil() {
  const { me, updateMe, ready, access, missing } = useDemo()
  const [game, setGame] = useState({ game: GAMES[0].slug, role: "", start: "2024-01", end: "", platforms: [] as string[] })
  const [link, setLink] = useState({ label: "itch.io", url: "" })
  const [edu, setEdu] = useState({ institution: "", degree: "", start: "", end: "" })

  if (!ready) return null
  if (access === "visitor") return <Card className="p-10 text-center"><p>Creá tu cuenta para editar tu perfil.</p><ButtonLink href="/demo/entrar" className="mt-4">Crear cuenta</ButtonLink></Card>

  const av = me.availability
  const gw = me.globalWork

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Editar perfil"
        subtitle={missing.length ? `Te faltan ${missing.length} ítems del estándar profesional.` : "Tu perfil cumple el estándar profesional."}
        action={<ButtonLink href="/demo/perfil">Ver mi perfil</ButtonLink>}
      />
      <p className="text-xs text-[var(--muted-foreground)] -mt-4 mb-6">Los cambios se guardan solos.</p>

      <div className="space-y-6">
        <Section id="foto" title="Foto y banner" required>
          <div className="flex items-center gap-4">
            <Avatar name={me.name || "Yo"} hue={me.hue} size={80} empty={!me.hasPhoto} />
            <div className="space-y-2">
              <Button variant="secondary" onClick={() => updateMe({ hasPhoto: !me.hasPhoto })}><Camera size={15} />{me.hasPhoto ? "Quitar foto" : "Subir foto"}</Button>
              <div className="flex gap-1.5">
                {[265, 330, 200, 160, 30].map((h) => (
                  <button key={h} onClick={() => updateMe({ hue: h })} aria-label={`Color ${h}`} className="size-6 rounded-full ring-2 ring-offset-2 ring-offset-[var(--card)]"
                    style={{ background: `hsl(${h} 70% 55%)`, ["--tw-ring-color" as string]: me.hue === h ? "var(--cream)" : "transparent" }} />
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="basicos" title="Información básica" required>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nombre y apellido"><input className={inputCls} value={me.name} onChange={(e) => updateMe({ name: e.target.value })} /></Field>
            <Field label="Pronombres (opcional)"><input className={inputCls} value={me.pronouns ?? ""} onChange={(e) => updateMe({ pronouns: e.target.value })} /></Field>
            <Field label="País"><select className={inputCls} value={me.country} onChange={(e) => updateMe({ country: e.target.value })}><option value="">Elegí…</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
            <Field label="Ciudad"><input className={inputCls} value={me.city} onChange={(e) => updateMe({ city: e.target.value })} /></Field>
          </div>
          <Field label="Bio" hint="Mínimo 20 caracteres."><textarea rows={3} className={inputCls + " h-auto py-2"} value={me.bio} onChange={(e) => updateMe({ bio: e.target.value })} /></Field>
        </Section>

        <Section id="profesional" title="Profesional" required>
          <div><Label>Áreas · hasta 2</Label><div className="mt-3"><MultiPick options={AREAS} value={me.areas} onChange={(v) => updateMe({ areas: v })} max={2} /></div></div>
          <div><Label>Roles · hasta 3</Label><div className="mt-3"><MultiPick options={ROLES} value={me.roles} onChange={(v) => updateMe({ roles: v })} max={3} /></div></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Seniority"><select className={inputCls} value={me.seniority} onChange={(e) => updateMe({ seniority: e.target.value })}><option value="">Elegí…</option>{SENIORITY.map((s) => <option key={s}>{s}</option>)}</select></Field>
            <Field label="Años de experiencia"><input type="number" min={0} max={50} className={inputCls} value={me.years ?? ""} onChange={(e) => updateMe({ years: e.target.value === "" ? null : Number(e.target.value) })} /></Field>
          </div>
        </Section>

        <Section id="skills" title="Skills" required>
          <p className="text-sm text-[var(--muted-foreground)] -mt-2">Mínimo 3. Elegidos: {me.skills.length}.</p>
          <MultiPick options={SKILLS} value={me.skills} onChange={(v) => updateMe({ skills: v })} />
        </Section>

        <Section id="juegos" title="Juegos" required>
          <p className="text-sm text-[var(--muted-foreground)] -mt-2">Tu portfolio en Lobby se arma alrededor de los juegos en los que trabajaste.</p>
          {me.games.map((g, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-[var(--muted)] px-4 py-3">
              <div><p className="font-semibold">{gameBy(g.game)?.title}</p><p className="text-sm text-[var(--muted-foreground)]">{g.role} · {g.start}–{g.end || "hoy"}</p></div>
              <button onClick={() => updateMe({ games: me.games.filter((_, j) => j !== i) })} aria-label="Quitar" className="text-[var(--muted-foreground)] hover:text-[var(--pink)]"><Trash2 size={16} /></button>
            </div>
          ))}
          <div className="rounded-xl border border-dashed border-[var(--border)] p-4 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Juego"><select className={inputCls} value={game.game} onChange={(e) => setGame({ ...game, game: e.target.value })}>{GAMES.map((g) => <option key={g.slug} value={g.slug}>{g.title}</option>)}</select></Field>
              <Field label="Tu rol"><input className={inputCls} value={game.role} onChange={(e) => setGame({ ...game, role: e.target.value })} placeholder="Game Designer" /></Field>
              <Field label="Inicio"><input type="month" className={inputCls} value={game.start} onChange={(e) => setGame({ ...game, start: e.target.value })} /></Field>
              <Field label="Fin (vacío = actual)"><input type="month" className={inputCls} value={game.end} onChange={(e) => setGame({ ...game, end: e.target.value })} /></Field>
            </div>
            <div><Label>Plataformas</Label><div className="mt-2"><MultiPick options={PLATFORMS} value={game.platforms} onChange={(v) => setGame({ ...game, platforms: v })} /></div></div>
            <Button variant="lilac" disabled={!game.role.trim()} onClick={() => {
              const g = gameBy(game.game)!
              updateMe({ games: [...me.games, { game: g.slug, role: game.role.trim(), company: g.company, start: game.start, end: game.end || undefined, platforms: game.platforms.length ? game.platforms : g.platforms }] })
              setGame({ ...game, role: "" })
            }}><Plus size={15} />Agregar juego</Button>
            <p className="text-xs text-[var(--muted-foreground)]">¿No está tu juego? En la versión real vas a poder crearlo. Estudios del catálogo: {COMPANIES.map((c) => c.name).join(", ")}.</p>
          </div>
        </Section>

        <Section id="portfolio" title="Portfolio" required>
          {me.portfolio.map((l, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-[var(--muted)] px-4 py-2.5 text-sm">
              <span><span className="font-semibold">{l.label}</span> · <span className="text-[var(--muted-foreground)]">{l.url}</span></span>
              <button onClick={() => updateMe({ portfolio: me.portfolio.filter((_, j) => j !== i) })} aria-label="Quitar" className="text-[var(--muted-foreground)] hover:text-[var(--pink)]"><Trash2 size={16} /></button>
            </div>
          ))}
          <div className="flex gap-2">
            <select className={inputCls + " w-40"} value={link.label} onChange={(e) => setLink({ ...link, label: e.target.value })}>{PORTFOLIO_KINDS.map((k) => <option key={k}>{k}</option>)}</select>
            <input className={inputCls} placeholder="url" value={link.url} onChange={(e) => setLink({ ...link, url: e.target.value })} />
            <Button variant="lilac" disabled={!link.url.trim()} onClick={() => { updateMe({ portfolio: [...me.portfolio, { label: link.label, url: link.url.trim() }] }); setLink({ ...link, url: "" }) }}><Plus size={15} /></Button>
          </div>
        </Section>

        <Section id="disponibilidad" title="Disponibilidad y Open To" required>
          <div><Label>Estado</Label><div className="mt-3"><MultiPick options={AVAILABILITY} value={av.status ? [av.status] : []} max={1} onChange={(v) => updateMe({ availability: { ...av, status: (v[0] ?? "") as AvailabilityStatus } })} /></div></div>
          <div><Label>Tipo de empleo</Label><div className="mt-3"><MultiPick options={EMPLOYMENT_TYPES} value={av.types} onChange={(v) => updateMe({ availability: { ...av, types: v } })} /></div></div>
          <div><Label>Modalidad</Label><div className="mt-3"><MultiPick options={WORK_MODES} value={av.modes} onChange={(v) => updateMe({ availability: { ...av, modes: v } })} /></div></div>
          <div><Label>Disponible desde</Label><div className="mt-3"><MultiPick options={TIMING} value={av.timing ? [av.timing] : []} max={1} onChange={(v) => updateMe({ availability: { ...av, timing: v[0] ?? "" } })} /></div></div>
          <div><Label>Open to</Label><div className="mt-3"><MultiPick options={OPEN_TO} value={me.openTo} onChange={(v) => updateMe({ openTo: v })} /></div></div>
        </Section>

        <Section id="global" title="Perfil de trabajo global" required>
          <Field label="Idiomas">
            <div className="space-y-2">
              {me.languages.map((l, i) => (
                <div key={i} className="flex gap-2">
                  <input className={inputCls} value={l.lang} onChange={(e) => updateMe({ languages: me.languages.map((x, j) => j === i ? { ...x, lang: e.target.value } : x) })} />
                  <select className={inputCls + " w-32"} value={l.level} onChange={(e) => updateMe({ languages: me.languages.map((x, j) => j === i ? { ...x, level: e.target.value } : x) })}>{LANG_LEVELS.map((x) => <option key={x}>{x}</option>)}</select>
                </div>
              ))}
              <button type="button" onClick={() => updateMe({ languages: [...me.languages, { lang: "Inglés", level: "B2" }] })} className="text-sm text-[var(--lilac)] flex items-center gap-1"><Plus size={14} />Agregar idioma</button>
            </div>
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Ciudadanía"><input className={inputCls} value={gw.citizenship} onChange={(e) => updateMe({ globalWork: { ...gw, citizenship: e.target.value } })} placeholder="Argentina" /></Field>
            <Field label="Permiso de trabajo / visa"><input className={inputCls} value={gw.workPermit} onChange={(e) => updateMe({ globalWork: { ...gw, workPermit: e.target.value } })} /></Field>
            <Field label="Expectativa salarial (opcional)"><div className="flex gap-2"><select className={inputCls + " w-24"} value={gw.currency ?? "USD"} onChange={(e) => updateMe({ globalWork: { ...gw, currency: e.target.value } })}>{["USD", "EUR", "ARS", "BRL", "MXN"].map((c) => <option key={c}>{c}</option>)}</select><input className={inputCls} value={gw.salary ?? ""} onChange={(e) => updateMe({ globalWork: { ...gw, salary: e.target.value, currency: gw.currency ?? "USD" } })} placeholder="3.000" /></div></Field>
            <Field label="Zona horaria"><input className={inputCls} value={me.timezone} onChange={(e) => updateMe({ timezone: e.target.value })} /></Field>
          </div>
          <div><Label>¿Te relocalizarías?</Label><div className="mt-3"><MultiPick options={["Sí", "No", "Depende"]} value={gw.relocate ? [gw.relocate] : []} max={1} onChange={(v) => updateMe({ globalWork: { ...gw, relocate: (v[0] ?? "") as "Sí" | "No" | "Depende" } })} /></div></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={gw.travel} onChange={(e) => updateMe({ globalWork: { ...gw, travel: e.target.checked } })} className="accent-[var(--lilac)]" />Disponible para viajar</label>
        </Section>

        <Section id="educacion" title="Educación">
          {me.education.map((e, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-[var(--muted)] px-4 py-2.5 text-sm">
              <span><span className="font-semibold">{e.institution}</span> · {e.degree}</span>
              <button onClick={() => updateMe({ education: me.education.filter((_, j) => j !== i) })} aria-label="Quitar" className="text-[var(--muted-foreground)] hover:text-[var(--pink)]"><Trash2 size={16} /></button>
            </div>
          ))}
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={inputCls} placeholder="Institución" value={edu.institution} onChange={(e) => setEdu({ ...edu, institution: e.target.value })} />
            <input className={inputCls} placeholder="Carrera" value={edu.degree} onChange={(e) => setEdu({ ...edu, degree: e.target.value })} />
            <input className={inputCls} placeholder="Inicio (año)" value={edu.start} onChange={(e) => setEdu({ ...edu, start: e.target.value })} />
            <input className={inputCls} placeholder="Fin (año)" value={edu.end} onChange={(e) => setEdu({ ...edu, end: e.target.value })} />
          </div>
          <Button variant="secondary" disabled={!edu.institution || !edu.degree} onClick={() => { updateMe({ education: [...me.education, { ...edu, end: edu.end || undefined }] }); setEdu({ institution: "", degree: "", start: "", end: "" }) }}><Plus size={15} />Agregar</Button>
        </Section>
      </div>

      <div className="mt-8 flex justify-end"><ButtonLink href="/demo/perfil">Listo</ButtonLink></div>
    </div>
  )
}
