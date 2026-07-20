// Número de WhatsApp en formato internacional, sin "+" ni espacios.
// Cambia este número por el tuyo (código de Cuba: 53).
export const WHATSAPP_NUMBER = "5354610103"

const DEFAULT_MESSAGE =
  "Hola, mi carro se detuvo y necesito asistencia mecánica a domicilio. ¿Puedes ayudarme?"

export function whatsappLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}


