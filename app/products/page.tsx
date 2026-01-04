import { ProductList } from "@/components/product-list"

export const metadata = {
  title: "Products - Shop Our Collection",
  description: "Browse our curated collection of products with search and filtering",
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/5 via-background to-background border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">Discover Our Products</h1>
            <p className="text-lg text-muted-foreground mb-2">
              Explore our carefully curated collection with powerful search and filtering capabilities.
            </p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <ProductList />
      </div>
    </main>
  )
}
