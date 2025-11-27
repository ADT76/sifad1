import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Exhibitor from "@/components/exhibitor"
import Ticketing from "@/components/ticketing"
import Partners from "@/components/partners"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Exhibitor />
      <Ticketing />
      <Partners />
      <Contact />
      <Footer />
    </main>
  )
}
