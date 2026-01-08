export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Achats Horizon</h3>
            <p className="text-secondary-foreground/80">
              Votre partenaire de confiance pour tous vos achats internationaux avec livraison à Kinshasa et Lubumbashi.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  À propos
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="#contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Nos destinations</h4>
            <ul className="space-y-2 text-secondary-foreground/80">
              <li>Chine</li>
              <li>Turquie</li>
              <li>Europe</li>
              <li>Afrique du Sud</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Achats Horizon. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
