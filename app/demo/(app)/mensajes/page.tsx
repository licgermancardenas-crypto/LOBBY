"use client"

import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { Send } from "lucide-react"
import { Avatar, Button, ButtonLink, Card, Empty, inputCls } from "@/components/demo/ui"
import { CONVERSATIONS, personBy, timeAgo } from "@/lib/demo/data"
import { useDemo } from "@/lib/demo/store"
import { cn } from "@/components/ui/utils"

function Inbox() {
  const d = useDemo()
  const sp = useSearchParams()
  const withParam = sp.get("con")
  const threads = [...CONVERSATIONS]
  if (withParam && !threads.some((t) => t.with === withParam) && personBy(withParam)) {
    threads.unshift({ id: "new", with: withParam, unread: false, messages: [] })
  }
  const [active, setActive] = useState(withParam ?? threads[0].with)
  const [text, setText] = useState("")
  const thread = threads.find((t) => t.with === active) ?? threads[0]
  const other = personBy(thread.with)!
  const mine = d.sent[thread.with] ?? []

  if (d.access === "visitor") {
    return <Empty icon="MessageCircle" title="Tus mensajes viven acá." text="Creá tu cuenta para escribirle a cualquier persona de la industria." action={<ButtonLink href="/demo/entrar">Crear cuenta</ButtonLink>} />
  }

  return (
    <Card className="grid md:grid-cols-[280px_1fr] h-[calc(100vh-11rem)] overflow-hidden">
      <div className="border-r border-[var(--border)] overflow-y-auto">
        {threads.map((t) => {
          const p = personBy(t.with)!
          const last = (d.sent[t.with]?.at(-1)?.text) ?? t.messages.at(-1)?.text ?? "Nueva conversación"
          return (
            <button key={t.with} onClick={() => setActive(t.with)} className={cn("w-full text-left flex gap-3 p-4 border-b border-[var(--border)]", active === t.with && "bg-[var(--muted)]")}>
              <Avatar name={p.name} hue={p.hue} size={40} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold flex items-center gap-2">{p.name}{t.unread && <span className="size-2 rounded-full bg-[var(--pink)]" />}</p>
                <p className="text-xs text-[var(--muted-foreground)] truncate">{last}</p>
              </div>
            </button>
          )
        })}
      </div>
      <div className="flex flex-col min-h-0">
        <div className="p-4 border-b border-[var(--border)] flex items-center gap-3">
          <Avatar name={other.name} hue={other.hue} size={36} />
          <div><p className="font-semibold text-sm">{other.name}</p><p className="text-xs text-[var(--muted-foreground)]">{other.roles[0]}</p></div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {thread.messages.map((m, i) => (
            <div key={i} className={cn("max-w-[75%] rounded-2xl px-4 py-2 text-sm", m.from === "me" ? "ml-auto bg-[var(--lilac)] text-white" : "bg-[var(--muted)]")}>
              {m.text}<p className="text-[10px] opacity-60 mt-1">{timeAgo(m.minutes)}</p>
            </div>
          ))}
          {mine.map((m, i) => (
            <div key={"s" + i} className="max-w-[75%] ml-auto rounded-2xl px-4 py-2 text-sm bg-[var(--lilac)] text-white">{m.text}<p className="text-[10px] opacity-60 mt-1">recién</p></div>
          ))}
        </div>
        <form className="p-4 border-t border-[var(--border)] flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; d.sendMessage(thread.with, text.trim()); if (d.access === "public") setText("") }}>
          <input className={inputCls} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Escribile a ${other.name.split(" ")[0]}…`} />
          <Button type="submit" variant="lilac" aria-label="Enviar"><Send size={16} /></Button>
        </form>
      </div>
    </Card>
  )
}

export default function Mensajes() {
  return <Suspense><Inbox /></Suspense>
}
