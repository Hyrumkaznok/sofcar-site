import { WHATSAPP_URL, WHATSAPP_DISPLAY } from "@/lib/constants"

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#services", label: "Serviços" },
  { href: "#processo", label: "Como Funciona" },
  { href: "#resultados", label: "Resultados" },
  { href: "#depoimentos", label: "Depoimentos" },
]

const SERVICE_LINKS = [
  { href: "#services", label: "Higienização de Sofás" },
  { href: "#services", label: "Higienização de Colchões" },
  { href: "#services", label: "Bancos Automotivos" },
]

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-6 py-16 md:grid-cols-12 md:px-[6%]">
        <div className="md:col-span-5">
          <div className="mb-5 inline-flex h-12 items-center border border-paper/20 bg-paper px-3">
            <img src="/images/SoftCar.jpeg" alt="SofCar Higienização" className="h-7 w-auto object-contain" />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/50">
            Higienização profissional de sofás, colchões e veículos em Curitiba e
            região. Saúde e limpeza no seu lar e no seu carro.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sof-green"
          >
            <i className="fa-brands fa-whatsapp" /> {WHATSAPP_DISPLAY}
          </a>
        </div>

        <div className="md:col-span-3">
          <h4 className="mb-5 text-[11px] font-bold tracking-[0.14em] text-paper/40 uppercase">
            Navegação
          </h4>
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-paper/55 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <h4 className="mb-5 text-[11px] font-bold tracking-[0.14em] text-paper/40 uppercase">
            Serviços
          </h4>
          <div className="flex flex-col gap-3">
            {SERVICE_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-paper/55 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10 px-6 py-6 text-center md:px-[6%]">
        <p className="text-xs text-paper/25">
          © 2026 SofCar Higienização Profissional. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
