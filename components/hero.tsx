"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-600">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-pink-400/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-lg"></div>
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="font-playfair text-6xl md:text-8xl font-bold text-white mb-6">SIFAD</h1>

        <p className="text-2xl md:text-3xl text-yellow-300 font-light mb-8 font-playfair">
          Héritage, Influence et Élévation
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 text-white">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-yellow-400" />
            <span className="text-lg font-medium">23 Août 2025</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-yellow-400" />
            <span className="text-lg font-medium">Paris, France</span>
          </div>
        </div>

        <div className="space-y-4 md:space-y-0 md:space-x-6 md:flex md:justify-center">
          <Button
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-full text-lg"
          >
            Dossier de Partenariat
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-purple-800 px-8 py-4 rounded-full text-lg"
          >
            Découvrir l'événement
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
