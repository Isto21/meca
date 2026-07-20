import type { LucideIcon } from "lucide-react"
import { MapPin, MessageCircle, Wrench } from "lucide-react"
import { Reveal } from "./ui/reveal"
import { WhatsAppButton } from "./whatsapp-button"

interface Step {
  icon: LucideIcon
  title: string
  description: string
}

const steps: Step[] = [
  {
    icon: MessageCircle,
    title: "Escríbeme por WhatsApp",
    description: "Cuéntame qué le pasa a tu carro. Te respondo al momento.",
  },
  {
    icon: MapPin,
    title: "Comparte tu ubicación",
    description: "Envíame dónde estás y voy en camino hacia ti.",
  },
  {
    icon: Wrench,
    title: "Arreglo tu vehículo ahí mismo",
    description: "Reparo la avería en el lugar y vuelves a la carretera.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Cómo funciona la reparación de carros a domicilio en Pinar del Río
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Tres pasos simples para tener tu carro andando de nuevo, sin salir de
            Pinar del Río.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 90}
              className="relative rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-brand text-brand-foreground">
                <step.icon className="size-6" aria-hidden="true" />
              </div>
              <span className="absolute right-4 top-4 text-3xl font-extrabold text-brand/15">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-card-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <WhatsAppButton size="lg" className="w-full sm:w-auto">
            Empezar ahora por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
