// Comunidad global de Lobby para el planeta del hero.
//
// ⚠️ Los números son ILUSTRATIVOS (no son métricas reales). Para conectarlos a
// datos reales, reemplazar `getCommunityRegions()` por una consulta que cuente
// perfiles públicos por país, por ejemplo:
//   select country, count(*) from profiles where is_public group by country
// y mapear cada país a sus coordenadas con COUNTRY_COORDS. La UI solo depende
// del tipo CommunityRegion.

export interface CommunityRegion {
  /** ISO 3166-1 alfa-2 */
  code: string
  country: string
  lat: number
  lon: number
  people: number
  /** Color del punto/etiqueta: botones neón de la mascota. */
  accent: "blue" | "cyan" | "violet" | "pink" | "peach"
}

export const COUNTRY_COORDS: Record<string, { country: string; lat: number; lon: number }> = {
  AR: { country: "Argentina", lat: -34.6, lon: -58.4 },
  US: { country: "United States", lat: 37.8, lon: -100 },
  BR: { country: "Brazil", lat: -15.8, lon: -47.9 },
  DE: { country: "Germany", lat: 51.2, lon: 10.4 },
  JP: { country: "Japan", lat: 35.7, lon: 139.7 },
  MX: { country: "Mexico", lat: 19.4, lon: -99.1 },
  ES: { country: "Spain", lat: 40.4, lon: -3.7 },
  GB: { country: "United Kingdom", lat: 51.5, lon: -0.1 },
  CA: { country: "Canada", lat: 45.4, lon: -75.7 },
  KR: { country: "South Korea", lat: 37.6, lon: 127 },
  CL: { country: "Chile", lat: -33.4, lon: -70.6 },
  CO: { country: "Colombia", lat: 4.7, lon: -74.1 },
  FR: { country: "France", lat: 48.9, lon: 2.4 },
  AU: { country: "Australia", lat: -33.9, lon: 151.2 },
}

const SAMPLE: { code: string; people: number; accent: CommunityRegion["accent"] }[] = [
  { code: "AR", people: 100, accent: "violet" },
  { code: "US", people: 100, accent: "cyan" },
  { code: "BR", people: 100, accent: "pink" },
  { code: "DE", people: 100, accent: "blue" },
  { code: "JP", people: 100, accent: "pink" },
  { code: "MX", people: 100, accent: "peach" },
  { code: "ES", people: 100, accent: "violet" },
  { code: "KR", people: 100, accent: "blue" },
  { code: "CA", people: 100, accent: "violet" },
  { code: "AU", people: 100, accent: "peach" },
]

/** Hoy devuelve datos de ejemplo; mañana, conteos reales por país. */
export function getCommunityRegions(): CommunityRegion[] {
  return SAMPLE.map((s) => ({ ...s, ...COUNTRY_COORDS[s.code] }))
}

export function formatPeople(n: number) {
  return `+${n >= 1000 ? `${Math.floor(n / 1000)}k` : n} people`
}
