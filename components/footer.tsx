import { Instagram, Facebook, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-purple-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-purple-900 font-playfair font-bold text-lg">S</span>
              </div>
              <span className="font-playfair font-bold text-2xl">SIFAD</span>
            </div>
            <p className="text-purple-200 mb-6 max-w-md">
              Le Salon International Femme Afrodescendante célèbre l'héritage, l'influence et l'élévation des femmes
              afrodescendantes à travers le monde.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-purple-200">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Le SIFAD
                </a>
              </li>
              <li>
                <a href="#exposant" className="hover:text-white transition-colors">
                  Devenir Exposant
                </a>
              </li>
              <li>
                <a href="#billetterie" className="hover:text-white transition-colors">
                  Billetterie
                </a>
              </li>
              <li>
                <a href="#partenaire" className="hover:text-white transition-colors">
                  Partenaires
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-purple-200">
              <p>contact@sifad.fr</p>
              <p>+33 1 23 45 67 89</p>
              <p>Paris, France</p>
              <p className="text-yellow-300 font-semibold">23 Août 2025</p>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-purple-200 text-sm">© 2025 SIFAD. Tous droits réservés.</p>
            <div className="flex gap-6 text-sm text-purple-200">
              <a href="#" className="hover:text-white transition-colors">
                Mentions Légales
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Politique de Confidentialité
              </a>
              <a href="#" className="hover:text-white transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
