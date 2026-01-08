"use client"

import { MessageCircle, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "./ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Contactez-nous</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Prêt à commander ? Notre équipe est à votre écoute
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card p-8 rounded-lg border border-border">
            <h3 className="text-2xl font-semibold mb-6 text-card-foreground">Informations de contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">Téléphone</p>
                  <p className="text-muted-foreground">+243 998630122</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">WhatsApp</p>
                  <p className="text-muted-foreground">+243 998630122</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">Email</p>
                  <p className="text-muted-foreground">contact@achatshorizon.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">Villes desservies</p>
                  <p className="text-muted-foreground">Kinshasa & Lubumbashi& Kolwezi </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary text-primary-foreground p-8 rounded-lg flex flex-col justify-center items-center text-center">
            <MessageCircle className="w-16 h-16 mb-6" />
            <h3 className="text-2xl font-semibold mb-4">Commandez maintenant</h3>
            <p className="mb-6 opacity-90">
              Contactez-nous via WhatsApp pour commencer votre commande. C'est rapide et facile !
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8"
              onClick={() => window.open("https://wa.me/243YOUR_NUMBER", "_blank")}
            >
              Ouvrir WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
