"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

interface ProductFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onReset: () => void
}

export function ProductFilters({ searchQuery, onSearchChange, onReset }: ProductFiltersProps) {
  return (
    <div className="w-full mb-10">
      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search products by title..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-12 h-12 text-base bg-card border-border hover:border-primary/30 transition-colors"
          />
        </div>
        {searchQuery && (
          <Button onClick={onReset} variant="outline" size="sm" className="gap-2 bg-card hover:bg-muted">
            <X className="w-4 h-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}
