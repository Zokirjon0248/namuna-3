"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import ContactModal from "@/components/contact-modal"

export default function HeroSection() {
  const [showContact, setShowContact] = useState(false)

  return (
    <>
      <section
        className="relative min-h-screen w-full px-4 py-24 md:py-32 flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-background.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/90" />

        {/* Content */}
        <div className="relative mx-auto max-w-6xl text-center px-2 sm:px-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 leading-tight sm:leading-snug md:leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Universal sotuv sayti
          </h1>
          <p className="text-sm sm:text-base md:text-xl text-white max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            Istalgan sotuv yo'nalishdagi biznes uchun mos tushadigan sotuv sayti 300 ming so'mdan
          </p>
          <Button
            size="lg"
            onClick={() => setShowContact(true)}
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg"
          >
            Buyurtma Berish
          </Button>
        </div>
      </section>

      <ContactModal open={showContact} onOpenChange={setShowContact} />
    </>
  )
}