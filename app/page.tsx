import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Zap, Globe } from "lucide-react"

export const metadata = {
  title: "IShop - Modern Shopping Experience",
  description: "Discover amazing products with IShop. Fast, reliable, and customer-friendly shopping platform.",
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 via-background to-cyan-500/10 border-b border-border">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
              Welcome to IShop
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Discover our premium collection of products with powerful search, filtering, and seamless shopping
              experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-lg">
                <Link href="/products">Start Shopping</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-lg bg-transparent">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 border-b border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center text-balance">Why Choose IShop?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                <ShoppingCart className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Easy Shopping</h3>
              <p className="text-muted-foreground">
                Browse and search through our curated collection with powerful filtering options.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-cyan-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Fast & Reliable</h3>
              <p className="text-muted-foreground">
                Lightning-fast loading times and reliable product information at your fingertips.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Global Access</h3>
              <p className="text-muted-foreground">
                Shop anytime, anywhere with our responsive design and secure platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Use Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl border border-blue-500/30 p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Explore?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Browse our complete product catalog and find exactly what you're looking for.
            </p>
            <Button asChild size="lg" className="rounded-lg">
              <Link href="/products">Shop Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
