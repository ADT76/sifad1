import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Users, Briefcase, Award } from "lucide-react"

export default function ExhibitorSection() {
  const benefits = [
    "Visibilité internationale auprès d'un public ciblé",
    "Networking avec des professionnelles influentes",
    "Opportunités de partenariats stratégiques",
    "Accès aux conférences et ateliers exclusifs",
  ]

  const standTypes = [
    {
      icon: <Users className="w-8 h-8 text-sifad-gold" />,
      title: "Stand Standard",
      description: "Espace d'exposition de 9m² avec équipements de base",
      price: "À partir de 1 500€",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-sifad-purple" />,
      title: "Stand Premium",
      description: "Espace de 18m² avec mobilier personnalisé et éclairage",
      price: "À partir de 2 800€",
    },
    {
      icon: <Award className="w-8 h-8 text-sifad-pink" />,
      title: "Stand VIP",
      description: "Espace de 27m² avec design sur-mesure et services premium",
      price: "À partir de 4 500€",
    },
  ]

  return (
    <section id="exposant" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-sifad-purple mb-6">Devenir Exposant</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Rejoignez-nous pour présenter vos produits, services et innovations à une communauté engagée de femmes
            afrodescendantes entrepreneures.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-sifad-purple mb-6">Pourquoi exposer au SIFAD ?</h3>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-sifad-gold mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-sifad-beige rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-sifad-purple mb-6">Critères d'éligibilité</h3>
            <div className="space-y-4 text-gray-700">
              <p>• Entreprises dirigées par des femmes afrodescendantes</p>
              <p>• Marques et produits valorisant la culture afrodescendante</p>
              <p>• Organisations à impact social positif</p>
              <p>• Artistes et créatrices indépendantes</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {standTypes.map((stand, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4">{stand.icon}</div>
                <CardTitle className="text-xl text-sifad-purple">{stand.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">{stand.description}</p>
                <p className="text-2xl font-bold text-sifad-gold mb-6">{stand.price}</p>
                <Button className="w-full bg-sifad-purple hover:bg-sifad-purple/80 text-white">Réserver</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-sifad-gold hover:bg-sifad-gold/80 text-sifad-purple font-semibold px-8 py-4 text-lg rounded-full"
          >
            Télécharger le dossier exposant
          </Button>
        </div>
      </div>
    </section>
  )
}
