import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetClose } from "@/components/ui/sheet"
import { WHATSAPP_URL } from "@/lib/constants"

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#services", label: "Serviços" },
  { href: "#processo", label: "Como Funciona" },
  { href: "#resultados", label: "Resultados" },
  { href: "#depoimentos", label: "Depoimentos" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-paper/10 bg-ink px-6 transition-[padding] duration-300 md:px-[6%] ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <a href="#inicio" className="flex items-center">
        <div className="flex h-11 items-center border border-paper/20 bg-paper px-3">
          <img src="/images/SoftCar.jpeg" alt="SofCar Higienização" className="h-7 w-auto object-contain" />
        </div>
      </a>

      <nav className="hidden items-center gap-1 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="px-3 py-2 text-sm font-medium text-paper/70 transition-colors hover:bg-sof-green hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <Button
        nativeButton={false}
        render={<a href={WHATSAPP_URL} target="_blank" rel="noreferrer" />}
        className="hidden h-10 rounded-none border-2 border-ink bg-sof-blue px-5 font-semibold text-paper shadow-[4px_4px_0_0_var(--sof-green)] hover:bg-sof-blue md:inline-flex"
      >
        Agendar
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full max-w-sm rounded-none border-l-2 border-paper/20 bg-ink text-paper sm:max-w-sm">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav className="mt-16 flex flex-col gap-2 px-6">
            {NAV_LINKS.map((link) => (
              <SheetClose
                key={link.href}
                render={
                  <a
                    href={link.href}
                    className="border-b border-paper/10 py-4 font-display text-2xl font-semibold"
                  />
                }
              >
                {link.label}
              </SheetClose>
            ))}
            <SheetClose
              render={
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex h-12 items-center justify-center border-2 border-paper bg-sof-blue px-5 font-semibold text-paper"
                />
              }
            >
              Agendar no WhatsApp
            </SheetClose>
          </nav>
        </SheetContent>
      </Sheet>

      <button
        aria-label="Abrir menu"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center text-paper md:hidden"
      >
        <Menu />
      </button>
    </header>
  )
}
