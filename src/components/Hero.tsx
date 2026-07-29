import { WHATSAPP_URL } from "@/lib/constants"
import { Button } from "@/components/ui/button"

const STATS = [
  { value: "500+", label: "Clientes atendidos" },
  { value: "5★", label: "Avaliação média" },
  { value: "3+", label: "Anos de experiência" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ink">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-center px-6 pt-32 pb-24 md:col-span-7 md:px-[6%] md:pt-40">
          <div className="mb-8 inline-flex w-fit items-center gap-2 border border-sof-green/40 px-3 py-1.5">
            <span className="h-1.5 w-1.5 bg-sof-green" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-sof-green uppercase">
              Higienização Premium em Curitiba
            </span>
          </div>

          <h1 className="font-display max-w-xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-black tracking-tight text-paper">
            Seu ambiente <span className="text-sof-green">limpo</span> e{" "}
            <span className="text-sof-blue">saudável</span> de verdade.
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/65">
            Sofás, colchões e bancos automotivos com limpeza profunda, remoção de
            ácaros e bactérias. Resultados visíveis desde o primeiro atendimento.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              nativeButton={false}
              render={<a href={WHATSAPP_URL} target="_blank" rel="noreferrer" />}
              className="h-14 rounded-none border-2 border-ink bg-sof-blue px-7 text-base font-semibold text-paper shadow-[6px_6px_0_0_var(--sof-green)] hover:bg-sof-blue"
            >
              Solicitar Orçamento
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href="#resultados" />}
              className="h-14 rounded-none border-2 border-paper/30 bg-transparent px-7 text-base font-semibold text-paper hover:bg-paper/10"
            >
              Ver Resultados →
            </Button>
          </div>
        </div>

        <div className="relative min-h-[320px] md:col-span-5">
          <img
            src="/images/sofalimpinho.jpeg"
            alt="Sofá higienizado pela SofCar"
            className="h-full w-full object-cover md:absolute md:inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent md:bg-gradient-to-l" />
        </div>
      </div>

      <div className="relative z-10 -mt-1 grid grid-cols-1 border-t-2 border-paper/15 bg-paper sm:grid-cols-3 md:absolute md:bottom-12 md:left-[6%] md:mt-0 md:w-fit md:grid-cols-3 md:border-2 md:border-ink">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="border-r-2 border-paper/15 px-8 py-6 last:border-r-0 md:border-ink/10"
          >
            <strong className="font-display block text-3xl font-black text-ink">
              {stat.value}
            </strong>
            <span className="text-xs text-ink/60">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
