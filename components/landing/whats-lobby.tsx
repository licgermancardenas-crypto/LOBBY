// What's Lobby? — extensión del arte "Banner 1 sin logo".
// El banner va a todo el ancho (con Lobby saltando, tal cual el original) y el
// mismo mundo continúa hacia abajo: cielo pastel, nubes y bloques flotantes del
// mismo material que los cubos del banner, uno por área. Una estela punteada
// sigue el salto de Lobby a través de los bloques.
// Desktop: escena en unidades de contenedor (cqw). Mobile: columna en zigzag.

import Image from "next/image"
import { Building2, CalendarDays, Gamepad2, Handshake, Users } from "lucide-react"

const AREAS = [
  { icon: Users, title: "People", text: "Discover gaming professionals from around the world. Explore their experience, skills, portfolios and games they've worked on.", tint: "#a06bff", x: 56, y: 6 },
  { icon: Building2, title: "Companies", text: "Explore studios, publishers, esports organizations and brands shaping the gaming industry.", tint: "#5b7cff", x: 14, y: 20 },
  { icon: Gamepad2, title: "Games", text: "Discover games, explore projects and meet the people and studios behind them.", tint: "#2fc6e8", x: 62, y: 38 },
  { icon: CalendarDays, title: "Events", text: "Discover conferences, conventions, tournaments and networking opportunities around the world.", tint: "#ff5cc0", x: 10, y: 54 },
  { icon: Handshake, title: "Connections", text: "Build your professional network and connect with people across the global gaming industry.", tint: "#f2a65a", x: 52, y: 70 },
]

// Recorrido del salto (coordenadas de la escena en cqw: 100 × 92).
const TRAIL = "M65 -9 Q 70 -3 71 4 S 35 10 29 18 S 70 28 77 36 S 32 46 25 52 S 62 62 67 68"

function Block({ tint, icon: Icon, title }: { tint: string; icon: typeof Users; title: string }) {
  return (
    <div className="lobby-block" style={{ ["--c" as string]: tint }}>
      <div className="lobby-block-top" />
      <div className="lobby-block-front">
        <span className="lobby-block-icon"><Icon className="size-[55%]" strokeWidth={2.2} /></span>
        <span className="lobby-block-title">{title}</span>
      </div>
    </div>
  )
}

export function WhatsLobby() {
  return (
    <section id="whats-lobby" className="relative scroll-mt-0 overflow-hidden">
      {/* Fondo continuo: arranca en el tono del borde inferior del banner */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,var(--background)_0%,#c4a8e4_12%,#e2d2f6_22%,#f3e6fb_38%,#fbeef6_55%,#e6d6fb_78%,#b9a3f5_92%,#6d4fb8_100%)]" />

      {/* Banner original a todo el ancho */}
      <div className="relative">
        <div className="relative h-[clamp(420px,37.2vw,760px)] w-full [mask-image:linear-gradient(180deg,black_70%,transparent)]">
          <Image src="/brand/banner-1.webp" alt="Lobby jumping between floating platforms" fill priority={false} sizes="100vw"
            className="object-cover object-[64%_50%]" />
          {/* fundido con el hero oscuro y con la extensión */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[var(--background)] via-[var(--background)]/50 to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#fff1ea]/70 via-[#fff1ea]/30 to-transparent md:block" />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:absolute md:inset-0 md:flex md:items-center">
          <div className="relative -mt-10 max-w-xl md:mt-8 md:max-w-[44%]">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--purple)]">About</p>
            <h2 className="mt-3 text-4xl font-bold text-[var(--ink)] sm:text-5xl lg:text-6xl">What&apos;s Lobby?</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--purple)] sm:text-lg">
              Lobby is the global platform connecting the gaming industry. A place where people, companies, games and opportunities come together to build connections, discover what&apos;s next and grow together.
            </p>
          </div>
        </div>
      </div>

      {/* El mundo continúa */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[34%] bottom-0">
        <div className="lobby-cloud left-[-12%] top-[8%] h-[16%] w-[50%]" style={{ ["--d" as string]: "70s" }} />
        <div className="lobby-cloud right-[-14%] top-[30%] h-[18%] w-[55%]" style={{ ["--d" as string]: "90s", ["--delay" as string]: "-30s" }} />
        <div className="lobby-cloud left-[0%] top-[58%] h-[18%] w-[60%]" style={{ ["--d" as string]: "85s", ["--delay" as string]: "-50s" }} />
        <div className="lobby-cloud right-[-6%] bottom-[6%] h-[20%] w-[60%]" style={{ ["--d" as string]: "100s", ["--delay" as string]: "-10s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-40 pt-16 sm:px-8 lg:pt-4">
        <div className="lobby-scene relative lg:aspect-[100/92]">
          <svg aria-hidden viewBox="0 -16 100 108" className="pointer-events-none absolute inset-x-0 -top-[16cqw] hidden h-[calc(100%+16cqw)] w-full lg:block">
            <defs>
              <linearGradient id="trail" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#a06bff" stopOpacity="0" />
                <stop offset=".15" stopColor="#a06bff" stopOpacity=".7" />
                <stop offset="1" stopColor="#ff5cc0" stopOpacity=".6" />
              </linearGradient>
            </defs>
            <path d={TRAIL} fill="none" stroke="url(#trail)" strokeWidth=".32" strokeLinecap="round" strokeDasharray=".01 1.1" className="lobby-trail" />
          </svg>

          <ul className="relative flex flex-col gap-16 lg:static lg:block">
            {AREAS.map((a, i) => (
              <li
                key={a.title}
                className={`lobby-bob w-[88%] sm:w-[62%] lg:absolute lg:w-[30cqw] ${i % 2 ? "self-end" : "self-start"}`}
                style={{ left: `${a.x}%`, top: `${a.y}cqw`, ["--delay" as string]: `${-i * 1.4}s` }}
              >
                <Block tint={a.tint} icon={a.icon} title={a.title} />
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--purple)] lg:mt-[1.6cqw] lg:text-[1.25cqw]">{a.text}</p>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  )
}
