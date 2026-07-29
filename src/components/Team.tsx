import { SectionHeading } from "@/components/SectionHeading"
import { useTilt } from "@/hooks/useTilt"
import { useReveal } from "@/hooks/useReveal"

const TEAM = [
  {
    img: "/images/Casalempresario.jpeg",
    alt: "Ricardo e Jeniffer — Fundadores da SofCar",
    name: "Ricardo & Jeniffer",
    role: "Fundadores",
    text: "Especialistas em higienização profissional e apaixonados por transformar ambientes e melhorar a qualidade de vida.",
    className: "md:col-span-7",
  },
  {
    img: "/images/Atendimentopremium.jpeg",
    alt: "Equipe SofCar — Atendimento Premium",
    name: "Atendimento Premium",
    role: "Nossa Equipe",
    text: "Atendimento profissional com foco total na satisfação do cliente e nos detalhes que fazem a diferença.",
    className: "md:col-span-5",
  },
]

function TeamCard({ img, alt, name, role, text, className }: (typeof TEAM)[number]) {
  const ref = useTilt<HTMLDivElement>({ tilt: 5, lift: 6 })
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <div ref={revealRef} data-reveal className={className}>
      <div ref={ref} className="border border-paper/15 bg-ink">
        <img src={img} alt={alt} className="h-72 w-full object-cover grayscale-[20%]" />
        <div className="p-7">
          <h3 className="text-lg font-bold text-paper">{name}</h3>
          <span className="mt-1 block text-[11px] font-bold tracking-[0.14em] text-sof-green uppercase">
            {role}
          </span>
          <p className="mt-3 text-sm leading-relaxed text-paper/55">{text}</p>
        </div>
      </div>
    </div>
  )
}

export function Team() {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          eyebrow="Quem somos"
          title={<>Nossa <span className="text-sof-green">Equipe</span></>}
          description="Profissionais dedicados a entregar o melhor resultado para você e sua família."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {TEAM.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  )
}
