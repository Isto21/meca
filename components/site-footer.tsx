import { WHATSAPP_NUMBER, whatsappLink } from "@/lib/site"
import { Clock, MapPin, MessageCircle } from "lucide-react"

const displayNumber = `+${WHATSAPP_NUMBER}`

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-5xl px-5 py-12">
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="text-lg font-bold text-card-foreground">
              Mecánico Automotriz a Domicilio en Pinar del Río
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Reparación de carros a domicilio en Pinar del Río, Cuba. Mecánico
              especializado en reparación, directo, honesto y sin esperas.
            </p>
          </div>

          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp: {displayNumber}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-muted-foreground">
              <Clock className="size-4" aria-hidden="true" />
              Lunes a domingo, 7:00 a.m. – 8:00 p.m.
            </li>
            <li className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" />
              Servicio a domicilio en todo Pinar del Río, Cuba
            </li>
          </ul>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Mecánico a Domicilio. Todos los
            derechos reservados.
          </p>
          <p className="mt-1">
            Los precios varían según el diagnóstico y las piezas necesarias. El
            servicio está sujeto a disponibilidad y condiciones de acceso al
            vehículo.
          </p>
        </div>
      </div>
    </footer>
  )
}
