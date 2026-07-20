import type { LucideIcon } from "lucide-react"
import { Gauge, Stethoscope, Wrench } from "lucide-react"
import { Reveal } from "./ui/reveal"

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: Stethoscope,
    title: "Diagnóstico preciso",
    description:
      "Identifico la falla real de tu vehículo con herramientas y experiencia, sin adivinar ni gastos innecesarios.",
  },
  {
    icon: Wrench,
    title: "Reparación de carros a domicilio",
    description:
      "Resuelvo el problema justo donde estás en Pinar del Río. La mayoría de las averías se solucionan sin mover el carro.",
  },
  {
    icon: Gauge,
    title: "Servicio rápido en toda Pinar del Río",
    description:
      "Respondo enseguida y llego lo antes posible a cualquier punto de Pinar del Río para que vuelvas a tu ruta sin perder el día.",
  },
]

export function Benefits() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Mecánico especializado en reparación en Pinar del Río
        </h2>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Un servicio de reparación de carros a domicilio rápido, honesto y
          profesional, directo hasta tu ubicación en Pinar del Río.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {benefits.map((benefit, index) => (
          <Reveal
            key={benefit.title}
            as="div"
            delay={index * 80}
            className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
          >
            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
              <benefit.icon className="size-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {benefit.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
