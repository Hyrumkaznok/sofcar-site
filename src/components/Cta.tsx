import { Button } from "@/components/ui/button"
import { WHATSAPP_URL } from "@/lib/constants"

export function Cta() {
  return (
    <section className="border-y-2 border-ink bg-sof-blue py-24 text-center text-paper md:py-32">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-black tracking-tight">
          Pronto para transformar
          <br />
          seu ambiente?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-paper/80">
          Solicite um orçamento agora pelo WhatsApp. Resposta rápida, sem
          compromisso. Atendemos em Curitiba e região.
        </p>
        <Button
          nativeButton={false}
          render={<a href={WHATSAPP_URL} target="_blank" rel="noreferrer" />}
          className="mt-9 h-14 rounded-none border-2 border-ink bg-paper px-8 text-base font-semibold text-ink shadow-[6px_6px_0_0_var(--sof-green)] hover:bg-paper"
        >
          Falar no WhatsApp
        </Button>
      </div>
    </section>
  )
}
