import { AppShell } from "@/components/demo/shell"

export default function DemoAppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>
}
