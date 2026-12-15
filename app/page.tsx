import type { Metadata } from "next"
import { FinalCta, Hero, LandingFooter, LandingHeader, WhatsLobby } from "@/components/landing/landing-sections"

export const metadata: Metadata = {
  title: { absolute: "Lobby — The Global Home for the Gaming Industry" },
  description:
    "Discover people, opportunities, companies and games. Everything happening in the gaming industry, all in one place.",
  openGraph: {
    title: "Lobby — The Global Home for the Gaming Industry",
    description: "Play. Connect. Create.",
  },
}

export default function LandingPage() {
  return (
    <div className="relative flex min-h-full flex-col">
      <LandingHeader />
      <main className="flex-1">
        <Hero />
        <WhatsLobby />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  )
}
