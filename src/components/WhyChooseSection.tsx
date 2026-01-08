import { BadgeCheck, Headphones, TrendingUp, Users } from "lucide-react"

export function WhyChooseSection() {
  const reasons = [
    {
      icon: BadgeCheck,
      title: "Fiabilité",
      description: "Plus de 500 commandes réussies avec un taux de satisfaction de 98%",
    },
    {
      icon: Headphones,
      title: "Support 24/7",
      description: "Notre équipe est disponible sur WhatsApp pour répondre à toutes vos questions",
    },
    {
      icon: TrendingUp,
      title: "Prix compétitifs",
      description: "Nous négocions les meilleurs prix grâce à notre réseau de partenaires internationaux",
    },
    {
      icon: Users,
      title: "Service personnalisé",
      description: "Chaque client bénéficie d'un accompagnement sur mesure",
    },
  ]

  return (
    <section className="py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Pourquoi nous choisir</h2>
          <p className="text-lg text-secondary-foreground/80 leading-relaxed">
            Votre satisfaction est notre priorité absolue
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-secondary-foreground/80">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
