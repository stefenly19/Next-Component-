"use client"

import { Button } from "@/components/ui/button"

import { useState, useMemo } from "react"
import useSWR from "swr"
import { ProductCard } from "./product-card"
import { ProductFilters } from "./product-filters"
import { Spinner } from "@/components/ui/spinner"

interface Product {
  id: number
  title: string
  body: string
  userId: number
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ProductList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = Number.parseInt(process.env.NEXT_PUBLIC_PRODUCTS_PER_PAGE || "12")
  const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://jsonplaceholder.typicode.com"

  const {
    data: allProducts,
    error,
    isLoading,
  } = useSWR(`${apiUrl}/posts`, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
    focusThrottleInterval: 5 * 60 * 1000,
  })

  const filteredProducts = useMemo(() => {
    if (!allProducts) return []
    return allProducts.filter((product: Product) => product.title.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [allProducts, searchQuery])

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredProducts.slice(startIndex, endIndex)
  }, [filteredProducts, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

  const handleReset = () => {
    setSearchQuery("")
    setCurrentPage(1)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Spinner className="w-8 h-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16 px-4 rounded-lg bg-destructive/5 border border-destructive/20">
        <p className="text-lg font-semibold text-destructive mb-2">Failed to load products</p>
        <p className="text-sm text-muted-foreground">Please try again later or check your connection</p>
      </div>
    )
  }

  if (!allProducts || allProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">No products available</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <ProductFilters searchQuery={searchQuery} onSearchChange={setSearchQuery} onReset={handleReset} />

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 rounded-lg bg-muted/30 border border-border">
          <p className="text-lg text-muted-foreground font-medium">No products match your search</p>
          <Button onClick={handleReset} variant="outline" className="mt-4 bg-card">
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {paginatedProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 mb-8">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg transition-colors font-medium ${
                      currentPage === page
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "border border-border bg-card hover:bg-muted"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Next
              </button>
            </div>
          )}

          <p className="text-center text-sm text-muted-foreground mt-6 pb-6">
            Showing <span className="font-semibold text-foreground">{paginatedProducts.length}</span> of{" "}
            <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
            {searchQuery && ` (filtered from ${allProducts.length} total)`}
          </p>
        </>
      )}
    </div>
  )
}
