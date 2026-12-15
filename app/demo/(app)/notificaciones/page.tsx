"use client"

import Link from "next/link"
import { useEffect } from "react"
import { Bell, Briefcase, CalendarDays, Eye, Sparkles, UserPlus } from "lucide-react"
import { Avatar, ButtonLink, Card, Empty, PageHeader } from "@/components/demo/ui"
import { NOTIFICATIONS, companyBy, personBy, timeAgo } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"

const ICON = { connection: UserPlus, job: Briefcase, view: Eye, badge: Sparkles, event: CalendarDays } as const

export default function Notificaciones() {
  const d = useDemo()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (d.ready && d.access !== "visitor") d.markNotificationsRead() }, [d.ready, d.access])
  if (d.access === "visitor") return <Empty icon="Bell" title="Acá te avisamos lo importante." text="Conexiones, empleos que coinciden con vos y quién vio tu perfil." action={<ButtonLink href="/demo/entrar">Crear cuenta</ButtonLink>} />
  return (
    <div className="max-w-2xl">
      <PageHeader title="Notificaciones" />
      <Card className="divide-y divide-[var(--border)]">
        {NOTIFICATIONS.map((n) => {
          const p = personBy(n.who), c = companyBy(n.who)
          const I = ICON[n.kind as keyof typeof ICON] ?? Bell
          const href = p ? `/demo/p/${p.handle}` : c ? `/demo/empresas/${c.slug}` : n.kind === "event" ? "/demo/eventos" : "/demo/perfil"
          return (
            <Link key={n.id} href={href} className="flex items-center gap-4 p-4 hover:bg-[var(--muted)]/50">
              {p ? <Avatar name={p.name} hue={p.hue} size={40} /> : c ? <Avatar name={c.name} hue={c.hue} size={40} square /> : <div className="size-10 rounded-full bg-[var(--muted)] grid place-items-center text-[var(--lilac)]"><I size={18} /></div>}
              <p className="flex-1 text-sm">{p && <span className="font-semibold">{p.name} </span>}{c && <span className="font-semibold">{c.name} </span>}{n.text}</p>
              <span className="text-xs text-[var(--muted-foreground)] shrink-0">{timeAgo(n.minutes)}</span>
            </Link>
          )
        })}
      </Card>
    </div>
  )
}
