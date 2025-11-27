import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Star } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="le-sifad" className="py-20 bg-sifad-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-sifad-purple mb-6">Le SIFAD</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Le Salon International Femme Afrodescendante est un événement unique qui célèbre l'héritage, l'influence et
            l'élévation des femmes afrodescendantes à travers le monde.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <Heart className="w-12 h-12 text-sifad-pink mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-sifad-purple mb-4">Héritage</h3>
              <p className="text-gray-600">
                Célébrer et préserver la richesse culturelle et historique des femmes afrodescendantes
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <Users className="w-12 h-12 text-sifad-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-sifad-purple mb-4">Influence</h3>
              <p className="text-gray-600">
                Mettre en lumière l'impact positif et l'influence des femmes afrodescendantes dans tous les domaines
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <Star className="w-12 h-12 text-sifad-purple mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-sifad-purple mb-4">Élévation</h3>
              <p className="text-gray-600">
                Inspirer et accompagner la nouvelle génération vers l'excellence et la réussite
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-sifad-purple text-white rounded-2xl p-8 md:p-12 text-center">
          <blockquote className="text-2xl md:text-3xl font-serif italic mb-6">
            "L'excellence n'est pas un acte, mais une habitude. Ensemble, nous écrivons l'histoire."
          </blockquote>
          <cite className="text-sifad-gold font-semibold">— Vision SIFAD 2025</cite>
        </div>
      </div>
    </section>
  )
}
