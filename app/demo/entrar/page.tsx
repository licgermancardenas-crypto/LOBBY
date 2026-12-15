"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Building2, Mail, User } from "lucide-react"
import { Wordmark } from "@/components/brand/wordmark"
import { Button, inputCls } from "@/components/demo/ui"
import { cn } from "@/components/ui/utils"

export default function Entrar() {
  const router = useRouter()
  const [step, setStep] = useState<"auth" | "type">("auth")
  const [mode, setMode] = useState<"signup" | "login">("signup")
  const [kind, setKind] = useState<"person" | "company">("person")

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block lobby-sky relative">
        <div className="absolute inset-0 bg-[url('/brand/welcome-world.png')] bg-cover bg-center" />
        <div className="absolute bottom-10 left-10 right-10 rounded-3xl bg-[var(--ink)]/80 backdrop-blur p-6">
          <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">People. Opportunities. Games.</p>
          <p className="text-[var(--muted-foreground)]">All in one place.</p>
        </div>
      </div>

      <div className="flex flex-col px-6 py-8">
        <Link href="/demo" className="text-[var(--cream)]"><Wordmark className="h-7 w-auto" /></Link>
        <div className="flex-1 grid place-items-center">
          <div className="w-full max-w-sm">
            {step === "auth" ? (
              <>
                <h1 className="text-3xl font-bold">{mode === "signup" ? "Creá tu cuenta" : "Bienvenide de vuelta"}</h1>
                <p className="mt-2 text-[var(--muted-foreground)]">{mode === "signup" ? "Gratis. Un minuto. Después armamos tu perfil juntos." : "Entrá a tu Lobby."}</p>

                <div className="mt-8 space-y-3">
                  <Button variant="secondary" className="w-full h-12" onClick={() => setStep("type")}>
                    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
                    Continuar con Google
                  </Button>
                  <Button className="w-full h-12 !bg-[#5865F2] !text-white" onClick={() => setStep("type")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12 0l.5.4-2 1 1.3 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7zM8.5 15.4c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>
                    Continuar con Discord
                  </Button>
                  <div className="flex items-center gap-3 py-2 text-xs text-[var(--muted-foreground)]"><div className="flex-1 border-t border-[var(--border)]" />o con email<div className="flex-1 border-t border-[var(--border)]" /></div>
                  <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setStep("type") }}>
                    <input type="email" required placeholder="tu@email.com" className={inputCls + " h-12"} />
                    <input type="password" required placeholder="Contraseña" className={inputCls + " h-12"} />
                    <Button type="submit" variant="lilac" className="w-full h-12"><Mail size={16} />{mode === "signup" ? "Crear cuenta" : "Entrar"}</Button>
                  </form>
                </div>
                <p className="mt-6 text-sm text-center text-[var(--muted-foreground)]">
                  {mode === "signup" ? "¿Ya tenés cuenta?" : "¿No tenés cuenta?"}{" "}
                  <button className="text-[var(--lilac)] font-semibold" onClick={() => setMode(mode === "signup" ? "login" : "signup")}>
                    {mode === "signup" ? "Iniciá sesión" : "Creala"}
                  </button>
                </p>
                <p className="mt-4 text-xs text-center text-[var(--muted-foreground)]">Steam y GitHub llegan pronto. Prototipo: cualquier opción continúa.</p>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold">¿Qué tipo de perfil?</h1>
                <p className="mt-2 text-[var(--muted-foreground)]">Podés sumar una empresa más adelante.</p>
                <div className="mt-8 grid gap-3">
                  {[
                    { id: "person" as const, icon: User, t: "Perfil personal", s: "Para profesionales, creadores, jugadores y estudiantes." },
                    { id: "company" as const, icon: Building2, t: "Perfil de empresa", s: "Estudios, publishers, organizaciones y agencias." },
                  ].map((o) => (
                    <button key={o.id} onClick={() => setKind(o.id)}
                      className={cn("text-left rounded-2xl border p-5 flex gap-4 transition", kind === o.id ? "border-[var(--lilac)] bg-[var(--lilac)]/10" : "border-[var(--border)] hover:border-[var(--lilac)]/60")}>
                      <o.icon className="text-[var(--lilac)] shrink-0" />
                      <div><p className="font-semibold">{o.t}</p><p className="text-sm text-[var(--muted-foreground)]">{o.s}</p></div>
                    </button>
                  ))}
                </div>
                {kind === "company" && (
                  <p className="mt-4 rounded-xl bg-[var(--muted)] p-3 text-sm text-[var(--muted-foreground)]">
                    El onboarding de empresas es un flujo aparte que todavía está en definición. En este prototipo seguimos con un perfil personal.
                  </p>
                )}
                <Button className="w-full h-12 mt-6" onClick={() => router.push("/demo/onboarding")}>Continuar</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
