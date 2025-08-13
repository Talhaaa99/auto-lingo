"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin } from "lucide-react"
import { PlaceCard } from "@/components/place-card"
import { FunkyWrapper } from "@/components/funky-wrapper"
import { places } from "@/lib/data/places"
import { useAppStore } from "@/lib/store"

const categories = ["All", "Tourist", "Park", "Running"] as const
type Category = (typeof categories)[number]

export default function PlacesPage() {
  const { funkyMode } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category>("All")

  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || place.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categoryCount = (category: Category) => {
    if (category === "All") return places.length
    return places.filter((p) => p.category === category).length
  }

  const WrapperComponent = funkyMode ? FunkyWrapper : ({ children }: { children: React.ReactNode }) => <>{children}</>

  return (
    <div className="container mx-auto px-4 py-6 pb-24 max-w-4xl">
      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        <WrapperComponent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </WrapperComponent>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <WrapperComponent key={category}>
              <Button
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="h-8"
              >
                {category}
                <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-xs">
                  {categoryCount(category)}
                </Badge>
              </Button>
            </WrapperComponent>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          {filteredPlaces.length} place{filteredPlaces.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Places Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPlaces.map((place) => (
          <WrapperComponent key={place.id}>
            <PlaceCard place={place} />
          </WrapperComponent>
        ))}
      </div>

      {filteredPlaces.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold mb-2">No places found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}
