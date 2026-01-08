import { Globe, Shield, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">À propos de nous</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Achats Horizon est votre partenaire de confiance pour tous vos achats internationaux. Nous facilitons
            l'accès aux produits du monde entier avec un service personnalisé et fiable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Réseau International</h3>
            <p className="text-muted-foreground">
              Accès direct aux marchés de Chine, Turquie, Europe et Afrique du Sud
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Sécurité Garantie</h3>
            <p className="text-muted-foreground">Vos commandes sont assurées et suivies de bout en bout</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Rapidité</h3>
            <p className="text-muted-foreground">Livraison efficace à Kinshasa et Lubumbashi</p>
          </div>
        </div>
      </div>
    </section>
  )
}
