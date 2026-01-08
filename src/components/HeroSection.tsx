"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "./ui/button"

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-secondary-foreground">
          <div className="inline-block mb-6 animate-fade-in-up">
            <span className="text-sm font-semibold uppercase tracking-wider px-4 py-2 bg-primary/10 text-primary rounded-full">
              Service d'achats international
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance animate-fade-in-up animation-delay-100">
            Achats Horizon
          </h2>

          <p className="text-2xl md:text-3xl text-secondary-foreground/90 mb-8 font-light animate-fade-in-up animation-delay-200">
            L'horizon à votre porte
          </p>

          <p className="text-lg md:text-xl text-secondary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-300">
            Nous achetons vos produits à l’international et travaillons avec des agences partenaires fiables pour l’expédition, afin de garantir une livraison sécurisée à Kinshasa et Lubumbashi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => window.open("https://wa.me/243YOUR_NUMBER", "_blank")}
            >
              Contacter via WhatsApp
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-secondary-foreground/20 hover:bg-secondary-foreground/5 bg-transparent text-secondary-foreground"
              onClick={scrollToContact}
            >
              En savoir plus
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-secondary-foreground/30 rounded-full" />
        </div>
      </div>
    </section>
  )
}
