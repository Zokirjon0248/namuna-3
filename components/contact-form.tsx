"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/send-telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Xato yuz berdi")
      }

      setSuccess(true)
      setFormData({ name: "", phone: "" })
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xato yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-muted py-12 md:py-16">
      <div className="mx-auto max-w-2xl px-4">
        <div className="bg-card rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-foreground mb-2 text-center">Buyurtma Berish</h2>
          <p className="text-foreground/60 text-center mb-8">
            Ism va telefon raqamingizni kiriting, biz tez orada siz bilan bog'lanamiz
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Ism
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Sizning ismingiz"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Telefon Raqami
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+998 (90) 123 45 67"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}
            {success && <div className="text-green-500 text-sm">Buyurtma muvaffaqiyatli yuborildi!</div>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-3 text-base font-semibold transition disabled:opacity-50"
            >
              {loading ? "Yuborilmoqda..." : "Buyurtmani Yuborish"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
