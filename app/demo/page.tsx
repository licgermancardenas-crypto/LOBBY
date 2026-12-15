"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Briefcase, Gamepad2, Users } from "lucide-react"
import { Wordmark } from "@/components/brand/wordmark"
import { ButtonLink, Label } from "@/components/demo/ui"
import { PersonCard } from "@/components/demo/cards"
import { COMPANIES, JOBS, PEOPLE } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

export default function DemoLanding() {
  const d = useDemo()
  return (
    <div className="min-h-screen">
      <header className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Wordmark className="h-8 w-auto text-[var(--cream)]" />
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/demo/inicio" className="px-3 py-2 text-[var(--muted-foreground)] hover:text-[var(--cream)]">Explorar</Link>
          {d.access === "visitor" ? (
            <>
              <Link href="/demo/entrar" className="px-3 py-2 text-[var(--muted-foreground)] hover:text-[var(--cream)]">Iniciar sesión</Link>
              <ButtonLink href="/demo/entrar">Crear perfil</ButtonLink>
            </>
          ) : (
            <ButtonLink href="/demo/inicio">Ir a mi Lobby</ButtonLink>
          )}
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-10 pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <Label className="!text-[var(--peach)]">Play. Connect. Create. Together.</Label>
          <h1 className="mt-4 text-5xl sm:text-6xl font-bold leading-[1.05]">
            Tu carrera en gaming,<br /><span className="text-[var(--lilac)]">en un solo lugar.</span>
          </h1>
          <p className="mt-5 text-lg text-[var(--muted-foreground)] max-w-lg">
            Lobby reemplaza el CV por un perfil hecho de lo que importa: tus juegos, tus roles y la gente con la que los hiciste.
            Entrá por un trabajo. Quedate por la red.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/demo/entrar" className="h-12 px-6 text-base">Crear mi perfil <ArrowRight size={18} /></ButtonLink>
            <ButtonLink href="/demo/empleos" variant="secondary" className="h-12 px-6 text-base">Ver empleos</ButtonLink>
          </div>
          <div className="mt-10 flex gap-8 text-sm">
            <div><p className="text-2xl font-bold">{PEOPLE.length * 1240}</p><p className="text-[var(--muted-foreground)]">profesionales</p></div>
            <div><p className="text-2xl font-bold">{COMPANIES.length * 52}</p><p className="text-[var(--muted-foreground)]">empresas</p></div>
            <div><p className="text-2xl font-bold">{JOBS.length * 37}</p><p className="text-[var(--muted-foreground)]">empleos activos</p></div>
          </div>
        </div>
        <div className="relative aspect-square rounded-[2rem] overflow-hidden lobby-sky">
          <Image src="/brand/welcome-world.png" alt="" fill className="object-cover" priority />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-4">
        {[
          { icon: Gamepad2, t: "Tus juegos son tu CV.", s: "Cada juego con tu rol, el estudio, las plataformas y su estado." },
          { icon: Briefcase, t: "Postulate en un clic.", s: "Tu perfil ya tiene todo lo que un recruiter necesita ver." },
          { icon: Users, t: "Una red que es tuya.", s: "Estudios, publishers, esports, creadores. Different pieces. Same game." },
        ].map((f) => (
          <div key={f.t} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <f.icon className="text-[var(--lilac)]" />
            <p className="mt-4 text-xl font-semibold font-[family-name:var(--font-heading)]">{f.t}</p>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">{f.s}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-3xl font-bold">Gente que ya está en Lobby</h2>
          <Link href="/demo/personas" className="text-sm text-[var(--lilac)]">Ver todas →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PEOPLE.slice(0, 4).map((p) => <PersonCard key={p.handle} p={p} />)}
        </div>
      </section>

      <footer className="border-t border-[var(--border)] py-8 text-center text-xs text-[var(--muted-foreground)]">
        Prototipo MVP · datos ficticios · A more open gaming industry.
      </footer>
    </div>
  )
}
