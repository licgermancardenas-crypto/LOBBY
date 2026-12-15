// Datos mock del prototipo MVP (/demo). Todo es ficticio.
// Modelo alineado con LOBBY_MASTER_DOCUMENT (Person Profile MVP, Company,
// Games, Jobs, Events). Cuando se conecte Supabase, estos tipos son el contrato.

export type Access = "visitor" | "draft" | "public"

export type GameStatus = "Lanzado" | "Early Access" | "En desarrollo" | "Cancelado"
export type AvailabilityStatus =
  | "Open to Work"
  | "Open to Freelance"
  | "Open to Collaborations"
  | "Hiring"
  | "Not Looking"

export interface GameCredit {
  game: string // slug de Game
  role: string
  company: string // slug de Company o nombre libre
  start: string // YYYY-MM
  end?: string // vacío = actual
  platforms: string[]
}

export interface CreatorStat {
  platform: "Twitch" | "YouTube" | "TikTok" | "Instagram"
  followers: number
  avgViews: number
  verified: boolean
}

export interface Person {
  handle: string
  name: string
  pronouns?: string
  hue: number // color del avatar/banner (mock, sin fotos)
  hasPhoto: boolean
  country: string
  city: string
  timezone: string
  languages: { lang: string; level: string }[]
  bio: string
  areas: string[]
  roles: string[]
  seniority: string
  years: number | null
  skills: string[]
  games: GameCredit[]
  education: { institution: string; degree: string; start: string; end?: string }[]
  portfolio: { label: string; url: string }[]
  favorites?: { games: string[]; genres: string[]; platforms: string[] }
  availability: {
    status: AvailabilityStatus | ""
    types: string[]
    modes: string[]
    timing: string
  }
  openTo: string[]
  globalWork: {
    salary?: string
    currency?: string
    citizenship: string
    workPermit: string
    travel: boolean
    relocate: "Sí" | "No" | "Depende" | ""
  }
  achievements: { title: string; kind: string; year: number }[]
  events: { event: string; state: "Asistiré" | "Asistí" }[]
  badges: string[]
  verified: boolean
  creatorStats?: CreatorStat[]
  company?: string // slug de empresa actual
}

export interface Company {
  slug: string
  name: string
  hue: number
  kind: string
  tagline: string
  about: string
  country: string
  city: string
  size: string
  workModel: string
  founded: number
  hiring: boolean
  culture: string[]
  website: string
}

export interface Game {
  slug: string
  title: string
  company: string
  hue: number
  genres: string[]
  platforms: string[]
  status: GameStatus
  year: number
  description: string
}

export interface Job {
  id: string
  title: string
  company: string
  area: string
  seniority: string
  type: string
  mode: string
  location: string
  salary?: string
  postedDays: number
  applicants: number
  description: string
  responsibilities: string[]
  requirements: string[]
  skills: string[]
}

export interface LobbyEvent {
  slug: string
  name: string
  city: string
  country: string
  date: string
  kind: string
  hue: number
  attendees: number
  description: string
}

// ─── Taxonomías (documento maestro) ───────────────────────────────────────

export const AREAS = [
  "Game Development", "Esports", "Content Creation", "Blockchain Gaming", "Marketing",
  "Community", "Business", "Events", "Media", "Education", "QA", "Audio", "Art & Creative",
]
export const ROLES = [
  "Producer", "Game Designer", "Gameplay Programmer", "Engine Programmer", "Technical Artist",
  "3D Artist", "2D Artist", "Animator", "UI/UX Designer", "Sound Designer", "QA Tester",
  "Community Manager", "Streamer", "Content Creator", "Caster", "Coach", "Pro Player",
  "Marketing Manager", "Business Developer", "Event Producer",
]
export const SENIORITY = [
  "Student", "Intern", "Junior", "Semi Senior", "Senior", "Lead", "Principal", "Director",
  "Executive", "Founder",
]
export const SKILLS = [
  "Unity", "Unreal Engine", "Godot", "Blender", "Maya", "ZBrush", "Substance Painter",
  "Photoshop", "Figma", "Jira", "C#", "C++", "Python", "FMOD", "Wwise", "OBS",
  "Premiere Pro", "After Effects", "Game Design Docs", "Level Design", "Narrative Design",
  "Community Building", "Discord", "Shoutcasting", "Esports Ops", "Live Ops",
]
export const AVAILABILITY: AvailabilityStatus[] = [
  "Open to Work", "Open to Freelance", "Open to Collaborations", "Hiring", "Not Looking",
]
export const EMPLOYMENT_TYPES = ["Full Time", "Part Time", "Contract", "Freelance", "Internship"]
export const WORK_MODES = ["Remoto", "Híbrido", "Presencial"]
export const TIMING = ["Inmediata", "2 semanas", "1 mes", "Fecha a definir"]
export const OPEN_TO = [
  "Oportunidades full-time", "Proyectos freelance", "Colaboraciones", "Speaker en eventos",
  "Mentorear", "Ser mentoreado", "Game Jams", "Playtesting", "Mostrar mi juego",
  "Inversión", "Co-founder", "Partnerships", "Consultoría", "Networking",
]
export const COUNTRIES = [
  "Argentina", "Brasil", "Chile", "Colombia", "México", "Perú", "Uruguay", "España",
  "Estados Unidos",
]
export const LANG_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "Nativo"]

// ─── Badges generados por Lobby (no son Achievements) ─────────────────────

export const BADGES: Record<string, { label: string; desc: string; icon: string }> = {
  "early-member": { label: "Early Member", desc: "Se sumó a Lobby en el lanzamiento.", icon: "Sparkles" },
  "released-dev": { label: "Released Developer", desc: "Tiene al menos un juego lanzado.", icon: "Rocket" },
  "five-shipped": { label: "5 Games Shipped", desc: "Cinco juegos lanzados en su perfil.", icon: "Trophy" },
  "veteran": { label: "Industry Veteran", desc: "Más de 10 años en la industria.", icon: "Shield" },
  "hundred-connections": { label: "100 Connections", desc: "Cien conexiones en Lobby.", icon: "Users" },
  "verified-speaker": { label: "Verified Speaker", desc: "Speaker verificado en eventos.", icon: "Mic" },
  "verified-mentor": { label: "Verified Mentor", desc: "Mentor verificado por la comunidad.", icon: "HeartHandshake" },
  "verified-audience": { label: "Audiencia verificada", desc: "Métricas leídas directo de las plataformas.", icon: "BadgeCheck" },
}

// ─── Empresas ─────────────────────────────────────────────────────────────

export const COMPANIES: Company[] = [
  {
    slug: "nube-norte", name: "Nube Norte Studios", hue: 265, kind: "Estudio indie",
    tagline: "Juegos cozy con corazón latino.",
    about: "Estudio independiente de 24 personas en Buenos Aires. Hacemos juegos de exploración y narrativa para PC y consolas, con un pipeline 100% remoto-first.",
    country: "Argentina", city: "Buenos Aires", size: "11–50", workModel: "Remoto-first", founded: 2018,
    hiring: true, culture: ["Semana de 4 días en crunch-free", "Game jams internas", "Créditos para todo el equipo"],
    website: "nubenorte.example",
  },
  {
    slug: "pixel-andino", name: "Pixel Andino", hue: 20, kind: "Estudio",
    tagline: "Acción y roguelites desde Bogotá.",
    about: "Desarrollamos roguelites de acción con foco en game feel. Dos juegos lanzados en Steam y uno en Early Access.",
    country: "Colombia", city: "Bogotá", size: "11–50", workModel: "Híbrido", founded: 2016,
    hiring: true, culture: ["Playtests semanales", "Budget de formación", "Revenue share"],
    website: "pixelandino.example",
  },
  {
    slug: "volcan-games", name: "Volcán Games", hue: 345, kind: "Publisher",
    tagline: "Publicamos juegos latinoamericanos al mundo.",
    about: "Publisher boutique enfocado en estudios de LATAM. Financiamiento, QA, localización y marketing para lanzar en PC y consolas.",
    country: "México", city: "Ciudad de México", size: "51–200", workModel: "Híbrido", founded: 2012,
    hiring: true, culture: ["Mentoría a estudios", "Equipo multicultural", "Viajes a ferias"],
    website: "volcangames.example",
  },
  {
    slug: "condor-esports", name: "Cóndor Esports", hue: 200, kind: "Organización de esports",
    tagline: "El club de esports del Cono Sur.",
    about: "Organización con equipos de shooters tácticos y fighting games. Gaming house en Santiago y academia de talentos.",
    country: "Chile", city: "Santiago", size: "11–50", workModel: "Presencial", founded: 2019,
    hiring: false, culture: ["Academia de jugadores", "Psicólogo deportivo", "Contenido diario"],
    website: "condoresports.example",
  },
  {
    slug: "lumen-audio", name: "Lumen Audio", hue: 160, kind: "Estudio de audio",
    tagline: "Música y sonido para juegos.",
    about: "Estudio de audio interactivo: música adaptativa, diseño sonoro e integración en FMOD y Wwise.",
    country: "Brasil", city: "São Paulo", size: "1–10", workModel: "Remoto", founded: 2020,
    hiring: true, culture: ["Proyectos internacionales", "Horario flexible"],
    website: "lumenaudio.example",
  },
  {
    slug: "faro-qa", name: "Faro QA", hue: 50, kind: "Servicios de QA",
    tagline: "QA y localización para estudios de todo el mundo.",
    about: "Más de 80 testers en LATAM. Functional QA, compliance de consolas y localización ES/PT.",
    country: "Uruguay", city: "Montevideo", size: "51–200", workModel: "Remoto", founded: 2014,
    hiring: true, culture: ["Carrera de QA a dev", "Hardware provisto", "Inglés in-company"],
    website: "faroqa.example",
  },
]

// ─── Juegos ───────────────────────────────────────────────────────────────

export const GAMES: Game[] = [
  { slug: "jardin-de-niebla", title: "Jardín de Niebla", company: "nube-norte", hue: 270, genres: ["Cozy", "Exploración"], platforms: ["PC", "Switch"], status: "Lanzado", year: 2024, description: "Un jardín que solo crece cuando le contás historias." },
  { slug: "faro-del-sur", title: "Faro del Sur", company: "nube-norte", hue: 220, genres: ["Narrativo", "Puzzle"], platforms: ["PC", "PS5", "Xbox"], status: "En desarrollo", year: 2027, description: "Una guardiana de faro descubre mensajes en las tormentas." },
  { slug: "machete-run", title: "Machete Run", company: "pixel-andino", hue: 15, genres: ["Roguelite", "Acción"], platforms: ["PC", "Switch", "PS5"], status: "Lanzado", year: 2023, description: "Roguelite de acción en una selva que cambia en cada run." },
  { slug: "machete-run-2", title: "Machete Run II", company: "pixel-andino", hue: 30, genres: ["Roguelite", "Acción"], platforms: ["PC"], status: "Early Access", year: 2026, description: "La secuela, con co-op online para 3 jugadores." },
  { slug: "tlaloc", title: "Tláloc: La Lluvia", company: "volcan-games", hue: 190, genres: ["Aventura", "Plataformas"], platforms: ["PC", "PS5", "Xbox", "Switch"], status: "Lanzado", year: 2025, description: "Plataformas 2.5D inspirado en mitología mexica." },
  { slug: "neon-mate", title: "Neón Mate", company: "volcan-games", hue: 310, genres: ["Ritmo", "Arcade"], platforms: ["PC", "Mobile"], status: "Lanzado", year: 2022, description: "Arcade de ritmo con cumbia, trap y cuarteto." },
  { slug: "cordillera", title: "Cordillera Tactics", company: "condor-esports", hue: 205, genres: ["Shooter táctico"], platforms: ["PC"], status: "Cancelado", year: 2021, description: "Shooter táctico 5v5 cancelado en beta cerrada." },
  { slug: "eco-mar", title: "Eco del Mar", company: "lumen-audio", hue: 170, genres: ["Narrativo", "Musical"], platforms: ["PC", "Mobile"], status: "Lanzado", year: 2024, description: "Una experiencia musical submarina." },
]

// ─── Personas ─────────────────────────────────────────────────────────────

const emptyFav = { games: [], genres: [], platforms: [] }

export const PEOPLE: Person[] = [
  {
    handle: "vale.rios", name: "Valentina Ríos", pronouns: "ella", hue: 280, hasPhoto: true,
    country: "Argentina", city: "Buenos Aires", timezone: "GMT-3",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "C1" }],
    bio: "Producer con 9 años haciendo juegos chicos con equipos enormes de corazón. Me obsesiona que los equipos lleguen a fecha sin crunch.",
    areas: ["Game Development"], roles: ["Producer", "Game Designer"], seniority: "Lead", years: 9,
    skills: ["Jira", "Game Design Docs", "Unity", "Live Ops", "Figma"],
    games: [
      { game: "jardin-de-niebla", role: "Lead Producer", company: "nube-norte", start: "2021-03", end: "2024-06", platforms: ["PC", "Switch"] },
      { game: "faro-del-sur", role: "Lead Producer", company: "nube-norte", start: "2024-07", platforms: ["PC", "PS5", "Xbox"] },
      { game: "neon-mate", role: "Producer", company: "volcan-games", start: "2019-01", end: "2021-02", platforms: ["PC", "Mobile"] },
    ],
    education: [{ institution: "Universidad de Buenos Aires", degree: "Lic. en Diseño de Imagen y Sonido", start: "2011", end: "2016" }],
    portfolio: [{ label: "Website", url: "valerios.example" }, { label: "LinkedIn", url: "linkedin.com/in/valerios" }],
    favorites: { games: ["Hades", "Outer Wilds"], genres: ["Roguelite", "Narrativo"], platforms: ["PC", "Switch"] },
    availability: { status: "Hiring", types: ["Full Time"], modes: ["Remoto"], timing: "Inmediata" },
    openTo: ["Mentorear", "Speaker en eventos", "Networking"],
    globalWork: { citizenship: "Argentina, Italia", workPermit: "UE", travel: true, relocate: "Depende" },
    achievements: [{ title: "Best Indie Game — EVA", kind: "Premio", year: 2024 }, { title: "GDC Speaker", kind: "Reconocimiento", year: 2025 }],
    events: [{ event: "gdc-2027", state: "Asistiré" }, { event: "eva-2026", state: "Asistí" }],
    badges: ["released-dev", "verified-speaker", "early-member"], verified: true, company: "nube-norte",
  },
  {
    handle: "mateo.dev", name: "Mateo Fernández", pronouns: "él", hue: 210, hasPhoto: true,
    country: "Colombia", city: "Medellín", timezone: "GMT-5",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "B2" }],
    bio: "Gameplay programmer. Me gusta que los golpes se sientan. Unity de día, Godot los fines de semana.",
    areas: ["Game Development"], roles: ["Gameplay Programmer"], seniority: "Senior", years: 6,
    skills: ["Unity", "C#", "Godot", "C++", "Python"],
    games: [
      { game: "machete-run", role: "Gameplay Programmer", company: "pixel-andino", start: "2020-05", end: "2023-08", platforms: ["PC", "Switch", "PS5"] },
      { game: "machete-run-2", role: "Senior Gameplay Programmer", company: "pixel-andino", start: "2023-09", platforms: ["PC"] },
    ],
    education: [{ institution: "Universidad EAFIT", degree: "Ingeniería de Sistemas", start: "2014", end: "2019" }],
    portfolio: [{ label: "GitHub", url: "github.com/mateodev" }, { label: "itch.io", url: "mateodev.itch.io" }],
    favorites: emptyFav,
    availability: { status: "Open to Work", types: ["Full Time", "Contract"], modes: ["Remoto", "Híbrido"], timing: "1 mes" },
    openTo: ["Oportunidades full-time", "Game Jams", "Networking"],
    globalWork: { salary: "4.500", currency: "USD", citizenship: "Colombia", workPermit: "No requiere para remoto", travel: true, relocate: "Sí" },
    achievements: [{ title: "Global Game Jam — Ganador Medellín", kind: "Game Jam", year: 2022 }],
    events: [{ event: "big-festival-2027", state: "Asistiré" }],
    badges: ["released-dev", "early-member"], verified: false, company: "pixel-andino",
  },
  {
    handle: "lupe.art", name: "Guadalupe Mendoza", pronouns: "ella", hue: 330, hasPhoto: true,
    country: "México", city: "Guadalajara", timezone: "GMT-6",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "C1" }],
    bio: "3D artist y technical artist. Personajes estilizados, shaders y mucho color.",
    areas: ["Art & Creative"], roles: ["3D Artist", "Technical Artist"], seniority: "Senior", years: 8,
    skills: ["Blender", "ZBrush", "Substance Painter", "Unreal Engine", "Maya"],
    games: [
      { game: "tlaloc", role: "Lead Character Artist", company: "volcan-games", start: "2022-02", end: "2025-04", platforms: ["PC", "PS5", "Xbox", "Switch"] },
      { game: "neon-mate", role: "3D Artist", company: "volcan-games", start: "2020-01", end: "2022-01", platforms: ["PC", "Mobile"] },
    ],
    education: [{ institution: "Universidad de Guadalajara", degree: "Artes Visuales", start: "2012", end: "2016" }],
    portfolio: [{ label: "ArtStation", url: "artstation.com/lupeart" }, { label: "Instagram", url: "instagram.com/lupe.art" }],
    favorites: emptyFav,
    availability: { status: "Open to Freelance", types: ["Freelance", "Contract"], modes: ["Remoto"], timing: "2 semanas" },
    openTo: ["Proyectos freelance", "Colaboraciones", "Mentorear"],
    globalWork: { citizenship: "México", workPermit: "—", travel: false, relocate: "No" },
    achievements: [{ title: "Epic MegaGrant", kind: "Premio", year: 2023 }],
    events: [{ event: "gdc-2027", state: "Asistiré" }],
    badges: ["released-dev", "verified-mentor"], verified: true,
  },
  {
    handle: "nachocast", name: "Ignacio Paz", pronouns: "él", hue: 195, hasPhoto: true,
    country: "Chile", city: "Santiago", timezone: "GMT-3",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "B2" }, { lang: "Portugués", level: "B1" }],
    bio: "Caster de shooters tácticos y host. Si hay clutch, lo grito.",
    areas: ["Esports", "Content Creation"], roles: ["Caster", "Streamer"], seniority: "Semi Senior", years: 5,
    skills: ["Shoutcasting", "OBS", "Esports Ops", "Premiere Pro"],
    games: [{ game: "cordillera", role: "Caster oficial", company: "condor-esports", start: "2020-06", end: "2021-11", platforms: ["PC"] }],
    education: [],
    portfolio: [{ label: "Twitch", url: "twitch.tv/nachocast" }, { label: "YouTube", url: "youtube.com/@nachocast" }],
    favorites: emptyFav,
    availability: { status: "Open to Collaborations", types: ["Freelance"], modes: ["Remoto", "Presencial"], timing: "Inmediata" },
    openTo: ["Speaker en eventos", "Colaboraciones", "Partnerships"],
    globalWork: { citizenship: "Chile", workPermit: "—", travel: true, relocate: "Depende" },
    achievements: [{ title: "Mejor caster — Liga Andina", kind: "Premio", year: 2024 }],
    events: [{ event: "eva-2026", state: "Asistí" }],
    badges: ["verified-audience", "early-member"], verified: true,
    creatorStats: [
      { platform: "Twitch", followers: 184000, avgViews: 2900, verified: true },
      { platform: "YouTube", followers: 96000, avgViews: 21000, verified: true },
      { platform: "TikTok", followers: 240000, avgViews: 58000, verified: false },
    ],
  },
  {
    handle: "sofi.plays", name: "Sofía Almeida", pronouns: "ella", hue: 300, hasPhoto: true,
    country: "Brasil", city: "Porto Alegre", timezone: "GMT-3",
    languages: [{ lang: "Portugués", level: "Nativo" }, { lang: "Español", level: "C1" }, { lang: "Inglés", level: "B2" }],
    bio: "Streamer de indies latinoamericanos. Mi comunidad descubre juegos antes que nadie.",
    areas: ["Content Creation", "Community"], roles: ["Streamer", "Community Manager"], seniority: "Semi Senior", years: 4,
    skills: ["OBS", "Discord", "Community Building", "Premiere Pro"],
    games: [{ game: "machete-run-2", role: "Community Ambassador", company: "pixel-andino", start: "2025-01", platforms: ["PC"] }],
    education: [],
    portfolio: [{ label: "Twitch", url: "twitch.tv/sofiplays" }, { label: "TikTok", url: "tiktok.com/@sofi.plays" }],
    favorites: emptyFav,
    availability: { status: "Open to Collaborations", types: ["Freelance"], modes: ["Remoto"], timing: "Inmediata" },
    openTo: ["Playtesting", "Colaboraciones", "Partnerships"],
    globalWork: { citizenship: "Brasil", workPermit: "—", travel: true, relocate: "No" },
    achievements: [],
    events: [{ event: "big-festival-2027", state: "Asistiré" }],
    badges: ["verified-audience"], verified: false,
    creatorStats: [
      { platform: "Twitch", followers: 61000, avgViews: 1100, verified: true },
      { platform: "TikTok", followers: 132000, avgViews: 24000, verified: true },
      { platform: "Instagram", followers: 38000, avgViews: 9000, verified: true },
    ],
  },
  {
    handle: "tomi.audio", name: "Tomás Oliveira", pronouns: "él", hue: 160, hasPhoto: true,
    country: "Brasil", city: "São Paulo", timezone: "GMT-3",
    languages: [{ lang: "Portugués", level: "Nativo" }, { lang: "Inglés", level: "C2" }],
    bio: "Compositor y sound designer. Música adaptativa que reacciona a cómo jugás.",
    areas: ["Audio"], roles: ["Sound Designer"], seniority: "Lead", years: 11,
    skills: ["FMOD", "Wwise", "Unity", "Unreal Engine"],
    games: [
      { game: "eco-mar", role: "Composer & Audio Lead", company: "lumen-audio", start: "2022-01", end: "2024-03", platforms: ["PC", "Mobile"] },
      { game: "jardin-de-niebla", role: "Composer", company: "lumen-audio", start: "2022-06", end: "2024-06", platforms: ["PC", "Switch"] },
      { game: "tlaloc", role: "Sound Designer", company: "lumen-audio", start: "2023-01", end: "2025-04", platforms: ["PC", "PS5", "Xbox", "Switch"] },
    ],
    education: [{ institution: "Berklee Online", degree: "Game Audio", start: "2013", end: "2014" }],
    portfolio: [{ label: "Website", url: "tomiaudio.example" }, { label: "YouTube", url: "youtube.com/@tomiaudio" }],
    favorites: emptyFav,
    availability: { status: "Open to Freelance", types: ["Freelance", "Contract"], modes: ["Remoto"], timing: "1 mes" },
    openTo: ["Proyectos freelance", "Mentorear", "Consultoría"],
    globalWork: { citizenship: "Brasil, Portugal", workPermit: "UE", travel: true, relocate: "Depende" },
    achievements: [{ title: "Mejor banda sonora — BIG Festival", kind: "Premio", year: 2024 }],
    events: [{ event: "big-festival-2027", state: "Asistiré" }, { event: "gdc-2027", state: "Asistiré" }],
    badges: ["veteran", "released-dev", "verified-mentor"], verified: true, company: "lumen-audio",
  },
  {
    handle: "cami.qa", name: "Camila Suárez", pronouns: "ella", hue: 45, hasPhoto: true,
    country: "Uruguay", city: "Montevideo", timezone: "GMT-3",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "C1" }],
    bio: "QA Lead. Encuentro el bug antes que tus jugadores.",
    areas: ["QA"], roles: ["QA Tester"], seniority: "Lead", years: 7,
    skills: ["Jira", "Python", "Live Ops"],
    games: [
      { game: "tlaloc", role: "QA Lead", company: "faro-qa", start: "2024-01", end: "2025-04", platforms: ["PC", "PS5", "Xbox", "Switch"] },
      { game: "machete-run", role: "QA Tester", company: "faro-qa", start: "2022-09", end: "2023-08", platforms: ["PC", "Switch", "PS5"] },
    ],
    education: [{ institution: "Universidad ORT Uruguay", degree: "Analista Programador", start: "2015", end: "2017" }],
    portfolio: [{ label: "LinkedIn", url: "linkedin.com/in/camiqa" }],
    favorites: emptyFav,
    availability: { status: "Not Looking", types: [], modes: [], timing: "" },
    openTo: ["Mentorear", "Networking"],
    globalWork: { citizenship: "Uruguay", workPermit: "—", travel: false, relocate: "No" },
    achievements: [{ title: "ISTQB Foundation", kind: "Certificación", year: 2020 }],
    events: [],
    badges: ["released-dev"], verified: false, company: "faro-qa",
  },
  {
    handle: "rodri.coach", name: "Rodrigo Bianchi", pronouns: "él", hue: 230, hasPhoto: true,
    country: "Argentina", city: "Córdoba", timezone: "GMT-3",
    languages: [{ lang: "Español", level: "Nativo" }, { lang: "Inglés", level: "B1" }],
    bio: "Coach de shooters tácticos. Ex pro player. Armo equipos que se hablan.",
    areas: ["Esports"], roles: ["Coach", "Pro Player"], seniority: "Senior", years: 10,
    skills: ["Esports Ops", "Discord"],
    games: [{ game: "cordillera", role: "Head Coach", company: "condor-esports", start: "2019-08", end: "2021-11", platforms: ["PC"] }],
    education: [],
    portfolio: [{ label: "X", url: "x.com/rodricoach" }],
    favorites: emptyFav,
    availability: { status: "Open to Work", types: ["Full Time"], modes: ["Presencial", "Híbrido"], timing: "Inmediata" },
    openTo: ["Oportunidades full-time", "Mentorear", "Speaker en eventos"],
    globalWork: { citizenship: "Argentina", workPermit: "—", travel: true, relocate: "Sí" },
    achievements: [{ title: "Campeón Liga Sur", kind: "Premio", year: 2020 }],
    events: [{ event: "argentina-game-show-2027", state: "Asistiré" }],
    badges: ["veteran"], verified: false,
  },
]

// ─── Empleos ──────────────────────────────────────────────────────────────

export const JOBS: Job[] = [
  {
    id: "nn-gameplay", title: "Gameplay Programmer (Unity)", company: "nube-norte", area: "Game Development",
    seniority: "Semi Senior", type: "Full Time", mode: "Remoto", location: "LATAM", salary: "USD 3.000–4.200",
    postedDays: 2, applicants: 34,
    description: "Buscamos alguien que ame el game feel para sumarse a Faro del Sur. Vas a prototipar mecánicas con diseño y llevarlas a producción.",
    responsibilities: ["Implementar mecánicas de juego y sistemas de interacción", "Trabajar codo a codo con diseño y arte", "Optimizar para Switch"],
    requirements: ["3+ años con Unity y C#", "Al menos un juego lanzado", "Inglés B2 o superior"],
    skills: ["Unity", "C#"],
  },
  {
    id: "nn-community", title: "Community Manager", company: "nube-norte", area: "Community",
    seniority: "Junior", type: "Part Time", mode: "Remoto", location: "Argentina", postedDays: 6, applicants: 58,
    description: "Cuidá la comunidad de Jardín de Niebla y preparala para el lanzamiento de Faro del Sur.",
    responsibilities: ["Moderar Discord y redes", "Organizar playtests con la comunidad", "Reportar feedback al equipo"],
    requirements: ["Experiencia moderando comunidades", "Español nativo, inglés B1"],
    skills: ["Discord", "Community Building"],
  },
  {
    id: "pa-techart", title: "Technical Artist", company: "pixel-andino", area: "Art & Creative",
    seniority: "Senior", type: "Full Time", mode: "Híbrido", location: "Bogotá", salary: "USD 3.800–5.000",
    postedDays: 1, applicants: 12,
    description: "Puente entre arte y programación para Machete Run II: shaders, VFX y pipeline.",
    responsibilities: ["Shaders y VFX en Unity", "Herramientas para el equipo de arte", "Performance budget de rendering"],
    requirements: ["5+ años como Tech Artist", "Unity URP / Shader Graph", "Portfolio con VFX"],
    skills: ["Unity", "Blender", "Substance Painter"],
  },
  {
    id: "vg-producer", title: "Producer — Publishing", company: "volcan-games", area: "Game Development",
    seniority: "Senior", type: "Full Time", mode: "Híbrido", location: "Ciudad de México", salary: "MXN 70.000–90.000",
    postedDays: 4, applicants: 41,
    description: "Acompañá a 3 estudios de LATAM desde vertical slice hasta lanzamiento en consolas.",
    responsibilities: ["Planificación de milestones con estudios externos", "Coordinación de QA y certificación", "Reportes a dirección"],
    requirements: ["Experiencia lanzando en al menos una consola", "Inglés C1"],
    skills: ["Jira", "Live Ops"],
  },
  {
    id: "vg-marketing", title: "Marketing Manager", company: "volcan-games", area: "Marketing",
    seniority: "Senior", type: "Full Time", mode: "Remoto", location: "LATAM", postedDays: 9, applicants: 77,
    description: "Lanzamientos en Steam y consolas: wishlists, trailers, creadores y prensa.",
    responsibilities: ["Estrategia de lanzamiento por juego", "Campañas con creadores", "Presencia en ferias"],
    requirements: ["3+ lanzamientos en Steam", "Red de creadores LATAM"],
    skills: ["Community Building"],
  },
  {
    id: "lu-sound", title: "Sound Designer (Wwise)", company: "lumen-audio", area: "Audio",
    seniority: "Semi Senior", type: "Contract", mode: "Remoto", location: "Global", salary: "USD 35/h",
    postedDays: 3, applicants: 19,
    description: "Contrato de 6 meses para un juego de acción de un cliente internacional.",
    responsibilities: ["Diseño sonoro de combate", "Integración en Wwise + Unreal"],
    requirements: ["Reel de diseño sonoro", "Wwise", "Inglés B2"],
    skills: ["Wwise", "Unreal Engine"],
  },
  {
    id: "fq-qa", title: "QA Tester — Consolas", company: "faro-qa", area: "QA",
    seniority: "Junior", type: "Full Time", mode: "Remoto", location: "Uruguay / Argentina", postedDays: 5, applicants: 120,
    description: "Testing funcional y de compliance para lanzamientos en PlayStation, Xbox y Switch.",
    responsibilities: ["Ejecutar planes de prueba", "Reportar bugs claros en Jira", "Checklists de certificación"],
    requirements: ["Pasión por los juegos", "Inglés B1", "Atención al detalle"],
    skills: ["Jira"],
  },
  {
    id: "fq-intern", title: "Pasantía QA + Localización", company: "faro-qa", area: "QA",
    seniority: "Intern", type: "Internship", mode: "Remoto", location: "LATAM", postedDays: 12, applicants: 210,
    description: "Pasantía de 6 meses: testing y localización ES/PT.",
    responsibilities: ["Revisión de textos localizados", "Testing guiado"],
    requirements: ["Estudiante o recién recibido", "Portugués B1 suma"],
    skills: [],
  },
]

// ─── Eventos ──────────────────────────────────────────────────────────────

export const EVENTS: LobbyEvent[] = [
  { slug: "gdc-2027", name: "GDC 2027", city: "San Francisco", country: "Estados Unidos", date: "2027-03-15", kind: "Conferencia", hue: 250, attendees: 312, description: "La conferencia de desarrolladores más grande del mundo." },
  { slug: "big-festival-2027", name: "BIG Festival 2027", city: "São Paulo", country: "Brasil", date: "2027-06-24", kind: "Festival", hue: 160, attendees: 198, description: "El festival de juegos independientes más grande de LATAM." },
  { slug: "argentina-game-show-2027", name: "Argentina Game Show 2027", city: "Buenos Aires", country: "Argentina", date: "2027-08-08", kind: "Feria", hue: 200, attendees: 145, description: "Feria de videojuegos y cultura gamer." },
  { slug: "eva-2026", name: "EVA 2026", city: "Buenos Aires", country: "Argentina", date: "2026-11-20", kind: "Conferencia", hue: 290, attendees: 260, description: "Exposición de Videojuegos Argentina." },
  { slug: "gamescom-latam-2027", name: "Gamescom LATAM 2027", city: "São Paulo", country: "Brasil", date: "2027-04-30", kind: "Feria", hue: 30, attendees: 221, description: "La edición latinoamericana de la feria." },
  { slug: "lobby-jam-1", name: "Lobby Jam #1", city: "Online", country: "LATAM", date: "2027-01-22", kind: "Game Jam", hue: 320, attendees: 88, description: "48 horas, un tema secreto, equipos de todo LATAM." },
]

// ─── Home preview, mensajes y notificaciones ──────────────────────────────

export const POSTS = [
  { id: "p1", author: "vale.rios", minutes: 40, text: "Faro del Sur pasó la certificación de Xbox a la primera. Gracias QA. Ustedes son el equipo invisible de cada lanzamiento.", likes: 214, comments: 31 },
  { id: "p2", author: "lupe.art", minutes: 180, text: "Abro 2 cupos freelance para personajes estilizados en enero. Me interesan sobre todo juegos cozy.", likes: 98, comments: 12 },
  { id: "p3", author: "nachocast", minutes: 420, text: "Este finde casteo la final de la Liga Andina. 200k personas mirando un 1v3. Vengan.", likes: 351, comments: 47 },
  { id: "p4", author: "tomi.audio", minutes: 1500, text: "Hilo: cómo armamos la música adaptativa de Eco del Mar con 4 capas en FMOD.", likes: 176, comments: 22 },
]

export const CONVERSATIONS = [
  {
    id: "c1", with: "vale.rios", unread: true,
    messages: [
      { from: "vale.rios", text: "¡Hola! Vi tu perfil. Estamos buscando gameplay programmers para Faro del Sur.", minutes: 30 },
      { from: "vale.rios", text: "¿Te interesaría charlar esta semana?", minutes: 29 },
    ],
  },
  {
    id: "c2", with: "tomi.audio", unread: false,
    messages: [
      { from: "me", text: "¡Gracias por la charla en el BIG!", minutes: 2000 },
      { from: "tomi.audio", text: "¡A vos! Pasame el build cuando tengas audio placeholder.", minutes: 1990 },
    ],
  },
]

export const NOTIFICATIONS = [
  { id: "n1", kind: "connection", who: "mateo.dev", text: "quiere conectar con vos.", minutes: 12 },
  { id: "n2", kind: "job", who: "nube-norte", text: "publicó un empleo que coincide con tu perfil: Gameplay Programmer (Unity).", minutes: 120 },
  { id: "n3", kind: "view", who: "lupe.art", text: "vio tu perfil.", minutes: 300 },
  { id: "n4", kind: "badge", who: "lobby", text: "Ganaste el badge Early Member.", minutes: 1440 },
  { id: "n5", kind: "event", who: "big-festival-2027", text: "BIG Festival 2027: 12 de tus conexiones van a asistir.", minutes: 2880 },
]

// ─── Helpers ──────────────────────────────────────────────────────────────

/** "Hoy" fijo para que la demo sea determinística. */
export const DEMO_TODAY = new Date("2026-12-15T12:00:00")

export const personBy = (h: string) => PEOPLE.find((p) => p.handle === h)
export const companyBy = (s: string) => COMPANIES.find((c) => c.slug === s)
export const gameBy = (s: string) => GAMES.find((g) => g.slug === s)
export const jobBy = (id: string) => JOBS.find((j) => j.id === id)
export const eventBy = (s: string) => EVENTS.find((e) => e.slug === s)

export function timeAgo(minutes: number) {
  if (minutes < 60) return `hace ${minutes} min`
  if (minutes < 1440) return `hace ${Math.round(minutes / 60)} h`
  return `hace ${Math.round(minutes / 1440)} d`
}

export function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(".0", "")}M`
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(".0", "")}k`
  return String(n)
}
