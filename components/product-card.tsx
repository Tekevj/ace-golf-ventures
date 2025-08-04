"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ShoppingCart, Heart, Eye, Star } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { useWishlist } from "@/components/wishlist-provider"
import { useToast } from "@/hooks/use-toast"

export interface Product {
  id: string
  name: string
  price: number
  slug: string
  category: string
  condition: string
  description: string
  stock: number
  images: string[]
  image?: string // For backward compatibility
  features: string[]
  isFeatured: boolean
  rating: number
  reviewCount: number
  createdAt?: string
  updatedAt?: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()
  const [isHovered, setIsHovered] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const isWishlisted = isInWishlist(product.id)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    try {
      setIsAddingToCart(true)
      await addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || product.image || '/placeholder-product.jpg',
      })
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error adding this item to your cart.",
        variant: "destructive",
      })
    } finally {
      setIsAddingToCart(false)
    }
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast({
        title: "Removed from Wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || product.image || '/placeholder-product.jpg',
        category: product.category,
        condition: product.condition,
      })
      toast({
        title: "Added to Wishlist",
        description: `${product.name} has been added to your wishlist.`,
      })
    }
  }

  // Fallback image if none provided
  const mainImage = product.images?.[0] || product.image || "/placeholder-product.jpg"
  const hasBadges = product.category || product.condition
  const hasRating = typeof product.rating === 'number' && product.rating > 0

  return (
    <Link href={`/product/${product.id}`} className="block h-full group">
      <Card
        className="h-full flex flex-col bg-gray-800 border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative pt-[100%] bg-gray-700 overflow-hidden">
          <Image
            src={mainImage}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-500 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
          
          {/* Badges */}
          {hasBadges && (
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.category && (
                <Badge className="bg-primary/90 hover:bg-primary text-white text-xs font-medium px-2 py-1 border-0">
                  {product.category}
                </Badge>
              )}
              {product.condition && (
                <Badge className="bg-gray-900/80 hover:bg-gray-900 text-white text-xs px-2 py-1 border-0">
                  {product.condition}
                </Badge>
              )}
            </div>
          )}

          {/* Stock Status */}
          {product.stock <= 0 && (
            <div className="absolute top-3 right-3">
              <Badge variant="destructive" className="px-2 py-1 text-xs">
                Out of Stock
              </Badge>
            </div>
          )}

          {/* Quick Actions */}
          <div
            className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-9 h-9 bg-gray-800/80 backdrop-blur-sm hover:bg-gray-700/90 text-white hover:text-primary"
              onClick={handleToggleFavorite}
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? "fill-primary text-primary" : ""}`}
                strokeWidth={isWishlisted ? 2 : 1.5}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-9 h-9 bg-gray-800/80 backdrop-blur-sm hover:bg-gray-700/90 text-white hover:text-primary"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          <div className="flex-1">
            <h3 className="font-medium text-white text-lg mb-1 line-clamp-2 h-14">{product.name}</h3>
            <p className="text-gray-400 text-sm line-clamp-2 mb-3 h-10">
              {product.description}
            </p>
          </div>
          
          {/* Rating */}
          {hasRating && (
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating!)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              {product.reviewCount && (
                <span className="text-xs text-gray-400 ml-1">
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}
          
          <div className="mt-auto">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-white">${product.price.toLocaleString()}</span>
              <span className="text-xs text-gray-400">
                {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            variant="outline"
            className="w-full bg-gray-800 border-gray-700 text-white hover:bg-gray-700 hover:border-primary/50 hover:text-primary transition-colors"
            onClick={handleAddToCart}
            disabled={product.stock <= 0 || isAddingToCart}
          >
            <ShoppingCart className={`mr-2 h-4 w-4 ${isAddingToCart ? 'animate-spin' : ''}`} />
            {isAddingToCart 
              ? 'Adding...' 
              : product.stock <= 0 
                ? 'Out of Stock' 
                : 'Add to Cart'}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
