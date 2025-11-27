"use client"

import { Button } from "@/components/ui/button"
import { Calendar, MapPin } from "lucide-react"

export default function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: `linear-gradient(rgba(107, 70, 193, 0.7), rgba(255, 215, 0, 0.3)), url('/placeholder.svg?height=1080&width=1920')`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 animate-fade-in">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6">SIFAD</h1>

        <p className="text-xl md:text-2xl lg:text-3xl font-light mb-8 max-w-4xl mx-auto">
          Héritage, Influence et Élévation
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 text-lg">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-sifad-gold" />
            <span>23 Août 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-sifad-gold" />
            <span>Paris, France</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-sifad-gold hover:bg-sifad-gold/80 text-sifad-purple font-semibold px-8 py-4 text-lg rounded-full"
          >
            Dossier de Partenariat
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-sifad-purple font-semibold px-8 py-4 text-lg rounded-full"
          >
            Découvrir l'événement
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
