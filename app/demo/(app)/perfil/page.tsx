"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { Check, ChevronRight, PartyPopper } from "lucide-react"
import { ProfileView } from "@/components/demo/profile-view"
import { Button, ButtonLink, Card, Label } from "@/components/demo/ui"
import { useDemo } from "@/lib/demo/store"
import { cn } from "@/components/ui/utils"

const MISSION_ANCHOR: Record<string, string> = {
  photo: "foto", basics: "basicos", bio: "basicos", pro: "profesional", skills: "skills", game: "juegos",
  portfolio: "portfolio", availability: "disponibilidad", opento: "disponibilidad", global: "global",
}

function Missions() {
  const d = useDemo()
  const [published, setPublished] = useState(false)
  const done = d.reqs.filter((r) => r.done).length
  const all = d.missing.length === 0

  if (d.access === "public" && !published) return null

  if (published) {
    return (
      <Card className="p-6 bg-gradient-to-br from-[var(--purple)]/50 to-[var(--card)] flex items-center gap-4">
        <div className="size-12 rounded-2xl bg-[var(--yellow)] text-[var(--ink)] grid place-items-center"><PartyPopper /></div>
        <div className="flex-1">
          <p className="text-xl font-bold">¡Tu perfil es público!</p>
          <p className="text-sm text-[var(--muted-foreground)]">Ya aparecés en búsquedas y podés postularte, conectar y escribir.</p>
        </div>
        <ButtonLink href="/demo/empleos">Ver empleos</ButtonLink>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <Label className="!text-[var(--peach)]">Build your profile</Label>
          <h2 className="text-2xl font-bold mt-1">{all ? "Todo listo. ¿Publicamos?" : "Misiones para desbloquear Lobby"}</h2>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            {all ? "Tu perfil cumple el estándar profesional de Lobby." : "Sin formularios eternos. Una misión a la vez."}
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold">{done}<span className="text-[var(--muted-foreground)] text-lg">/{d.reqs.length}</span></p>
        </div>
      </div>
      <div className="mt-4 flex gap-1">
        {d.reqs.map((r) => <div key={r.id} className={cn("h-1.5 flex-1 rounded-full", r.done ? "bg-gradient-to-r from-[var(--lilac)] to-[var(--pink)]" : "bg-[var(--muted)]")} />)}
      </div>
      <div className="mt-5 grid sm:grid-cols-2 gap-2">
        {d.reqs.map((r) => (
          <Link key={r.id} href={`/demo/perfil/editar#${MISSION_ANCHOR[r.id]}`}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition", r.done ? "bg-[var(--muted)]/40 text-[var(--muted-foreground)]" : "bg-[var(--muted)] hover:ring-1 hover:ring-[var(--lilac)]")}>
            <span className={cn("size-6 grid place-items-center rounded-full shrink-0", r.done ? "bg-emerald-400/20 text-emerald-300" : "border border-[var(--border)]")}>
              {r.done && <Check size={14} />}
            </span>
            <span className={cn("flex-1", r.done && "line-through")}>{r.mission}</span>
            {!r.done && <ChevronRight size={15} className="text-[var(--muted-foreground)]" />}
          </Link>
        ))}
      </div>
      {all && <Button className="mt-5 w-full h-12" onClick={() => d.publish() && setPublished(true)}>Publicar mi perfil</Button>}
    </Card>
  )
}

function Welcome() {
  const sp = useSearchParams()
  const d = useDemo()
  if (!sp.get("bienvenida") || d.access !== "draft") return null
  return (
    <div className="mb-6 rounded-2xl border border-[var(--lilac)]/40 bg-[var(--lilac)]/10 p-4 text-sm">
      <span className="font-semibold">¡Bienvenide a Lobby, {d.me.name.split(" ")[0]}!</span> Ya podés explorar. Completá las misiones para aparecer en búsquedas y postularte.
    </div>
  )
}

export default function MiPerfil() {
  const d = useDemo()
  if (!d.ready) return null
  if (d.access === "visitor") {
    return (
      <Card className="p-10 text-center max-w-lg mx-auto">
        <h1 className="text-2xl font-bold">Todavía no tenés perfil.</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">Tu perfil es tu identidad profesional en gaming. Armalo en minutos.</p>
        <ButtonLink href="/demo/entrar" className="mt-6">Crear mi perfil</ButtonLink>
      </Card>
    )
  }
  return (
    <>
      <Suspense><Welcome /></Suspense>
      <ProfileView p={d.me} missions={<Missions />} />
    </>
  )
}
