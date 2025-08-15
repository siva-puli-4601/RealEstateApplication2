import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, Heart, Camera, Calendar } from "lucide-react"

const buyProperties = [
  {
    id: 1,
    title: "Stunning Modern Family Home",
    price: "$675,000",
    location: "Maple Heights, Seattle",
    beds: 4,
    baths: 3,
    sqft: 2400,
    lotSize: "0.25 acres",
    yearBuilt: 2018,
    daysOnMarket: 5,
    status: "New Listing",
    image: "/buy-modern-home.png",
    features: ["Garage", "Fireplace", "Updated Kitchen"],
  },
  {
    id: 2,
    title: "Downtown Luxury Condo",
    price: "$520,000",
    location: "Downtown, Austin",
    beds: 2,
    baths: 2,
    sqft: 1300,
    lotSize: "N/A",
    yearBuilt: 2020,
    daysOnMarket: 12,
    status: "Price Reduced",
    image: "/buy-luxury-condo.png",
    features: ["Pool", "Gym", "Concierge"],
  },
  {
    id: 3,
    title: "Charming Suburban Townhouse",
    price: "$425,000",
    location: "Oak Valley, Denver",
    beds: 3,
    baths: 2.5,
    sqft: 1800,
    lotSize: "0.1 acres",
    yearBuilt: 2015,
    daysOnMarket: 8,
    status: "Open House",
    image: "/buy-townhouse.png",
    features: ["Garage", "Patio", "Basement"],
  },
  {
    id: 4,
    title: "Spacious Ranch Style Home",
    price: "$385,000",
    location: "Riverside, Phoenix",
    beds: 3,
    baths: 2,
    sqft: 2100,
    lotSize: "0.3 acres",
    yearBuilt: 2012,
    daysOnMarket: 15,
    status: "Available",
    image: "/buy-ranch-home.png",
    features: ["Pool", "Large Yard", "Updated Kitchen"],
  },
  {
    id: 5,
    title: "Contemporary City Loft",
    price: "$450,000",
    location: "Arts District, Portland",
    beds: 2,
    baths: 1,
    sqft: 1100,
    lotSize: "N/A",
    yearBuilt: 2019,
    daysOnMarket: 3,
    status: "New Listing",
    image: "/buy-city-loft.png",
    features: ["Hardwood Floors", "High Ceilings", "Rooftop Access"],
  },
  {
    id: 6,
    title: "Family Home with Pool",
    price: "$595,000",
    location: "Sunset Hills, San Diego",
    beds: 4,
    baths: 3,
    sqft: 2600,
    lotSize: "0.2 acres",
    yearBuilt: 2016,
    daysOnMarket: 7,
    status: "Available",
    image: "/buy-pool-home.png",
    features: ["Pool", "Garage", "Solar Panels"],
  },
]

export function BuyPropertyGrid() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "New Listing":
        return "bg-green-100 text-green-800 border-green-200"
      case "Price Reduced":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Open House":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-heading font-bold">Properties for Sale</h2>
          <p className="text-muted-foreground">{buyProperties.length} homes found</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Camera className="h-4 w-4 mr-2" />
            Map View
          </Button>
          <Button variant="outline" size="sm">
            Sort: Price Low to High
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {buyProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={property.image || "/placeholder.svg?height=200&width=400"}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <Badge className={`absolute top-4 left-4 ${getStatusColor(property.status)}`}>{property.status}</Badge>
              <Button variant="secondary" size="sm" className="absolute top-4 right-4 h-8 w-8 p-0">
                <Heart className="h-4 w-4" />
              </Button>
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                {property.daysOnMarket} days on market
              </div>
            </div>

            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-bold text-primary">{property.price}</CardTitle>
                  <CardDescription className="text-lg font-medium text-foreground mt-1">
                    {property.title}
                  </CardDescription>
                </div>
              </div>
              <CardDescription className="flex items-center gap-1 mt-2">
                <MapPin className="h-4 w-4" />
                {property.location}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm text-muted-foreground">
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

              <div className="flex flex-wrap gap-1">
                {property.features.slice(0, 3).map((feature) => (
                  <Badge key={feature} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="flex-1">View Details</Button>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  Tour
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center pt-8">
        <Button variant="outline" size="lg">
          Load More Properties
        </Button>
      </div>
    </div>
  )
}
