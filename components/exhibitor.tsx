import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, Users, Award, Sparkles } from "lucide-react"

export default function Exhibitor() {
  const benefits = [
    {
      icon: Store,
      title: "Stand Personnalisé",
      description: "Espace d'exposition adapté à votre activité avec visibilité optimale",
    },
    {
      icon: Users,
      title: "Réseau Qualifié",
      description: "Rencontrez des professionnelles et entrepreneures influentes",
    },
    {
      icon: Award,
      title: "Reconnaissance",
      description: "Valorisez votre expertise auprès d'un public ciblé",
    },
    {
      icon: Sparkles,
      title: "Visibilité Médiatique",
      description: "Bénéficiez de la couverture médiatique de l'événement",
    },
  ]

  return (
    <section id="exposant" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-purple-800 mb-6">Devenir Exposant</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rejoignez la première édition du SIFAD et présentez votre expertise à une communauté engagée de femmes
            afrodescendantes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-800 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="font-playfair text-xl text-purple-800">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">{benefit.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-playfair text-3xl font-bold text-purple-800 mb-6">Critères et Modalités</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Entreprises dirigées par des femmes afrodescendantes</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Secteurs : mode, beauté, art, technologie, services</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Dossier de candidature à soumettre avant le 30 juin 2025</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Stands disponibles de 9m² à 36m²</span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
                <h4 className="font-playfair text-2xl font-bold text-purple-800 mb-2">Tarifs Exposants</h4>
                <p className="text-gray-600 mb-4">À partir de</p>
                <div className="text-4xl font-bold text-yellow-600 mb-2">890€</div>
                <p className="text-sm text-gray-500">Stand 9m² - Forfait 1 jour</p>
              </div>

              <Button size="lg" className="bg-purple-800 hover:bg-purple-900 text-white px-8 py-4 rounded-full">
                Candidater Maintenant
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
