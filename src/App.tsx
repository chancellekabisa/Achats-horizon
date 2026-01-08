import { Header } from "./components/Header"
import { HeroSection } from "./components/HeroSection"
import { AboutSection } from "./components/AboutSection"
import { ServicesSection } from "./components/ServicesSection"
import { ProcessSection } from "./components/ProcessSection"
import { ProductsSection } from "./components/ProductsSection"
import { WhyChooseSection } from "./components/WhyChooseSection"
import { ContactSection } from "./components/ContactSection"
import { Footer } from "./components/Footer"
import { WhatsAppButton } from "./components/WhatsAppButton"

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ProductsSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
