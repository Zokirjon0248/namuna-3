"use client"

import ProductCard from "@/components/product-card"

const products = [
  {
    id: 1,
    name: "Shtakuli Piletalar",
    category: "Tezkor Ovqat",
    price: "45,000",
    description: "Qoqil piletalar, shirinlik sousi bilan",
    image: "/fried-chicken-wings-with-sauce.jpg",
  },
  {
    id: 2,
    name: "Klassik Italyan Pasta",
    category: "Makaron",
    price: "38,000",
    description: "Smetana sousi bilan qolgan retsept",
    image: "/creamy-italian-pasta-carbonara.jpg",
  },
  {
    id: 3,
    name: "Qopqoq Salat",
    category: "Salat",
    price: "25,000",
    description: "Taza sabzavot va yogurt sousi",
    image: "/salade.png",
  },
  {
    id: 4,
    name: "Shokolad Keki",
    category: "Shirinlik",
    price: "35,000",
    description: "Yumshoq shokolad va vanilya kremasi",
    image: "/chocolate-cake-with-frosting.png",
  },
  {
    id: 5,
    name: "Spicy Burger",
    category: "Tezkor Ovqat",
    price: "42,000",
    description: "Mol go'shti va qora biber sousi",
    image: "/spicy-burger-with-melted-cheese.jpg",
  },
  {
    id: 6,
    name: "Makaron Bolognese",
    category: "Makaron",
    price: "40,000",
    description: "Mol go'shti va pomidor sousi",
    image: "/pasta-bolognese-with-meat-sauce.jpg",
  },
  {
    id: 7,
    name: "Cezar Salat",
    category: "Salat",
    price: "30,000",
    description: "Moz go'shti va parmezan pashti",
    image: "/caesar-salad-croutons.png",
  },
  {
    id: 8,
    name: "Qulupnay Pirog",
    category: "Shirinlik",
    price: "28,000",
    description: "Taza qulupnay va qarchay kremi",
    image: "/strawberry-cheesecake-dessert.jpg",
  },
  {
    id: 9,
    name: "Taco Set",
    category: "Tezkor Ovqat",
    price: "48,000",
    description: "Uch taco, qo'rg'on etzalarining aralashi",
    image: "/mexican-tacos-with-toppings.jpg",
  },
]

interface ProductGridProps {
  category: string
}

export default function ProductGrid({ category }: ProductGridProps) {
  const filtered = category === "Hamasi" ? products : products.filter((p) => p.category === category)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  )
}
