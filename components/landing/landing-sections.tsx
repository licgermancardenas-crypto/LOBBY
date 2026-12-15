// Secciones de la landing pública (/). Server components; el planeta es el
// único client component (components/landing/lobby-globe.tsx).

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Briefcase, Building2, Gamepad2, Handshake, Users } from "lucide-react"
import { Wordmark } from "@/components/brand/wordmark"
import { LEGAL } from "@/lib/legal"
import { LobbyGlobe } from "./lobby-globe"
import { getCommunityRegions } from "@/lib/landing/community"

// Rutas existentes del producto (no se inventan flujos nuevos).
export const ROUTES = {
  signup: "/registro",
  login: "/login",
  explore: "/buscar",
  terms: "/terminos",
  privacy: "/privacidad",
  about: "#whats-lobby",
}

// Redes: completar con las URLs oficiales cuando existan.
const SOCIALS: { label: string; href: string; path: string }[] = [
  { label: "Instagram", href: "#", path: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" },
  { label: "X", href: "#", path: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.9 3h6.3l4.4 5.9L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" },
  { label: "Discord", href: "#", path: "M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12 0l.5.4-2 1 1.3 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7zM8.5 15.4c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z" },
  { label: "LinkedIn", href: "#", path: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" },
  { label: "YouTube", href: "#", path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" },
  { label: "TikTok", href: "#", path: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.7V9.5a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9a4.8 4.8 0 0 1-1-.2z" },
]

// Pieza en cruz de la identidad (las cruces 3D del cielo de marca).
export function Piece({ className = "", color = "lilac", style }: {
  className?: string; color?: "lilac" | "cream" | "pink"; style?: React.CSSProperties
}) {
  const fill = { lilac: ["#b49cff", "#6d47d9"], cream: ["#fff7ea", "#f0cfa6"], pink: ["#ffb3e3", "#d94aa3"] }[color]
  const id = `piece-${color}`
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={`lobby-piece pointer-events-none absolute ${className}`} style={style}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={fill[0]} />
          <stop offset="1" stopColor={fill[1]} />
        </linearGradient>
      </defs>
      <path
        d="M38 6h24a6 6 0 0 1 6 6v20h20a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H68v20a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V68H12a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6h20V12a6 6 0 0 1 6-6z"
        fill={`url(#${id})`}
      />
      <path d="M38 10h24a3 3 0 0 1 3 3v3H35v-3a3 3 0 0 1 3-3z" fill="#fff" opacity=".35" />
    </svg>
  )
}

const btn = "inline-flex items-center justify-center gap-2 rounded-2xl h-12 px-6 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lilac)]"
const btnPrimary = `${btn} bg-[var(--accent)] text-[var(--ink)] shadow-[0_8px_30px_-8px_rgba(255,212,90,.55)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-8px_rgba(255,212,90,.7)]`
const btnGhost = `${btn} border border-white/15 bg-white/5 text-[var(--cream)] backdrop-blur hover:border-[var(--lilac)] hover:bg-white/10`

export function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Lobby — home" className="flex items-center gap-2">
          <Image src="/brand/app-icon-3d.webp" alt="" width={40} height={40} className="rounded-xl" priority />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2 text-sm">
          <Link href={ROUTES.explore} className="hidden sm:inline px-3 py-2 text-[var(--lavender)] hover:text-[var(--cream)]">Explore</Link>
          <Link href={ROUTES.login} className="px-3 py-2 text-[var(--lavender)] hover:text-[var(--cream)]">Log in</Link>
          <Link href={ROUTES.signup} className="rounded-xl bg-white/10 px-4 py-2 font-semibold text-[var(--cream)] ring-1 ring-white/15 backdrop-blur hover:bg-white/15">
            Join Lobby
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function Hero() {
  const regions = getCommunityRegions()
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-20">
      {/* Fondo: violeta profundo + luz del cielo de marca detrás del planeta */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_45%,#3a2266_0%,#1d1131_45%,var(--background)_75%)]" />
      <div aria-hidden className="absolute -z-10 right-[-20%] top-0 h-full max-h-[1000px] w-[90%] opacity-30 [mask-image:radial-gradient(closest-side,black,transparent)] lg:right-[-10%] lg:w-[70%]">
        <Image src="/brand/sky.webp" alt="" fill priority sizes="70vw" className="object-cover blur-[2px]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-[var(--background)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 sm:px-8 lg:min-h-[min(100svh,920px)] lg:grid-cols-[1fr_1.05fr] lg:gap-0">
        <div className="relative z-10 max-w-xl py-6 lg:py-0">
          <h1 className="sr-only">Lobby — The Global Home for the Gaming Industry</h1>
          <Wordmark title="Lobby" className="lobby-rise h-16 w-auto text-[var(--cream)] sm:h-20 lg:h-24" />
          <p className="lobby-rise mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.32em] sm:text-sm" style={{ ["--delay" as string]: ".08s" }}>
            <span className="text-[var(--neon-cyan)]">Play.</span>
            <span className="text-[var(--neon-violet)]">Connect.</span>
            <span className="text-[var(--neon-pink)]">Create.</span>
          </p>
          <p className="lobby-rise mt-4 font-[family-name:var(--font-heading)] text-4xl font-semibold leading-[1.05] text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]" style={{ ["--delay" as string]: ".14s" }}>
            The Global Home for the Gaming Industry.
          </p>
          <p className="lobby-rise mt-5 max-w-md text-base text-[var(--lavender)] sm:text-lg" style={{ ["--delay" as string]: ".2s" }}>
            Discover people, opportunities, companies and games. Everything happening in the gaming industry, all in one place.
          </p>
          <div className="lobby-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--delay" as string]: ".26s" }}>
            <Link href={ROUTES.signup} className={btnPrimary}>Create your profile <ArrowRight size={18} /></Link>
            <Link href={ROUTES.explore} className={btnGhost}>Explore Lobby</Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-[720px]">
          <Piece className="left-[2%] top-[8%] w-10 sm:w-14" style={{ ["--r" as string]: "-14deg", ["--d" as string]: "8s" }} />
          <Piece color="cream" className="right-[6%] top-[4%] w-8 sm:w-10" style={{ ["--r" as string]: "18deg", ["--delay" as string]: "-2s" }} />
          <Piece color="pink" className="right-[1%] bottom-[16%] w-7 sm:w-9 opacity-90" style={{ ["--r" as string]: "10deg", ["--d" as string]: "9s" }} />
          <Piece className="left-[10%] bottom-[6%] w-16 opacity-60 blur-[2px] sm:w-20" style={{ ["--r" as string]: "24deg", ["--delay" as string]: "-4s" }} />
          <LobbyGlobe regions={regions} className="lobby-rise" />
          <p className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] text-[var(--lavender)]/60">
            Illustrative figures · drag to explore
          </p>
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  { icon: Users, title: "People", text: "Discover professionals, creators, developers and talent from across the gaming industry.", color: "var(--neon-violet)" },
  { icon: Building2, title: "Companies", text: "Discover studios, publishers, organizations and brands working in gaming.", color: "var(--neon-blue)" },
  { icon: Briefcase, title: "Jobs & Opportunities", text: "Find your next job, discover freelance projects and connect with companies looking for talent.", color: "var(--peach)" },
  { icon: Gamepad2, title: "Games", text: "Explore games and discover the people and studios behind them.", color: "var(--neon-cyan)" },
  { icon: Handshake, title: "Connections", text: "Build your professional network and connect with people who share your interests and goals.", color: "var(--neon-pink)" },
]

export function WhatsLobby() {
  return (
    <section id="whats-lobby" className="relative scroll-mt-10 pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--lilac)]">About</p>
            <h2 className="mt-3 text-4xl font-bold text-[var(--cream)] sm:text-5xl">What&apos;s Lobby?</h2>
            <p className="mt-5 max-w-md text-lg text-[var(--lavender)]">
              Lobby is the professional layer of the gaming industry. A global platform where talent, companies and opportunities come together.
            </p>
            <div className="relative mt-8 hidden aspect-[4/3] max-w-md overflow-hidden rounded-[2rem] ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(160,107,255,.6)] sm:block">
              <Image src="/brand/mascot.webp" alt="Lobby's mascot hatching from its egg" fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-[50%_40%]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--ink)]/85 to-transparent p-5">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold text-[var(--cream)]">Different pieces. Same game.</p>
              </div>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <li
                key={f.title}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[var(--card)]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--c)] hover:shadow-[0_20px_50px_-20px_var(--c)] ${i === FEATURES.length - 1 ? "sm:col-span-2" : ""}`}
                style={{ ["--c" as string]: f.color }}
              >
                <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-40" style={{ background: f.color }} />
                <div
                  className="grid size-12 place-items-center rounded-2xl ring-1 ring-white/10"
                  style={{ background: `linear-gradient(140deg, color-mix(in srgb, ${f.color} 35%, transparent), color-mix(in srgb, ${f.color} 8%, transparent))`, color: f.color, boxShadow: `0 0 24px -6px ${f.color}` }}
                >
                  <f.icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--cream)]">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--lavender)]">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] shadow-[0_40px_120px_-40px_rgba(160,107,255,.7)]">
        <Image src="/brand/sky.webp" alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover object-[50%_35%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[var(--cream)]/80 via-[var(--cream)]/35 to-transparent" />
        <div className="relative grid items-end md:grid-cols-[1.1fr_0.9fr]">
          <div className="px-7 py-12 sm:px-14 sm:py-16">
            <h2 className="text-4xl font-bold leading-[1.05] text-[var(--ink)] sm:text-5xl">Your next opportunity starts here.</h2>
            <p className="mt-4 text-lg text-[var(--purple)]">Join the global gaming industry community.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={ROUTES.signup} className={`${btn} bg-[var(--ink)] text-[var(--cream)] shadow-[0_10px_30px_-10px_rgba(26,16,35,.8)] hover:-translate-y-0.5 hover:bg-[var(--purple)]`}>
                Create your Lobby profile <ArrowRight size={18} />
              </Link>
              <Link href={ROUTES.login} className="px-2 py-2 text-[15px] font-medium text-[var(--ink)]/80 hover:text-[var(--ink)]">
                Already have an account? <span className="font-semibold underline underline-offset-4">Log in</span>
              </Link>
            </div>
          </div>
          <div className="relative h-56 sm:h-72 md:h-full md:min-h-[340px]">
            <Image src="/brand/mascot-peek.webp" alt="Lobby's mascot peeking over a wall" fill sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover object-[30%_100%] [mask-image:linear-gradient(to_right,transparent,black_25%)] md:[mask-image:linear-gradient(to_right,transparent,black_30%)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function LandingFooter() {
  const links = [
    { label: "About", href: ROUTES.about },
    { label: "Contact", href: `mailto:${LEGAL.email}` },
    { label: "Terms of Service", href: ROUTES.terms },
    { label: "Privacy Policy", href: ROUTES.privacy },
  ]
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Wordmark className="h-8 w-auto text-[var(--cream)]" />
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--lavender)]">Play. Connect. Create.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--lavender)]">
          {links.map((l) => <Link key={l.label} href={l.href} className="hover:text-[var(--cream)]">{l.label}</Link>)}
        </nav>
        <ul className="flex gap-2" aria-label="Social media">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} className="grid size-10 place-items-center rounded-xl bg-white/5 text-[var(--lavender)] ring-1 ring-white/10 transition hover:text-[var(--cream)] hover:ring-[var(--lilac)]">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden><path d={s.path} /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="pb-8 text-center text-xs text-[var(--lavender)]/60">© {new Date().getFullYear()} Lobby. A more open gaming industry.</p>
    </footer>
  )
}
