import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square, Heart, Calendar } from "lucide-react"

const rentProperties = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    price: "$2,200/month",
    location: "Downtown, Seattle",
    beds: 2,
    baths: 2,
    sqft: 1100,
    type: "Apartment",
    available: "Available Now",
    image: "/rent-downtown-apartment.png",
    amenities: ["Pet Friendly", "Gym", "Parking"],
  },
  {
    id: 2,
    title: "Cozy Studio Loft",
    price: "$1,400/month",
    location: "Arts District, LA",
    beds: 1,
    baths: 1,
    sqft: 650,
    type: "Studio",
    available: "Dec 15, 2024",
    image: "/rent-studio-loft.png",
    amenities: ["Laundry", "Balcony"],
  },
  {
    id: 3,
    title: "Family Townhouse",
    price: "$3,500/month",
    location: "Suburbs, Austin",
    beds: 4,
    baths: 3,
    sqft: 2200,
    type: "Townhouse",
    available: "Available Now",
    image: "/rent-family-townhouse.png",
    amenities: ["Pet Friendly", "Parking", "Pool"],
  },
  {
    id: 4,
    title: "Luxury High-Rise Condo",
    price: "$4,200/month",
    location: "Midtown, NYC",
    beds: 3,
    baths: 2,
    sqft: 1800,
    type: "Condo",
    available: "Jan 1, 2025",
    image: "/rent-luxury-condo.png",
    amenities: ["Gym", "Pool", "Parking", "Balcony"],
  },
  {
    id: 5,
    title: "Charming Garden Apartment",
    price: "$1,800/month",
    location: "Brooklyn, NYC",
    beds: 2,
    baths: 1,
    sqft: 900,
    type: "Apartment",
    available: "Available Now",
    image: "/rent-garden-apartment.png",
    amenities: ["Pet Friendly", "Laundry"],
  },
  {
    id: 6,
    title: "Executive Office Space",
    price: "$2,800/month",
    location: "Business District, SF",
    beds: 0,
    baths: 2,
    sqft: 1200,
    type: "Commercial",
    available: "Available Now",
    image: "/rent-office-space.png",
    amenities: ["Parking", "Reception"],
  },
]

export function RentPropertyGrid() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">Available Rentals</h2>
          <p className="text-muted-foreground">{rentProperties.length} properties found</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Sort by Price
          </Button>
          <Button variant="outline" size="sm">
            Sort by Date
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {rentProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
            <div className="relative">
              <img
                src={property.image || "/placeholder.svg"}
                alt={property.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Badge className="absolute top-4 left-4" variant="secondary">
                {property.type}
              </Badge>
              <Button
                size="sm"
                variant="secondary"
                className="absolute top-4 right-4 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-1">{property.title}</CardTitle>
                <span className="text-xl font-bold text-primary">{property.price}</span>
              </div>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {property.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                {property.beds > 0 && (
                  <div className="flex items-center gap-1">
                    <Bed className="h-4 w-4" />
                    {property.beds} beds
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Bath className="h-4 w-4" />
                  {property.baths} baths
                </div>
                <div className="flex items-center gap-1">
                  <Square className="h-4 w-4" />
                  {property.sqft} sqft
                </div>
              </div>

              <div className="flex items-center gap-1 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span
                  className={
                    property.available === "Available Now" ? "text-primary font-medium" : "text-muted-foreground"
                  }
                >
                  {property.available}
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                {property.amenities.slice(0, 3).map((amenity) => (
                  <Badge key={amenity} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
                {property.amenities.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{property.amenities.length - 3} more
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">View Details</Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  Schedule Tour
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" size="lg">
          Load More Properties
        </Button>
      </div>
    </div>
  )
}
