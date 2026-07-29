import { SectionHeading } from "@/components/SectionHeading"
import { useReveal } from "@/hooks/useReveal"

const GALLERY = [
  {
    src: "/images/Sofa higienizado .jpeg",
    alt: "Sofá higienizado pela SofCar",
    label: "Sofá Higienizado",
    className: "sm:col-span-3 sm:row-span-2",
  },
  {
    src: "/images/Sofá higienizado2.jpeg",
    alt: "Resultado higienização sofá",
    label: "Sofá Higienizado",
    className: "sm:col-span-3",
  },
  {
    src: "/images/Higienizado3.jpeg",
    alt: "Higienização profissional",
    label: "Resultado Premium",
    className: "sm:col-span-3",
  },
  {
    src: "/images/higienizados4.jpeg",
    alt: "Resultado higienização",
    label: "Resultado Premium",
    className: "sm:col-span-2",
  },
  {
    src: "/images/sofalimpinho.jpeg",
    alt: "Sofá limpo SofCar",
    label: "Sofá Impecável",
    className: "sm:col-span-4",
  },
]

function GalleryItem({ src, alt, label, className }: (typeof GALLERY)[number]) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-reveal
      className={`group relative min-h-[240px] overflow-hidden border border-paper/15 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center bg-sof-green px-4 py-2 text-xs font-bold tracking-wide text-ink uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {label}
      </div>
    </div>
  )
}

export function Results() {
  return (
    <section id="resultados" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[6%]">
        <SectionHeading
          eyebrow="Resultados reais"
          title={<>Antes & <span className="text-sof-green">Depois</span></>}
          description="Trabalhos realizados pela nossa equipe. Nenhum filtro, só resultado de verdade."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          {GALLERY.map((item) => (
            <GalleryItem key={item.src} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
