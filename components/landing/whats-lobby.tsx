// What's Lobby? — "un mundo de plataformas" (referencia: Branding/Banner 1).
// Un solo entorno continuo: cielo pastel, nubes, plataformas 3D flotantes
// (una por área de la industria) y la mascota oficial saltando entre ellas.
// Desktop: escena posicionada en unidades de contenedor (cqw) para escalar
// sin romper la composición. Mobile: columna en zigzag.

import Image from "next/image"
import { Briefcase, Building2, CalendarDays, Gamepad2, Handshake, Users } from "lucide-react"

const AREAS = [
  { icon: Users, title: "People", text: "Discover gaming professionals from around the world. Explore their experience, skills, portfolios and games they've worked on.", color: "var(--neon-violet)", x: 3, y: 33 },
  { icon: Building2, title: "Companies", text: "Explore studios, publishers, esports organizations and brands shaping the gaming industry.", color: "var(--neon-blue)", x: 36.5, y: 45 },
  { icon: Briefcase, title: "Jobs & Opportunities", text: "Find full-time positions, freelance projects, internships and collaborations.", color: "#f2a65a", x: 70, y: 31 },
  { icon: Gamepad2, title: "Games", text: "Discover games, explore projects and meet the people and studios behind them.", color: "var(--neon-cyan)", x: 9, y: 69 },
  { icon: CalendarDays, title: "Events", text: "Discover conferences, conventions, tournaments and networking opportunities around the world.", color: "var(--neon-pink)", x: 41, y: 79 },
  { icon: Handshake, title: "Connections", text: "Build your professional network and connect with people across the global gaming industry.", color: "var(--purple)", x: 72, y: 66 },
]

function Platform({ color, icon: Icon, wide = false }: { color: string; icon: typeof Users; wide?: boolean }) {
  return (
    <div className={`lobby-platform relative ${wide ? "w-full" : "w-[78%]"}`} style={{ ["--c" as string]: color }}>
      {/* pieza neón sobre la plataforma */}
      <span className="lobby-gem absolute right-[12%] top-0 grid -translate-y-[62%] place-items-center">
        <Icon className="size-[46%]" strokeWidth={2.2} />
      </span>
    </div>
  )
}

function Clouds() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="lobby-cloud left-[-10%] top-[18%] h-[18%] w-[45%]" style={{ ["--d" as string]: "70s" }} />
      <div className="lobby-cloud right-[-12%] top-[40%] h-[22%] w-[50%]" style={{ ["--d" as string]: "90s", ["--delay" as string]: "-30s" }} />
      <div className="lobby-cloud left-[5%] bottom-[8%] h-[20%] w-[55%]" style={{ ["--d" as string]: "80s", ["--delay" as string]: "-50s" }} />
      <div className="lobby-cloud right-[0%] bottom-[-4%] h-[24%] w-[60%] opacity-90" style={{ ["--d" as string]: "100s", ["--delay" as string]: "-10s" }} />
    </div>
  )
}

export function WhatsLobby() {
  return (
    <section id="whats-lobby" className="relative scroll-mt-0 overflow-hidden">
      {/* Mundo pastel continuo, fundido con el fondo oscuro arriba y abajo */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#a58cf0_0%,#e4d8ff_18%,#fbeefa_50%,#e4d8ff_80%,#b9a3f5_100%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-[var(--background)] via-[#3b2468]/70 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[var(--background)] via-[#3b2468]/60 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-[12%] bottom-[10%] opacity-40 [mask-image:linear-gradient(180deg,transparent,black_20%,black_75%,transparent)]">
        <Image src="/brand/sky.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute left-1/2 top-[30%] h-[40%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,217,168,.55),transparent)]" />
      <Clouds />

      <div className="relative z-[2] mx-auto max-w-7xl px-5 pb-48 pt-44 sm:px-8 sm:pt-48 lg:pb-40">
        <div className="lobby-scene relative lg:aspect-[1280/1020]">
          {/* Título */}
          <div className="relative z-10 max-w-xl lg:absolute lg:left-[3%] lg:top-0 lg:max-w-[46cqw]">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--purple)]">About</p>
            <h2 className="mt-3 text-4xl font-bold text-[var(--ink)] sm:text-5xl lg:text-[4.6cqw]">What&apos;s Lobby?</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--purple)] sm:text-lg lg:text-[1.45cqw]">
              Lobby is the global platform connecting the gaming industry. A place where people, companies, games and opportunities come together to build connections, discover what&apos;s next and grow together.
            </p>
          </div>

          {/* Mascota oficial saltando entre plataformas (Jobs ⇄ Companies en desktop) */}
          <div aria-hidden className="lobby-hop-x pointer-events-none absolute z-20 hidden lg:block" style={{ left: "71cqw", top: "10cqw" }}>
            <div className="lobby-hop-y">
              <Image src="/brand/mascot-cutout.webp" alt="" width={560} height={684} className="w-[13cqw] drop-shadow-[0_1.4cqw_1.4cqw_rgba(75,46,134,.35)]" />
            </div>
          </div>
          <div aria-hidden className="pointer-events-none relative z-20 mx-auto mt-10 w-36 sm:w-44 lg:hidden">
            <Image src="/brand/mascot-cutout.webp" alt="" width={560} height={684} className="lobby-piece w-full drop-shadow-[0_18px_18px_rgba(75,46,134,.35)]" style={{ ["--r" as string]: "-6deg" }} />
          </div>

          {/* Plataformas */}
          <ul className="relative mt-14 flex flex-col gap-14 lg:static lg:mt-0 lg:block">
            {AREAS.map((a, i) => (
              <li
                key={a.title}
                className={`lobby-bob w-[82%] sm:w-[60%] lg:absolute lg:w-[25cqw] ${i % 2 ? "self-end" : "self-start"}`}
                style={{ left: `${a.x}%`, top: `${a.y}%`, ["--delay" as string]: `${-i * 1.3}s` }}
              >
                <Platform color={a.color} icon={a.icon} />
                <h3 className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ink)] lg:mt-[1.9cqw] lg:text-[1.05cqw]">
                  <span className="size-2 rounded-full" style={{ background: a.color, boxShadow: `0 0 10px ${a.color}` }} />
                  {a.title}
                </h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[var(--purple)]/90 lg:text-[1.2cqw]">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
