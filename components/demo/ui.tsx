"use client"

// Primitivas visuales del prototipo. Brand Manual v1: superficies oscuras,
// cards redondeadas, lila como acento, rosa neón solo en detalles.

import Link from "next/link"
import * as Icons from "lucide-react"
import { cn } from "@/components/ui/utils"
import { BADGES } from "@/lib/demo/data"

export function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?"
}

export function Avatar({ name, hue, size = 40, square = false, empty = false, className }: {
  name: string; hue: number; size?: number; square?: boolean; empty?: boolean; className?: string
}) {
  return (
    <div
      className={cn(
        "shrink-0 grid place-items-center font-bold text-white select-none",
        square ? "rounded-xl" : "rounded-full",
        empty && "border-2 border-dashed border-[var(--border)] !bg-none bg-[var(--muted)] text-[var(--muted-foreground)]",
        className,
      )}
      style={{
        width: size, height: size, fontSize: size * 0.36,
        backgroundImage: empty ? undefined : `linear-gradient(135deg, hsl(${hue} 70% 62%), hsl(${hue + 40} 65% 42%))`,
      }}
      aria-hidden
    >
      {empty ? <Icons.Camera size={size * 0.4} /> : initials(name)}
    </div>
  )
}

export function Banner({ hue, className }: { hue: number; className?: string }) {
  return (
    <div
      className={cn("w-full", className)}
      style={{
        backgroundImage: `radial-gradient(circle at 80% 20%, hsl(${hue + 40} 90% 75% / .55), transparent 40%), linear-gradient(120deg, hsl(${hue} 55% 30%), hsl(${hue + 30} 60% 48%) 60%, #ffd9a8)`,
      }}
    />
  )
}

export function Card({ children, className, as: As = "div", ...rest }: {
  children: React.ReactNode; className?: string; as?: "div" | "section" | "article"
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <As className={cn("rounded-2xl border border-[var(--border)] bg-[var(--card)]", className)} {...rest}>
      {children}
    </As>
  )
}

type BtnVariant = "primary" | "secondary" | "ghost" | "lilac"
const btnBase = "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold px-4 h-10 transition disabled:opacity-50 disabled:pointer-events-none"
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-[var(--accent)] text-[var(--accent-foreground)] hover:brightness-105",
  lilac: "bg-[var(--lilac)] text-white hover:brightness-110",
  secondary: "border border-[var(--border)] bg-[var(--muted)] text-[var(--cream)] hover:border-[var(--lilac)]",
  ghost: "text-[var(--muted-foreground)] hover:text-[var(--cream)] hover:bg-[var(--muted)]",
}

export function Button({ variant = "primary", className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  return <button className={cn(btnBase, btnVariants[variant], className)} {...rest} />
}

export function ButtonLink({ href, variant = "primary", className, children }: {
  href: string; variant?: BtnVariant; className?: string; children: React.ReactNode
}) {
  return <Link href={href} className={cn(btnBase, btnVariants[variant], className)}>{children}</Link>
}

export function Chip({ children, active, onClick, className }: {
  children: React.ReactNode; active?: boolean; onClick?: () => void; className?: string
}) {
  const cls = cn(
    "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition",
    active
      ? "border-[var(--lilac)] bg-[var(--lilac)]/20 text-[var(--cream)]"
      : "border-[var(--border)] text-[var(--muted-foreground)]",
    onClick && "hover:border-[var(--lilac)] cursor-pointer",
    className,
  )
  return onClick ? (
    <button type="button" onClick={onClick} className={cls} aria-pressed={active}>{children}</button>
  ) : (
    <span className={cls}>{children}</span>
  )
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lavender)]", className)}>
      {children}
    </p>
  )
}

export function SectionTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {action}
    </div>
  )
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="text-[var(--muted-foreground)] mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Icon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  const C = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[name] ?? Icons.Sparkles
  return <C size={size} className={className} />
}

export function BadgeIcon({ id, size = 30 }: { id: string; size?: number }) {
  const b = BADGES[id]
  if (!b) return null
  return (
    <span
      title={`${b.label} — ${b.desc}`}
      className="grid place-items-center rounded-lg bg-gradient-to-br from-[var(--purple)] to-[var(--lilac)] text-[var(--cream)] ring-1 ring-white/10 shadow-[0_0_12px_rgba(139,110,242,.35)]"
      style={{ width: size, height: size }}
    >
      <Icon name={b.icon} size={size * 0.5} />
    </span>
  )
}

const STATUS_STYLES: Record<string, string> = {
  "Open to Work": "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
  "Open to Freelance": "bg-sky-400/15 text-sky-300 border-sky-400/30",
  "Open to Collaborations": "bg-[var(--lilac)]/15 text-[var(--lavender)] border-[var(--lilac)]/30",
  Hiring: "bg-[var(--pink)]/15 text-[var(--pink)] border-[var(--pink)]/30",
  "Not Looking": "bg-white/5 text-[var(--muted-foreground)] border-[var(--border)]",
}

export function StatusPill({ status }: { status: string }) {
  if (!status) return null
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold", STATUS_STYLES[status])}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function Empty({ icon = "Sparkles", title, text, action }: {
  icon?: string; title: string; text?: string; action?: React.ReactNode
}) {
  return (
    <Card className="p-10 text-center flex flex-col items-center gap-3">
      <div className="size-14 grid place-items-center rounded-2xl bg-[var(--muted)] text-[var(--lilac)]">
        <Icon name={icon} size={26} />
      </div>
      <p className="font-semibold text-lg">{title}</p>
      {text && <p className="text-sm text-[var(--muted-foreground)] max-w-sm">{text}</p>}
      {action}
    </Card>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="block text-xs text-[var(--muted-foreground)]">{hint}</span>}
    </label>
  )
}

export const inputCls =
  "w-full h-10 rounded-xl border border-[var(--border)] bg-[var(--muted)] px-3 text-sm text-[var(--cream)] placeholder:text-[var(--muted-foreground)]/60 outline-none focus:border-[var(--lilac)]"

export function MultiPick({ options, value, onChange, max }: {
  options: string[]; value: string[]; onChange: (v: string[]) => void; max?: number
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o)
        return (
          <Chip
            key={o}
            active={on}
            onClick={() => {
              if (on) onChange(value.filter((v) => v !== o))
              else if (!max || value.length < max) onChange([...value, o])
              else if (max === 1) onChange([o])
            }}
          >
            {on && <Icons.Check size={12} />}
            {o}
          </Chip>
        )
      })}
    </div>
  )
}
