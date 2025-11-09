"use client"

import { Button } from "@/components/ui/button"

interface FilterButtonsProps {
  categories: string[]
  selected: string
  onSelect: (category: string) => void
}

export default function FilterButtons({ categories, selected, onSelect }: FilterButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {categories.map((category) => (
        <Button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-6 py-2 rounded-full font-medium transition ${
            selected === category
              ? "bg-accent text-accent-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
