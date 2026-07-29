import { SectionHeading } from "@/components/SectionHeading"
import { Badge } from "@/components/ui/badge"
import { useTilt } from "@/hooks/useTilt"
import { useReveal } from "@/hooks/useReveal"

const PRODUCTS = [
  {
    letter: "H",
    title: "Higienizante Pro",
    text: "Elimina germes, vírus e bactérias com ação imediata em tecidos e estofados.",
    tag: "Alta Eficácia",
    wide: true,
  },
  {
    letter: "E",
    title: "Extração Profunda",
    text: "Remove manchas, odores e resíduos das camadas mais internas do tecido.",
    tag: "Limpeza Total",
    wide: false,
  },
  {
    letter: "A",
    title: "Antiácaro Premium",
    text: "Proteção duradoura contra alérgenos, fungos e microorganismos invisíveis.",
    tag: "Uso Profissional",
    wide: false,
  },
  {
    letter: "F",
    title: "Fórmula Natural",
    text: "Biodegradável e hipoalergênico, seguro para crianças, idosos e pets.",
    tag: "Eco Friendly",
    wide: true,
  },
]

function ProductCard({ letter, title, text, tag, wide }: (typeof PRODUCTS)[number]) {
  const ref = useTilt<HTMLDivElement>({ tilt: 7, lift: 8 })
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <div
      ref={revealRef}
      data-reveal
      className={wide ? "sm:col-span-2" : "sm:col-span-1"}
    >
      <div
        ref={ref}
        className="grid h-full grid-cols-[auto_1fr] gap-6 border border-paper/15 bg-ink p-8 transition-[border-color] duration-300 hover:border-sof-blue/50"
      >
        <span className="font-display flex h-14 w-14 shrink-0 items-center justify-center border-2 border-sof-blue text-2xl font-black text-sof-blue">
          {letter}
        </span>
        <div>
          <h4 className="text-lg font-bold text-paper">{title}</h4>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/55">{text}</p>
          <Badge
            variant="outline"
            className="mt-4 rounded-none border-sof-green/40 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-sof-green uppercase"
          >
            {tag}
          </Badge>
        </div>
      </div>
    </div>
  )
}

export function Products() {
  return (
    <section id="produtos" className="bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          tone="paper"
          accent="sof-blue"
          eyebrow="Nossa Linha Profissional"
          title={
            <>
              Produtos de Alta
              <br />
              <span className="text-sof-blue">Performance</span>
            </>
          }
          description="Utilizamos a linha premium de higienização para garantir resultados profundos e duradouros em cada atendimento."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}
