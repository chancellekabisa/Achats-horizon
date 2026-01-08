import { MessageCircle, Search, ShoppingCart, Ship, CheckCircle } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Contactez-nous",
      description: "Envoyez-nous votre demande via WhatsApp avec le lien ou la description du produit",
    },
    {
      icon: Search,
      title: "Nous trouvons",
      description: "Notre équipe localise votre produit et négocie le meilleur prix",
    },
    {
      icon: ShoppingCart,
      title: "Validation",
      description: "Vous recevez un devis détaillé et validez votre commande",
    },
    {
      icon: Ship,
      title: "Expédition",
      description: "Nous achetons et expédions votre commande avec suivi en temps réel",
    },
    {
      icon: CheckCircle,
      title: "Réception",
      description: "Livraison à votre porte à Kinshasa ou Lubumbashi",
    },
  ]

  return (
    <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Comment ça marche</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Un processus simple et transparent en 5 étapes
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                    <step.icon className="w-10 h-10" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
