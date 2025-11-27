import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Star, Users, Crown } from "lucide-react"

export default function Ticketing() {
  const tickets = [
    {
      name: "Pass Étudiant",
      price: "25€",
      icon: Users,
      description: "Accès à l'événement pour les étudiantes",
      features: ["Accès à tous les stands", "Conférences incluses", "Kit de bienvenue", "Networking lunch"],
      popular: false,
    },
    {
      name: "Pass Journée",
      price: "65€",
      icon: Star,
      description: "Accès complet à l'événement",
      features: [
        "Accès à tous les stands",
        "Toutes les conférences",
        "Kit de bienvenue premium",
        "Networking lunch",
        "Ateliers pratiques",
      ],
      popular: true,
    },
    {
      name: "Pass VIP",
      price: "150€",
      icon: Crown,
      description: "Expérience premium exclusive",
      features: [
        "Accès prioritaire",
        "Rencontres privées",
        "Cocktail VIP",
        "Kit premium exclusif",
        "Places réservées",
        "Service concierge",
      ],
      popular: false,
    },
  ]

  return (
    <section id="billetterie" className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-purple-800 mb-6">Billetterie</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choisissez votre pass pour vivre une expérience inoubliable au cœur de la célébration de l'excellence
            féminine afrodescendante.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tickets.map((ticket, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden ${
                ticket.popular ? "border-2 border-yellow-400 shadow-2xl scale-105" : "border shadow-lg hover:shadow-xl"
              } transition-all duration-300`}
            >
              {ticket.popular && (
                <div className="absolute top-0 right-0 bg-yellow-400 text-black px-4 py-1 text-sm font-bold">
                  POPULAIRE
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    ticket.popular
                      ? "bg-gradient-to-br from-yellow-400 to-yellow-600"
                      : "bg-gradient-to-br from-purple-800 to-pink-600"
                  }`}
                >
                  <ticket.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="font-playfair text-2xl text-purple-800">{ticket.name}</CardTitle>
                <CardDescription className="text-gray-600">{ticket.description}</CardDescription>
              </CardHeader>

              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-purple-800">{ticket.price}</span>
                  <span className="text-gray-500 ml-1">/ personne</span>
                </div>

                <ul className="space-y-3 mb-8 text-left">
                  {ticket.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-3 rounded-full font-semibold ${
                    ticket.popular
                      ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                      : "bg-purple-800 hover:bg-purple-900 text-white"
                  }`}
                >
                  Réserver Maintenant
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Tarifs préférentiels disponibles jusqu'au 30 juin 2025</p>
          <Button
            variant="outline"
            size="lg"
            className="border-purple-800 text-purple-800 hover:bg-purple-800 hover:text-white"
          >
            Voir toutes les options
          </Button>
        </div>
      </div>
    </section>
  )
}
