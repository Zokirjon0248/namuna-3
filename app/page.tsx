"use client"

import { useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FilterButtons from "@/components/filter-buttons"
import ProductGrid from "@/components/product-grid"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

const categories = ["Hamasi", "Tezkor Ovqat", "Makaron", "Salat", "Shirinlik"]

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Hamasi")

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <FilterButtons categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
          <ProductGrid category={selectedCategory} />
        </div>
      </section>

      <ContactForm />

      <Footer />
    </main>
  )
}
