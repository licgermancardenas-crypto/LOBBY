"use client"

import { useState } from "react"
import { Button, ButtonLink, Card, Empty, Field, inputCls, Label, PageHeader } from "@/components/demo/ui"
import { useDemo } from "@/lib/demo/store"

function Toggle({ label, desc, defaultOn = true }: { label: string; desc?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div><p className="text-sm font-medium">{label}</p>{desc && <p className="text-xs text-[var(--muted-foreground)]">{desc}</p>}</div>
      <button role="switch" aria-checked={on} onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full p-0.5 transition ${on ? "bg-[var(--lilac)]" : "bg-[var(--muted)]"}`}>
        <span className={`block size-5 rounded-full bg-white transition ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  )
}

export default function Ajustes() {
  const d = useDemo()
  if (d.access === "visitor") return <Empty icon="Settings" title="Ajustes de tu cuenta." action={<ButtonLink href="/demo/entrar">Crear cuenta</ButtonLink>} />
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Ajustes" />
      <Card className="p-6 space-y-4">
        <Label>Cuenta</Label>
        <Field label="Email"><input className={inputCls} defaultValue="alex@email.com" /></Field>
        <Field label="Idioma de la plataforma"><select className={inputCls}><option>Español</option><option>Português</option><option>English</option></select></Field>
        <p className="text-sm text-[var(--muted-foreground)]">Conectado con: Google. Discord, Steam y GitHub llegan pronto.</p>
      </Card>
      <Card className="p-6">
        <Label>Privacidad</Label>
        <div className="divide-y divide-[var(--border)] mt-2">
          <Toggle label="Mostrar expectativa salarial" desc="Solo a recruiters de empleos a los que te postulás." defaultOn={false} />
          <Toggle label="Aparecer en búsquedas" desc="Requiere perfil público." />
          <Toggle label="Mostrar a qué eventos voy" />
        </div>
      </Card>
      <Card className="p-6">
        <Label>Notificaciones</Label>
        <div className="divide-y divide-[var(--border)] mt-2">
          <Toggle label="Empleos que coinciden con mi perfil" />
          <Toggle label="Solicitudes de conexión" />
          <Toggle label="Resumen semanal por email" defaultOn={false} />
        </div>
      </Card>
      <Card className="p-6 space-y-3">
        <Label>Demo</Label>
        <p className="text-sm text-[var(--muted-foreground)]">Estado actual: <span className="text-[var(--cream)] font-semibold">{d.access}</span>. Borra todo lo guardado en este navegador.</p>
        <Button variant="secondary" onClick={() => { d.reset(); location.href = "/demo" }}>Reiniciar demo</Button>
      </Card>
    </div>
  )
}
