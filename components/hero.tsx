import { Clock, MapPin, ShieldCheck, Wrench } from "lucide-react"
import Image from "next/image"
import { WhatsAppButton } from "./whatsapp-button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand text-brand-foreground">
      {/* Fondo con gradiente CSS ligero, sin imágenes pesadas */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(120% 100% at 80% 0%, #1a6fc9 0%, #0056b3 45%, #003f82 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-12">
        {/* Texto */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Image
            src="/apple-icon.png"
            alt="Logo Mecánico Automotriz a Domicilio Pinar del Río"
            width={72}
            height={72}
            priority
            className="mb-5 size-16 rounded-2xl border border-white/20 shadow-lg sm:size-[72px]"
          />

          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur-sm sm:text-sm">
            <Wrench className="size-4" aria-hidden="true" />
            Mecánico automotriz a domicilio en Pinar del Río
          </span>

          <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Mecánico Automotriz a Domicilio en Pinar del Río, Cuba
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
            Reparación de carros a domicilio en Pinar del Río. Servicio rápido y
            profesional, sin grúas y sin esperas, directo en tu ubicación.
          </p>

          <div className="mt-8 w-full sm:w-auto">
            <WhatsAppButton size="lg" className="w-full sm:w-auto">
              Solicitar asistencia por WhatsApp
            </WhatsAppButton>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/80 lg:justify-start">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Diagnóstico confiable
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4" aria-hidden="true" />
              Atención rápida
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              En toda Pinar del Río
            </li>
          </ul>
        </div>

        {/* Foto del mecánico */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl ring-1 ring-white/10">
            <Image
              src="/images/mecanico-carro.png"
              alt="Mecánico automotriz a domicilio reparando el motor de un carro en Pinar del Río, Cuba"
              width={1024}
              height={1024}
              priority
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
