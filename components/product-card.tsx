"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, ChevronRight } from "lucide-react"

interface ProductCardProps {
  product: {
    id: number
    title: string
    body: string
    userId: number
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <Card className="hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col h-full overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border-b border-border">
        <div className="text-center px-4">
          <div className="text-4xl font-bold text-primary/30">#{product.id}</div>
        </div>
      </div>

      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base line-clamp-2 leading-snug">{product.title}</CardTitle>
            <CardDescription className="mt-2 text-xs">
              Product ID: {product.id} • Author: {product.userId}
            </CardDescription>
          </div>
          <button
            onClick={handleToggleFavorite}
            className="flex-shrink-0 p-2 hover:bg-muted rounded-lg transition-all duration-200 hover:scale-110"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart
              className="w-5 h-5 transition-all"
              fill={isFavorite ? "currentColor" : "none"}
              color={isFavorite ? "#ef4444" : "currentColor"}
              strokeWidth={2}
            />
          </button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1 leading-relaxed">{product.body}</p>

        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleAddToCart}
            className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{isAdded ? "Added!" : "Add to Cart"}</span>
          </Button>
          <Button
            variant="outline"
            className="gap-1 bg-card hover:bg-muted border-border"
            onClick={() => console.log("View details for product", product.id)}
            aria-label="View product details"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
