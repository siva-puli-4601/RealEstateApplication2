import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square } from "lucide-react"

const featuredProperties = [
  {
    id: 1,
    title: "Modern Downtown Condo",
    price: "$450,000",
    location: "Downtown, Seattle",
    beds: 2,
    baths: 2,
    sqft: 1200,
    type: "For Sale",
    image: "/modern-downtown-condo.png",
  },
  {
    id: 2,
    title: "Luxury Family Home",
    price: "$2,800/month",
    location: "Suburbs, Austin",
    beds: 4,
    baths: 3,
    sqft: 2500,
    type: "For Rent",
    image: "/luxury-family-home.png",
  },
  {
    id: 3,
    title: "Cozy Studio Apartment",
    price: "$1,200/month",
    location: "Midtown, NYC",
    beds: 1,
    baths: 1,
    sqft: 600,
    type: "For Rent",
    image: "/cozy-studio-apartment.png",
  },
]

export function FeaturedProperties() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover some of our most popular and recently listed properties.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-4 left-4" variant="secondary">
                  {property.type}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{property.title}</CardTitle>
                  <span className="text-xl font-bold text-primary">{property.price}</span>
                </div>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {property.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Bed className="h-4 w-4" />
                    {property.beds} beds
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="h-4 w-4" />
                    {property.baths} baths
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="h-4 w-4" />
                    {property.sqft} sqft
                  </div>
                </div>
                <Button className="w-full">View Details</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
