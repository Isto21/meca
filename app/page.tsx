import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { Toolkit } from "@/components/toolkit"
import { HowItWorks } from "@/components/how-it-works"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"

export default function Page() {
  return (
    <main className="min-h-dvh bg-background">
      <Hero />
      <Benefits />
      <Toolkit />
      <HowItWorks />
      <SiteFooter />
      <FloatingWhatsApp />
    </main>
  )
}
