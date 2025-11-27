export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-purple-800 mb-8">Le SIFAD</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-left">
              <h3 className="font-playfair text-2xl font-semibold text-purple-700">Notre Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Le Salon International Femme Afrodescendante (SIFAD) célèbre et met en lumière l'excellence, la
                créativité et l'influence des femmes afrodescendantes à travers le monde. Nous créons un espace unique
                de rencontre, d'échange et de valorisation de nos héritages culturels.
              </p>

              <h3 className="font-playfair text-2xl font-semibold text-purple-700">Nos Valeurs</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Héritage :</strong> Préserver et transmettre nos traditions
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Influence :</strong> Inspirer et transformer positivement
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Élévation :</strong> Encourager l'excellence et l'épanouissement
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-800 to-pink-600 rounded-2xl p-8 text-white">
                <blockquote className="font-playfair text-xl italic mb-4">
                  "L'excellence n'est pas un acte, mais une habitude. Ensemble, nous écrivons l'histoire de notre
                  influence et de notre héritage."
                </blockquote>
                <cite className="text-yellow-300 font-medium">— Vision SIFAD 2025</cite>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-400/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
