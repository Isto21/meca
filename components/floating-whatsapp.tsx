import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "./whatsapp-button"

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar asistencia por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-4 font-semibold text-whatsapp-foreground shadow-lg shadow-whatsapp/40 transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 hover:shadow-xl active:scale-[0.98] sm:px-5"
    >
      <span className="pointer-events-none absolute inset-0 -z-10 rounded-full" aria-hidden="true">
        <span className="floating-whatsapp-pulse absolute inset-0 rounded-full bg-whatsapp/35" />
        <span className="absolute inset-[2px] rounded-full border border-white/30" />
      </span>
      <WhatsAppIcon className="size-7" />
      <span className="hidden text-sm sm:inline">Escríbeme</span>
    </a>
  )
}
