import { SectionHeading } from "@/components/SectionHeading"
import { useTilt } from "@/hooks/useTilt"
import { useReveal } from "@/hooks/useReveal"

const TESTIMONIALS = [
  {
    quote:
      "Meu sofá parecia novo! A equipe foi super profissional, pontual e o resultado foi incrível. Super recomendo para todos!",
    name: "Mariana S.",
    place: "Curitiba, PR",
    featured: true,
  },
  {
    quote:
      "Contratei para higienizar o colchão e os bancos do carro. Trabalho impecável, odores eliminados e a secagem foi muito rápida!",
    name: "Rafael T.",
    place: "Curitiba, PR",
    featured: false,
  },
  {
    quote:
      "Minha filha tem alergia e depois da higienização do colchão melhorou muito. Equipe atenciosa e trabalho de altíssima qualidade.",
    name: "Ana Paula C.",
    place: "Curitiba, PR",
    featured: false,
  },
]

function TestimonialCard({ quote, name, place, featured }: (typeof TESTIMONIALS)[number]) {
  const ref = useTilt<HTMLDivElement>({ tilt: featured ? 5 : 6, lift: featured ? 5 : 6 })
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <div ref={revealRef} data-reveal className={featured ? "sm:col-span-3" : "sm:col-span-2"}>
      <div
        ref={ref}
        className={`relative h-full border border-paper/15 bg-ink p-8 ${featured ? "md:p-12" : ""}`}
      >
        <span
          className={`font-display pointer-events-none absolute top-0 right-6 leading-none text-sof-blue/10 select-none ${
            featured ? "text-[10rem]" : "text-7xl"
          }`}
        >
          &ldquo;
        </span>
        <p
          className={`relative leading-relaxed text-paper/80 ${featured ? "font-display text-2xl font-medium md:text-3xl" : "text-sm"}`}
        >
          {quote}
        </p>
        <div className="relative mt-8 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-sof-green/40 font-bold text-sof-green">
            {name[0]}
          </div>
          <div>
            <strong className="block text-sm text-paper">{name}</strong>
            <span className="text-xs text-paper/45">{place}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          eyebrow="O que dizem nossos clientes"
          title={<>Depoi<span className="text-sof-green">mentos</span></>}
          description="A satisfação dos nossos clientes é o melhor resultado que podemos ter."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
