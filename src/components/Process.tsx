import { SectionHeading } from "@/components/SectionHeading"

const STEPS = [
  {
    n: "01",
    title: "Agendamento",
    text: "Entre em contato pelo WhatsApp e agende o melhor horário para você.",
  },
  {
    n: "02",
    title: "Avaliação",
    text: "Nossa equipe avalia o estado do item e define o melhor processo de limpeza.",
  },
  {
    n: "03",
    title: "Higienização",
    text: "Aplicamos o processo profissional com produtos de alta performance.",
  },
  {
    n: "04",
    title: "Entrega",
    text: "Item limpo, seco e com cheiro agradável — pronto para usar.",
  },
]

export function Process() {
  return (
    <section id="processo" className="bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          tone="paper"
          accent="sof-blue"
          eyebrow="Simples e rápido"
          title={<>Como <span className="text-sof-blue">Funciona</span></>}
          description="Do agendamento ao resultado final, estamos com você em cada etapa do processo."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              className={`border-t-4 px-2 py-8 pr-6 ${
                i % 2 === 0 ? "border-sof-blue" : "border-sof-green"
              } ${i > 0 ? "md:border-l md:border-t-4 md:border-l-ink/10 md:pl-8" : ""}`}
            >
              <span className="font-display block text-4xl font-black text-ink/20">
                {step.n}
              </span>
              <h4 className="mt-4 text-lg font-bold">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
