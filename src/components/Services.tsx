import { SectionHeading } from "@/components/SectionHeading"
import { useTilt } from "@/hooks/useTilt"
import { useReveal } from "@/hooks/useReveal"
import { WHATSAPP_URL } from "@/lib/constants"

const SERVICES = [
  {
    icon: "fa-couch",
    title: "Sofás & Poltronas",
    text: "Limpeza profunda com remoção de manchas, odores, ácaros e bactérias acumuladas no tecido.",
    features: ["Tecidos e couro", "Remoção de manchas", "Antiácaro profissional"],
    featured: false,
  },
  {
    icon: "fa-bed",
    title: "Colchões",
    text: "Higienização completa para noites mais saudáveis. Remove ácaros, fungos e alérgenos com eficiência.",
    features: ["Casal, solteiro e king", "Eliminação de fungos", "Odorização incluída"],
    featured: true,
  },
  {
    icon: "fa-car",
    title: "Bancos Automotivos",
    text: "Revitalização interna completa do seu veículo. Bancos, tapetes e carpetes limpos como novos.",
    features: ["Tecido e couro", "Tapetes e carpetes", "Eliminação de odores"],
    featured: false,
  },
]

function ServiceCard({ icon, title, text, features, featured }: (typeof SERVICES)[number]) {
  const ref = useTilt<HTMLDivElement>({ tilt: 7, lift: 8 })
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <div ref={revealRef} data-reveal className={featured ? "md:-mt-8" : ""}>
      <div
        ref={ref}
        className={`h-full border-2 p-9 ${
          featured
            ? "border-ink bg-sof-blue text-paper shadow-[8px_8px_0_0_var(--sof-green)]"
            : "border-paper/15 bg-ink text-paper"
        }`}
      >
        {featured && (
          <span className="mb-6 inline-block border border-paper/40 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase">
            Mais Solicitado
          </span>
        )}
        <div
          className={`flex h-14 w-14 items-center justify-center border-2 text-xl ${
            featured ? "border-paper text-paper" : "border-sof-green text-sof-green"
          }`}
        >
          <i className={`fa-solid ${icon}`} />
        </div>
        <h3 className="mt-6 text-xl font-bold">{title}</h3>
        <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-paper/80" : "text-paper/55"}`}>
          {text}
        </p>
        <ul className="mt-6 flex flex-col gap-2.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-sm">
              <i
                className={`fa-solid fa-check text-xs ${featured ? "text-paper" : "text-sof-green"}`}
              />
              <span className={featured ? "text-paper/85" : "text-paper/70"}>{feature}</span>
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold ${
            featured ? "text-paper" : "text-sof-green"
          }`}
        >
          Solicitar serviço <i className="fa-solid fa-arrow-right text-xs" />
        </a>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          eyebrow="O que fazemos"
          title={<>Nossos <span className="text-sof-green">Serviços</span></>}
          description="Higienização especializada para cada necessidade, com resultados profissionais garantidos."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
