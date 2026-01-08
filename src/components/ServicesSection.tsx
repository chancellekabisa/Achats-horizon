import { Package, Plane, Home, Calculator } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Package,
      title: "Achat sur commande",
      description: "Nous achetons vos produits dans les pays de votre choix selon vos spécifications exactes",
    },
    {
      icon: Calculator,
      title: "Devis personnalisé",
      description: "Recevez un devis détaillé incluant le prix du produit, les frais de transport et les taxes",
    },
    {
      icon: Plane,
      title: "Transport international",
      description: "Gestion complète du transport aérien ou maritime avec suivi en temps réel",
    },
    {
      icon: Home,
      title: "Livraison locale",
      description: "Livraison à domicile à Kinshasa et Lubumbashi pour votre confort",
    },
  ]

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Nos Services</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Une solution complète pour tous vos besoins d'achats internationaux
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-lg mb-4">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
