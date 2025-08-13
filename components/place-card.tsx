"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation } from "lucide-react"
import { FunkyWrapper } from "./funky-wrapper"
import type { Place } from "@/lib/data/places"

interface PlaceCardProps {
  place: Place
}

const categoryEmojis = {
  Tourist: "🏛️",
  Park: "🌳",
  Running: "🏃",
}

const categoryColors = {
  Tourist: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Park: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Running: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
}

export function PlaceCard({ place }: PlaceCardProps) {
  const openInMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${place.location.lat},${place.location.lng}`
    window.open(url, "_blank")
  }

  return (
    <FunkyWrapper>
      <Card className="h-full hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-lg font-bungee leading-tight">
                {categoryEmojis[place.category]} {place.name}
              </CardTitle>
              <Badge className={`mt-2 ${categoryColors[place.category]}`}>{place.category}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <CardDescription className="text-sm leading-relaxed mb-4">{place.description}</CardDescription>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 mr-1" />
              {place.location.lat.toFixed(4)}, {place.location.lng.toFixed(4)}
            </div>
            <Button size="sm" variant="outline" onClick={openInMaps} className="h-8 px-3 text-xs bg-transparent">
              <Navigation className="h-3 w-3 mr-1" />
              Directions
            </Button>
          </div>
        </CardContent>
      </Card>
    </FunkyWrapper>
  )
}
