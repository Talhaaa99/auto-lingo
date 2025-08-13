export interface Place {
  id: number
  name: string
  category: "Tourist" | "Park" | "Running"
  description: string
  location: { lat: number; lng: number }
}

export const places: Place[] = [
  // 🏛 Tourist Spots
  {
    id: 1,
    name: "Vidhana Soudha",
    category: "Tourist",
    description: "Karnataka's iconic state legislature building.",
    location: { lat: 12.9796, lng: 77.5906 },
  },
  {
    id: 2,
    name: "Bangalore Palace",
    category: "Tourist",
    description: "Tudor-style palace with lush grounds.",
    location: { lat: 12.9987, lng: 77.5926 },
  },
  {
    id: 3,
    name: "Tipu Sultan's Summer Palace",
    category: "Tourist",
    description: "Historic Indo-Islamic architecture.",
    location: { lat: 12.9595, lng: 77.5735 },
  },
  {
    id: 4,
    name: "MG Road & Brigade Road",
    category: "Tourist",
    description: "Bangalore's most famous shopping & nightlife streets.",
    location: { lat: 12.9738, lng: 77.62 },
  },
  {
    id: 5,
    name: "UB City",
    category: "Tourist",
    description: "Luxury shopping mall & fine dining hub.",
    location: { lat: 12.9716, lng: 77.5963 },
  },

  // 🌳 Parks & Gardens
  {
    id: 6,
    name: "Lalbagh Botanical Garden",
    category: "Park",
    description: "240-acre garden with glass house & walking trails.",
    location: { lat: 12.9507, lng: 77.5848 },
  },
  {
    id: 7,
    name: "Cubbon Park",
    category: "Park",
    description: "Shaded roads, statues, and colonial-era monuments.",
    location: { lat: 12.9763, lng: 77.5929 },
  },
  {
    id: 8,
    name: "JP Park",
    category: "Park",
    description: "Biodiversity park with lake and jogging paths.",
    location: { lat: 13.0366, lng: 77.5489 },
  },
  {
    id: 9,
    name: "Sankey Tank",
    category: "Park",
    description: "Lakeside walking/jogging track.",
    location: { lat: 13.0092, lng: 77.5731 },
  },

  // 🏃 Running Spots
  {
    id: 10,
    name: "Lalbagh Outer Loop",
    category: "Running",
    description: "4–5 km scenic running loop.",
    location: { lat: 12.9507, lng: 77.5848 },
  },
  {
    id: 11,
    name: "Cubbon Park Loop",
    category: "Running",
    description: "3–4 km shaded loop in the heart of the city.",
    location: { lat: 12.9763, lng: 77.5929 },
  },
  {
    id: 12,
    name: "Sankey Tank Path",
    category: "Running",
    description: "2 km lakeside running trail.",
    location: { lat: 13.0092, lng: 77.5731 },
  },
  {
    id: 13,
    name: "Turahalli Forest",
    category: "Running",
    description: "Trail running with rocky terrain and greenery.",
    location: { lat: 12.8882, lng: 77.5013 },
  },
  {
    id: 14,
    name: "Nandi Hills",
    category: "Running",
    description: "Early morning uphill runs with sunrise views.",
    location: { lat: 13.3702, lng: 77.6835 },
  },
]
