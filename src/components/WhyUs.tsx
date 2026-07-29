import { SectionHeading } from "@/components/SectionHeading"
import { useTilt } from "@/hooks/useTilt"
import { useReveal } from "@/hooks/useReveal"

const ITEMS = [
  {
    n: "01",
    title: "Elimina Ácaros e Bactérias",
    text: "Processo certificado que remove 99% dos microorganismos prejudiciais à saúde.",
  },
  {
    n: "02",
    title: "Produtos Seguros",
    text: "Utilizamos apenas produtos biodegradáveis, seguros para crianças e pets.",
  },
  {
    n: "03",
    title: "Secagem Rápida",
    text: "Técnica de baixa umidade que garante secagem em 2 a 4 horas.",
  },
  {
    n: "04",
    title: "Garantia de Qualidade",
    text: "Satisfação garantida ou refazemos o serviço sem custo adicional.",
  },
]

function WhyCard({ n, title, text }: (typeof ITEMS)[number]) {
  const ref = useTilt<HTMLDivElement>({ tilt: 6, lift: 6 })
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <div ref={revealRef} data-reveal className="[transform-style:preserve-3d]">
      <div
        ref={ref}
        className="h-full border border-paper/15 bg-ink p-8 transition-[border-color] duration-300 hover:border-sof-green/50"
      >
        <span className="font-display block text-5xl leading-none font-black text-sof-green/30">
          {n}
        </span>
        <h4 className="mt-6 text-lg font-bold text-paper">{title}</h4>
        <p className="mt-3 text-sm leading-relaxed text-paper/55">{text}</p>
      </div>
    </div>
  )
}

export function WhyUs() {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          eyebrow="Por que escolher a SofCar?"
          title={
            <>
              Mais do que limpeza,
              <br />é cuidado com a sua <span className="text-sof-green">saúde</span>.
            </>
          }
          description="Trabalhamos com produtos profissionais e técnicas avançadas para garantir um ambiente livre de contaminantes invisíveis."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
          <div className="relative min-h-[280px] overflow-hidden md:col-span-2">
            <img
              src="/images/Higienizado3.jpeg"
              alt="Higienização profissional SofCar"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-3">
            {ITEMS.map((item) => (
              <WhyCard key={item.n} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
