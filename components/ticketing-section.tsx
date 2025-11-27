import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, GraduationCap } from "lucide-react"

export default function TicketingSection() {
  const tickets = [
    {
      icon: <Clock className="w-8 h-8 text-sifad-purple" />,
      title: "Pass Journée",
      price: "45€",
      originalPrice: "60€",
      badge: "Promo Early Bird",
      features: [
        "Accès à toutes les expositions",
        "Conférences principales",
        "Ateliers découverte",
        "Cocktail de networking",
      ],
      popular: false,
    },
    {
      icon: <Star className="w-8 h-8 text-sifad-gold" />,
      title: "Pass VIP",
      price: "120€",
      originalPrice: "150€",
      badge: "Le plus populaire",
      features: [
        "Tout du Pass Journée",
        "Accès VIP aux conférences",
        "Rencontres privées avec les intervenantes",
        "Déjeuner gastronomique",
        "Goodie bag exclusif",
        "Accès prioritaire",
      ],
      popular: true,
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-sifad-pink" />,
      title: "Pass Étudiant",
      price: "25€",
      originalPrice: "35€",
      badge: "Tarif réduit",
      features: ["Accès aux expositions", "Conférences étudiantes", "Ateliers carrière", "Mentorat express"],
      popular: false,
    },
  ]

  return (
    <section id="billetterie" className="py-20 bg-gradient-to-br from-sifad-cream to-sifad-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-sifad-purple mb-6">Billetterie</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Choisissez votre pass pour vivre une expérience inoubliable au cœur de la culture afrodescendante.
          </p>
          <Badge variant="secondary" className="bg-sifad-gold text-sifad-purple font-semibold px-4 py-2 text-lg">
            Offre Early Bird - Jusqu'au 30 avril 2025
          </Badge>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tickets.map((ticket, index) => (
            <Card
              key={index}
              className={`relative border-none shadow-lg hover:shadow-xl transition-all duration-300 ${
                ticket.popular ? "ring-2 ring-sifad-gold scale-105" : ""
              }`}
            >
              {ticket.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-sifad-gold text-sifad-purple font-semibold px-4 py-1">{ticket.badge}</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4">{ticket.icon}</div>
                <CardTitle className="text-2xl text-sifad-purple">{ticket.title}</CardTitle>
                {!ticket.popular && (
                  <Badge variant="outline" className="mx-auto mt-2">
                    {ticket.badge}
                  </Badge>
                )}
              </CardHeader>

              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-sifad-purple">{ticket.price}</span>
                  <span className="text-lg text-gray-500 line-through ml-2">{ticket.originalPrice}</span>
                </div>

                <ul className="space-y-3 mb-8 text-left">
                  {ticket.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-sifad-gold rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-semibold py-3 rounded-full ${
                    ticket.popular
                      ? "bg-sifad-gold hover:bg-sifad-gold/80 text-sifad-purple"
                      : "bg-sifad-purple hover:bg-sifad-purple/80 text-white"
                  }`}
                >
                  Acheter maintenant
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-sifad-purple mb-4">Réservations de groupe</h3>
          <p className="text-gray-700 mb-6">
            Tarifs préférentiels pour les groupes de 10 personnes et plus. Contactez-nous pour un devis personnalisé.
          </p>
          <Button
            variant="outline"
            className="border-sifad-purple text-sifad-purple hover:bg-sifad-purple hover:text-white"
          >
            Demander un devis groupe
          </Button>
        </div>
      </div>
    </section>
  )
}
