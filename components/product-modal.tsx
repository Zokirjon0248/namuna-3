"use client"

import Image from "next/image"
import { X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ProductModalProps {
  product: {
    id: number
    name: string
    price: string
    description: string
    image: string
  }
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ProductModal({ product, open, onOpenChange }: ProductModalProps) {
  const [isAdded, setIsAdded] = useState(false)
  const [selectedImage, setSelectedImage] = useState(product.image)

  if (!open) return null

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const relatedImages = [product.image, "/vibrant-pasta-dish.png", "/gourmet-dish.png"]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="relative p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">{product.name}</h2>
          <button onClick={() => onOpenChange(false)} className="p-2 hover:bg-muted rounded-full transition">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="relative h-64 rounded-xl overflow-hidden bg-muted">
            <Image src={selectedImage || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>

          <div>
            <p className="text-foreground/80 text-base mb-4">{product.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Qo'shimcha rasmlar</h3>
            <div className="grid grid-cols-3 gap-3">
              {relatedImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative h-24 rounded-lg overflow-hidden bg-muted transition cursor-pointer border-2 ${
                    selectedImage === img ? "border-accent" : "border-transparent hover:opacity-80"
                  }`}
                >
                  <Image
                    src={img || "/placeholder.svg"}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Narx</p>
              <p className="text-3xl font-bold text-accent">{product.price} so'm</p>
            </div>
         
          </div>
        </div>
      </div>
    </div>
  )
}
