import { CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { Reveal } from "./ui/reveal"

const points = [
  "Herramientas profesionales para cada tipo de avería",
  "Equipo de diagnóstico para detectar fallas con precisión",
  "Todo lo necesario llega contigo, sin depender de un taller",
]

export function Toolkit() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14">
        {/* Foto del kit de herramientas */}
        <Reveal as="div" delay={60} className="order-last lg:order-first">
          <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
            <Image
              src="/images/kit-herramientas.png"
              alt="Kit profesional de herramientas de un mecánico automotriz a domicilio en Pinar del Río"
              width={1024}
              height={1024}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </Reveal>

        {/* Texto */}
        <Reveal as="div" delay={120}>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Un taller completo que va hasta ti en Pinar del Río
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Como mecánico especializado en reparación en Pinar del Río, llevo
            conmigo herramientas profesionales y equipo de diagnóstico para
            resolver la mayoría de las averías en el sitio, con la misma calidad
            que un taller.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point, index) => (
              <Reveal
                key={point}
                as="li"
                delay={index * 70}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-foreground sm:text-base">
                  {point}
                </span>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
