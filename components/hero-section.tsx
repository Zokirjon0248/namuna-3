"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import ContactModal from "@/components/contact-modal"

export default function HeroSection() {
  const [showContact, setShowContact] = useState(false)

  return (
    <>
    <section className="relative pt-10 flex items-center justify-center overflow-hidden">
 
  {/* Content */}
  <div className="relative z-10 mx-auto max-w-6xl text-center px-4 sm:px-6">
    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-black mb-4 leading-tight sm:leading-snug md:leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
      Universal sotuv sayti
    </h1>
    <p className="text-sm sm:text-base md:text-xl text-black max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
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