"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import ContactModal from "@/components/contact-modal"

export default function Header() {
   const [showContact, setShowContact] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-accent shrink-0">
          MSS
        </Link>

        <div className="flex items-center gap-3">
          <Button  onClick={() => setShowContact(true)} className="bg-accent text-accent-foreground hover:bg-accent/90 inline-flex" size="sm">
            Buyurtma Berish
          </Button>
        
        </div>
      </div>

   
        <ContactModal open={showContact} onOpenChange={setShowContact} />
    </header>
  )
}
