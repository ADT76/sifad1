import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Handshake, Users, Zap } from "lucide-react"

export default function PartnerSection() {
  const partnershipLevels = [
    {
      icon: <Zap className="w-8 h-8 text-sifad-gold" />,
      title: "Partenaire Platine",
      benefits: ["Logo sur tous les supports", "Stand premium inclus", "Intervention en plénière"],
    },
    {
      icon: <Users className="w-8 h-8 text-sifad-purple" />,
      title: "Partenaire Or",
      benefits: ["Visibilité sur le site web", "Stand standard inclus", "Atelier dédié"],
    },
    {
      icon: <Handshake className="w-8 h-8 text-sifad-pink" />,
      title: "Partenaire Argent",
      benefits: ["Logo dans le programme", "Présence sur les réseaux", "Networking privilégié"],
    },
  ]

  const currentPartners = [
    { name: "Partenaire 1", logo: "/placeholder.svg?height=80&width=200" },
    { name: "Partenaire 2", logo: "/placeholder.svg?height=80&width=200" },
    { name: "Partenaire 3", logo: "/placeholder.svg?height=80&width=200" },
    { name: "Partenaire 4", logo: "/placeholder.svg?height=80&width=200" },
  ]

  return (
    <section id="partenaire" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-sifad-purple mb-6">Nos Partenaires</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Rejoignez un écosystème d'entreprises engagées dans la promotion et la valorisation des femmes
            afrodescendantes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {partnershipLevels.map((level, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mx-auto mb-4">{level.icon}</div>
                <h3 className="text-xl font-semibold text-sifad-purple mb-6">{level.title}</h3>
                <ul className="space-y-3 text-gray-700">
                  {level.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-sifad-gold rounded-full"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-sifad-beige rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-sifad-purple mb-4">Pourquoi devenir partenaire ?</h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Associez votre marque à un événement d'envergure internationale et démontrez votre engagement envers la
              diversité et l'inclusion.
            </p>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-sifad-purple hover:bg-sifad-purple/80 text-white font-semibold px-8 py-4 text-lg rounded-full"
            >
              <Download className="w-5 h-5 mr-2" />
              Télécharger le dossier de partenariat
            </Button>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-sifad-purple text-center mb-8">Ils nous font confiance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {currentPartners.map((partner, index) => (
              <div key={index} className="text-center">
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  className="mx-auto h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
