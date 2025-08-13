"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PhraseTile } from "@/components/phrase-tile"
import { FunkyWrapper } from "@/components/funky-wrapper"
import { useAppStore } from "@/lib/store"
import { Search, Heart } from "lucide-react"

interface Phrase {
  id: string
  english: string
  kannada: string
  hindi: string
  category: string
  isFavorite?: boolean
}

const phrases: Phrase[] = [
  {
    id: "1",
    english: "How much to go to the airport?",
    kannada: "ವಿಮಾನ ನಿಲ್ದಾಣಕ್ಕೆ ಹೋಗಲು ಎಷ್ಟು?",
    hindi: "हवाई अड्डे जाने के लिए कितना?",
    category: "transportation",
  },
  {
    id: "2",
    english: "Please turn on the meter",
    kannada: "ದಯವಿಟ್ಟು ಮೀಟರ್ ಆನ್ ಮಾಡಿ",
    hindi: "कृपया मीटर चालू करें",
    category: "transportation",
  },
  {
    id: "3",
    english: "Stop here please",
    kannada: "ದಯವಿಟ್ಟು ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ",
    hindi: "कृपया यहाँ रुकें",
    category: "transportation",
  },
  {
    id: "4",
    english: "How long will it take?",
    kannada: "ಎಷ್ಟು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ?",
    hindi: "कितना समय लगेगा?",
    category: "transportation",
  },
  {
    id: "5",
    english: "Can you go faster?",
    kannada: "ಸ್ವಲ್ಪ ವೇಗವಾಗಿ ಹೋಗಬಹುದೇ?",
    hindi: "क्या आप तेज़ चल सकते हैं?",
    category: "transportation",
  },
  {
    id: "6",
    english: "Thank you very much",
    kannada: "ತುಂಬಾ ಧನ್ಯವಾದಗಳು",
    hindi: "बहुत धन्यवाद",
    category: "courtesy",
  },
  {
    id: "7",
    english: "Excuse me, where is...?",
    kannada: "ಕ್ಷಮಿಸಿ, ಎಲ್ಲಿದೆ...?",
    hindi: "माफ़ करें, कहाँ है...?",
    category: "directions",
  },
  {
    id: "8",
    english: "I don't understand",
    kannada: "ನನಗೆ ಅರ್ಥವಾಗುತ್ತಿಲ್ಲ",
    hindi: "मुझे समझ नहीं आ रहा",
    category: "communication",
  },
  {
    id: "9",
    english: "Can you help me?",
    kannada: "ನೀವು ನನಗೆ ಸಹಾಯ ಮಾಡಬಹುದೇ?",
    hindi: "क्या आप मेरी मदद कर सकते हैं?",
    category: "communication",
  },
  {
    id: "10",
    english: "How much does this cost?",
    kannada: "ಇದರ ಬೆಲೆ ಎಷ್ಟು?",
    hindi: "इसकी कीमत कितनी है?",
    category: "shopping",
  },
]

const categories = [
  { id: "all", name: "All Phrases", count: phrases.length },
  {
    id: "transportation",
    name: "Transportation",
    count: phrases.filter((p) => p.category === "transportation").length,
  },
  { id: "courtesy", name: "Courtesy", count: phrases.filter((p) => p.category === "courtesy").length },
  { id: "directions", name: "Directions", count: phrases.filter((p) => p.category === "directions").length },
  { id: "communication", name: "Communication", count: phrases.filter((p) => p.category === "communication").length },
  { id: "shopping", name: "Shopping", count: phrases.filter((p) => p.category === "shopping").length },
  { id: "favorites", name: "Favorites", count: 0 },
]

export default function PhrasesPage() {
  const { funkyMode } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const handleToggleFavorite = (phraseId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(phraseId)) {
        newFavorites.delete(phraseId)
      } else {
        newFavorites.add(phraseId)
      }
      return newFavorites
    })
  }

  const filteredPhrases = useMemo(() => {
    let filtered = phrases.map((phrase) => ({
      ...phrase,
      isFavorite: favorites.has(phrase.id),
    }))

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (phrase) =>
          phrase.english.toLowerCase().includes(query) ||
          phrase.kannada.includes(query) ||
          phrase.hindi.includes(query),
      )
    }

    if (activeCategory === "favorites") {
      filtered = filtered.filter((phrase) => favorites.has(phrase.id))
    } else if (activeCategory !== "all") {
      filtered = filtered.filter((phrase) => phrase.category === activeCategory)
    }

    return filtered
  }, [searchQuery, activeCategory, favorites])

  const favoriteCount = favorites.size

  const WrapperComponent = funkyMode ? FunkyWrapper : ({ children }: { children: React.ReactNode }) => <>{children}</>

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      {/* Search */}
      <WrapperComponent>
        <div className="relative mb-6 animate-scale-in">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search phrases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
      </WrapperComponent>

      {/* Category Tabs */}
      <WrapperComponent>
        <div className="mb-6 animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="grid grid-cols-3 gap-1 h-auto p-1 bg-muted/50">
              <TabsTrigger value="all" className="text-xs py-2">
                All ({phrases.length})
              </TabsTrigger>
              <TabsTrigger value="transportation" className="text-xs py-2">
                Transport ({categories.find((c) => c.id === "transportation")?.count})
              </TabsTrigger>
              <TabsTrigger value="favorites" className="text-xs py-2">
                <Heart className="h-3 w-3 mr-1" />({favoriteCount})
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
              {categories
                .filter((cat) => !["all", "transportation", "favorites"].includes(cat.id))
                .map((category) => (
                  <WrapperComponent key={category.id}>
                    <Button
                      variant={activeCategory === category.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveCategory(category.id)}
                      className="whitespace-nowrap text-xs bg-transparent"
                    >
                      {category.name} ({category.count})
                    </Button>
                  </WrapperComponent>
                ))}
            </div>
          </Tabs>
        </div>
      </WrapperComponent>

      {/* Phrases List */}
      <div className="space-y-4">
        {filteredPhrases.length === 0 ? (
          <div className="text-center py-12 animate-scale-in">
            <div className="text-muted-foreground">
              {searchQuery ? (
                <div>
                  <p className="mb-2">No phrases found for "{searchQuery}"</p>
                  <WrapperComponent>
                    <Button variant="outline" onClick={() => setSearchQuery("")} className="bg-transparent">
                      Clear search
                    </Button>
                  </WrapperComponent>
                </div>
              ) : activeCategory === "favorites" ? (
                <div>
                  <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="mb-2">No favorite phrases yet</p>
                  <p className="text-sm">Tap the heart icon on phrases to add them to favorites</p>
                </div>
              ) : (
                <p>No phrases in this category</p>
              )}
            </div>
          </div>
        ) : (
          filteredPhrases.map((phrase, index) => (
            <WrapperComponent key={phrase.id}>
              <PhraseTile
                phrase={phrase}
                onToggleFavorite={handleToggleFavorite}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` } as any}
              />
            </WrapperComponent>
          ))
        )}
      </div>

      {/* Quick Stats */}
      {filteredPhrases.length > 0 && (
        <div className="mt-8 text-center text-sm text-muted-foreground animate-fade-in-up">
          Showing {filteredPhrases.length} of {phrases.length} phrases
          {favoriteCount > 0 && ` • ${favoriteCount} favorites`}
        </div>
      )}
    </div>
  )
}
