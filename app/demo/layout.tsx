import type { Metadata } from "next"
import { DemoProvider } from "@/lib/demo/store"

export const metadata: Metadata = {
  title: "Demo MVP",
  robots: { index: false, follow: false },
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <DemoProvider>{children}</DemoProvider>
}
