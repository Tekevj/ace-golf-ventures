"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, ChevronLeft, ChevronRight } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category?: string
  condition?: string
  description: string
  stock: number
  images: string[]
}

interface Props {
  product: Product
}

export default function ProductClient({ product }: Props) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const handleAddToCart = () => {
    alert(`${quantity} x ${product.name} added to cart.`)
  }

  return (
    <div className="pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src={product.images[currentImageIndex] || product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </Button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      index === currentImageIndex ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} ${index + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              {(product.condition || product.category) && (
                <div className="flex gap-2 mb-4">
                  {product.condition && (
                    <Badge variant={product.condition === "New" ? "default" : "secondary"}>
                      {product.condition}
                    </Badge>
                  )}
                  {product.category && (
                    <Badge variant="outline">{product.category}</Badge>
                  )}
                </div>
              )}
              <h1 className="futuristic-font text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-muted-foreground text-lg mb-6">{product.description}</p>
            </div>

            <Card className="section-border">
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="futuristic-font text-3xl font-bold text-primary">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">{product.stock} in stock</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <label className="font-medium">Quantity:</label>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                      -
                    </Button>
                    <span className="w-12 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button onClick={handleAddToCart} className="flex-1" size="lg">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="lg">
                    <Heart className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Product Features */}
            <Card className="section-border">
              <CardContent className="p-6">
                <h3 className="futuristic-font font-semibold mb-4">Product Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Premium quality construction</li>
                  <li>• Advanced safety features</li>
                  <li>• Comfortable seating for 2-4 passengers</li>
                  <li>• Long-lasting battery life</li>
                  <li>• Weather-resistant design</li>
                  <li>• Easy maintenance</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
