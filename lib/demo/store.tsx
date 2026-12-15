"use client"

// Estado del prototipo: vive en el navegador (localStorage). Reemplazable por
// Supabase sin tocar las pantallas: estas solo usan useDemo().

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { Access, Person } from "./data"

export const ME_HANDLE = "yo"

export const EMPTY_ME: Person = {
  handle: ME_HANDLE, name: "", hue: 265, hasPhoto: false,
  country: "", city: "", timezone: "GMT-3", languages: [], bio: "",
  areas: [], roles: [], seniority: "", years: null, skills: [], games: [], education: [],
  portfolio: [], favorites: { games: [], genres: [], platforms: [] },
  availability: { status: "", types: [], modes: [], timing: "" },
  openTo: [],
  globalWork: { citizenship: "", workPermit: "", travel: false, relocate: "" },
  achievements: [], events: [], badges: ["early-member"], verified: false,
}

// Usuario de ejemplo a mitad de onboarding (para saltar directo a "Borrador").
export const SAMPLE_ME: Person = {
  ...EMPTY_ME,
  name: "Alex Moreno", pronouns: "elle", country: "Argentina", city: "Rosario",
  languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "B2" }],
  bio: "Game designer que viene del modding. Me encantan los sistemas que generan historias.",
  areas: ["Game Development"], roles: ["Game Designer", "Gameplay Programmer"],
  availability: { status: "Open to Work", types: ["Full Time"], modes: ["Remoto"], timing: "Inmediata" },
  openTo: ["Oportunidades full-time", "Game Jams", "Networking"],
}

// Mismo usuario con el estándar mínimo completo (para saltar a "Público").
export const COMPLETE_ME: Person = {
  ...SAMPLE_ME,
  hasPhoto: true, seniority: "Semi Senior", years: 4,
  skills: ["Unity", "C#", "Game Design Docs", "Level Design"],
  games: [{ game: "machete-run-2", role: "Game Designer", company: "pixel-andino", start: "2024-02", platforms: ["PC"] }],
  portfolio: [{ label: "itch.io", url: "alexmoreno.itch.io" }],
  globalWork: { citizenship: "Argentina", workPermit: "No requiere para remoto", travel: true, relocate: "Depende" },
}

export interface Requirement {
  id: string
  label: string
  mission: string
  done: boolean
}

// Estándar profesional mínimo (documento maestro §4).
export function requirements(p: Person): Requirement[] {
  return [
    { id: "photo", label: "Foto de perfil", mission: "Subí tu foto", done: p.hasPhoto },
    { id: "basics", label: "Nombre, país y ciudad", mission: "Completá tus datos básicos", done: !!(p.name && p.country && p.city) },
    { id: "bio", label: "Biografía", mission: "Escribí tu bio", done: p.bio.trim().length >= 20 },
    { id: "pro", label: "Área, rol, seniority y años", mission: "Contá qué hacés", done: p.areas.length > 0 && p.roles.length > 0 && !!p.seniority && p.years !== null },
    { id: "skills", label: "Al menos 3 skills", mission: "Sumá 3 skills", done: p.skills.length >= 3 },
    { id: "game", label: "Al menos 1 juego", mission: "Agregá tu primer juego", done: p.games.length > 0 },
    { id: "portfolio", label: "Al menos 1 link de portfolio", mission: "Sumá tu portfolio", done: p.portfolio.length > 0 },
    { id: "availability", label: "Disponibilidad", mission: "Marcá tu disponibilidad", done: !!p.availability.status },
    { id: "opento", label: "Open To", mission: "Elegí a qué estás abierto", done: p.openTo.length > 0 },
    { id: "global", label: "Perfil de trabajo global", mission: "Completá tu perfil global", done: p.languages.length > 0 && !!p.globalWork.citizenship && !!p.globalWork.relocate },
  ]
}

export type GateReason = "connect" | "message" | "apply" | "react" | "comment" | "save" | "browse" | "follow"

interface State {
  access: Access
  me: Person
  connections: string[] // handles
  pending: string[] // solicitudes enviadas
  saved: { kind: "job" | "person" | "company" | "game" | "event"; id: string }[]
  applications: { job: string; at: number }[]
  events: Record<string, "Asistiré">
  readNotifications: boolean
  deepViews: number
  sent: Record<string, { text: string; at: number }[]>
}

const INITIAL: State = {
  access: "visitor", me: EMPTY_ME, connections: ["tomi.audio"], pending: [], saved: [],
  applications: [], events: {}, readNotifications: false, deepViews: 0, sent: {},
}

const KEY = "lobby-demo-v1"
export const VISITOR_DEEP_LIMIT = 4

interface Ctx extends State {
  ready: boolean
  reqs: Requirement[]
  missing: Requirement[]
  gate: GateReason | null
  setGate: (g: GateReason | null) => void
  /** Devuelve true si la acción está permitida; si no, abre el modal. */
  guard: (r: GateReason) => boolean
  setAccess: (a: Access) => void
  updateMe: (patch: Partial<Person>) => void
  publish: () => boolean
  connect: (h: string) => void
  toggleSave: (kind: State["saved"][number]["kind"], id: string) => void
  isSaved: (kind: State["saved"][number]["kind"], id: string) => boolean
  apply: (job: string) => void
  toggleEvent: (slug: string) => void
  markNotificationsRead: () => void
  countDeepView: () => void
  sendMessage: (to: string, text: string) => void
  signUp: () => void
  reset: (to?: Access) => void
}

const DemoContext = createContext<Ctx | null>(null)

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(INITIAL)
  const [ready, setReady] = useState(false)
  const [gate, setGate] = useState<GateReason | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hidratar desde localStorage
      if (raw) setState({ ...INITIAL, ...JSON.parse(raw) })
    } catch {}
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(state))
  }, [state, ready])

  const reqs = useMemo(() => requirements(state.me), [state.me])
  const missing = reqs.filter((r) => !r.done)

  const guard = useCallback(
    (r: GateReason) => {
      if (state.access === "public") return true
      if (state.access === "draft" && (r === "browse" || r === "save" || r === "follow")) return true
      setGate(r)
      return false
    },
    [state.access],
  )

  const patch = (p: Partial<State>) => setState((s) => ({ ...s, ...p }))

  const ctx: Ctx = {
    ...state, ready, reqs, missing, gate, setGate, guard,
    setAccess: (access) => {
      setState((s) => {
        let me = s.me
        if (access === "draft" && !me.name) me = SAMPLE_ME
        if (access === "public" && requirements(me).some((r) => !r.done)) me = COMPLETE_ME
        return { ...s, access, deepViews: 0, me }
      })
    },
    updateMe: (p) => setState((s) => ({ ...s, me: { ...s.me, ...p } })),
    publish: () => {
      if (requirements(state.me).some((r) => !r.done)) return false
      patch({ access: "public" })
      return true
    },
    connect: (h) => {
      if (!guard("connect")) return
      setState((s) => (s.pending.includes(h) || s.connections.includes(h) ? s : { ...s, pending: [...s.pending, h] }))
    },
    toggleSave: (kind, id) => {
      if (!guard("save")) return
      setState((s) => {
        const has = s.saved.some((x) => x.kind === kind && x.id === id)
        return { ...s, saved: has ? s.saved.filter((x) => !(x.kind === kind && x.id === id)) : [...s.saved, { kind, id }] }
      })
    },
    isSaved: (kind, id) => state.saved.some((x) => x.kind === kind && x.id === id),
    apply: (job) => {
      if (!guard("apply")) return
      setState((s) => (s.applications.some((a) => a.job === job) ? s : { ...s, applications: [...s.applications, { job, at: Date.now() }] }))
    },
    toggleEvent: (slug) => {
      if (!guard("follow")) return
      setState((s) => {
        const events = { ...s.events }
        if (events[slug]) delete events[slug]
        else events[slug] = "Asistiré"
        return { ...s, events }
      })
    },
    markNotificationsRead: () => patch({ readNotifications: true }),
    countDeepView: () => {
      if (state.access !== "visitor") return
      setState((s) => ({ ...s, deepViews: s.deepViews + 1 }))
    },
    sendMessage: (to, text) => {
      if (!guard("message")) return
      setState((s) => ({ ...s, sent: { ...s.sent, [to]: [...(s.sent[to] ?? []), { text, at: Date.now() }] } }))
    },
    signUp: () => patch({ access: "draft", deepViews: 0 }),
    reset: (to = "visitor") =>
      setState({ ...INITIAL, access: to, me: to === "visitor" ? EMPTY_ME : SAMPLE_ME }),
  }

  return <DemoContext.Provider value={ctx}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const c = useContext(DemoContext)
  if (!c) throw new Error("useDemo fuera de DemoProvider")
  return c
}
