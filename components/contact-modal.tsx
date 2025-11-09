"use client"

import type React from "react"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ContactModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  if (!open) return null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring")
      return
    }

    setIsLoading(true)

    try {
      // Send to Telegram
      const telegramMessage = `
🍽️ Yangi Buyurtma!
👤 Ismi: ${formData.name}
📱 Telefon: ${formData.phone}
      `.trim()

      const response = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: telegramMessage,
          name: formData.name,
          phone: formData.phone,
        }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFormData({ name: "", phone: "" })
        setTimeout(() => {
          setIsSuccess(false)
          onOpenChange(false)
        }, 2000)
      }
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Xatolik yuz berdi. Iltimos qayta urinib ko'ring")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={() => onOpenChange(false)}
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl max-w-md w-full">
        <div className="relative p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Buyurtma Berish</h2>
          <button onClick={() => onOpenChange(false)} className="p-2 hover:bg-muted rounded-full transition">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-foreground">Buyurtmangiz qabul qilindi!</p>
            <p className="text-sm text-muted-foreground">Tez orada siz bilan bog'lanamiz</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Ism</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Sizning ismingiz"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Telefon Raqami</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+998 XX XXX XX XX"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg py-3 font-semibold transition"
            >
              {isLoading ? "Yuborilmoqda..." : "Buyurtma Ber"}
            </Button>

            <p className="text-xs text-muted-foreground text-center">Sizning ma'lumotlaringiz xavfsiz saqlashga ega</p>
          </form>
        )}
      </div>
    </div>
  )
}
