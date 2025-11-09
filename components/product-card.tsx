"use client"

import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import ProductModal from "@/components/product-modal"

interface ProductCardProps {
  id: number
  name: string
  price: string
  description: string
  image: string
}

export default function ProductCard({ id, name, price, description, image }: ProductCardProps) {
  const [showModal, setShowModal] = useState(false)



  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105 group cursor-pointer"
      >
        <div className="relative h-64 overflow-hidden bg-muted">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        <div className="p-5">
          <h3 className="text-lg font-semibold text-foreground mb-2">{name}</h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-accent">{price} so'm</span>
          
          </div>
        </div>
      </div>

      <ProductModal product={{ id, name, price, description, image }} open={showModal} onOpenChange={setShowModal} />
    </>
  )
}
