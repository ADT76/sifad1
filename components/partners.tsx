import { Button } from "@/components/ui/button"
import { Download, Heart, Handshake, Globe } from "lucide-react"

export default function Partners() {
  const partnerTypes = [
    {
      icon: Heart,
      title: "Partenaires Officiels",
      description: "Marques et entreprises qui soutiennent notre mission",
    },
    {
      icon: Handshake,
      title: "Sponsors Premium",
      description: "Partenaires stratégiques pour un impact maximal",
    },
    {
      icon: Globe,
      title: "Partenaires Médias",
      description: "Médias qui amplifient notre message",
    },
  ]

  return (
    <section id="partenaire" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-purple-800 mb-6">Nos Partenaires</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rejoignez un écosystème de marques engagées dans la valorisation et l'élévation des femmes afrodescendantes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {partnerTypes.map((type, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-800 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <type.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-purple-800 mb-3">{type.title}</h3>
              <p className="text-gray-600">{type.description}</p>
            </div>
          ))}
        </div>

        {/* Partner logos placeholder */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 mb-12">
          <h3 className="font-playfair text-2xl font-semibold text-purple-800 text-center mb-8">
            Ils nous font confiance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-lg p-6 h-20 flex items-center justify-center">
                <div className="w-full h-8 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="bg-gradient-to-r from-purple-800 to-pink-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="font-playfair text-3xl font-bold mb-6">Devenez Partenaire du SIFAD</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Associez votre marque à un événement unique qui célèbre l'excellence et influence positivement la communauté
            afrodescendante.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-full"
            >
              <Download className="w-5 h-5 mr-2" />
              Télécharger le Dossier
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-800 px-8 py-4 rounded-full"
            >
              Nous Contacter
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
