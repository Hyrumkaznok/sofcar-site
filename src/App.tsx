import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { WhyUs } from "@/components/WhyUs"
import { Products } from "@/components/Products"
import { Services } from "@/components/Services"
import { Process } from "@/components/Process"
import { Results } from "@/components/Results"
import { Testimonials } from "@/components/Testimonials"
import { Team } from "@/components/Team"
import { Cta } from "@/components/Cta"
import { Footer } from "@/components/Footer"
import { WhatsAppFloat } from "@/components/WhatsAppFloat"

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Products />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <Team />
        <Cta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default App
