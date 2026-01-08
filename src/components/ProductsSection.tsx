import { Smartphone, Laptop, ShoppingBag, Shirt, Watch, Box } from "lucide-react"

export function ProductsSection() {
  const categories = [
    { icon: Smartphone, name: "Électronique" },
    { icon: Laptop, name: "Informatique" },
    { icon: ShoppingBag, name: "Mode & Accessoires" },
    { icon: Shirt, name: "Vêtements" },
    { icon: Watch, name: "Montres & Bijoux" },
    { icon: Box, name: "Tout autre produit" },
  ]

  return (
    <section id="products" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Catégories de produits</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Nous achetons tout ce dont vous avez besoin, où que ce soit dans le monde
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <category.icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-semibold text-card-foreground">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Vous ne trouvez pas votre catégorie ? Contactez-nous, nous pouvons tout commander !
          </p>
        </div>
      </div>
    </section>
  )
}
