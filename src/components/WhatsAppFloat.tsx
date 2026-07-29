import { WHATSAPP_URL } from "@/lib/constants"

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-6 bottom-6 z-50 flex h-16 w-16 animate-[whatsapp-pulse_2.5s_ease-in-out_infinite] items-center justify-center rounded-full border-2 border-ink bg-[#25d366] text-3xl text-white transition-transform hover:scale-110"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  )
}
