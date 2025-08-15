import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, TrendingUp } from "lucide-react"

const recentSales = [
  {
    id: 1,
    title: "Modern Family Home",
    soldPrice: "$675,000",
    originalPrice: "$650,000",
    location: "Maple Heights, Seattle",
    beds: 4,
    baths: 3,
    sqft: 2400,
    daysOnMarket: 12,
    soldDate: "Dec 2024",
    image: "/sold-family-home.png",
  },
  {
    id: 2,
    title: "Downtown Luxury Condo",
    soldPrice: "$520,000",
    originalPrice: "$535,000",
    location: "Downtown, Austin",
    beds: 2,
    baths: 2,
    sqft: 1300,
    daysOnMarket: 8,
    soldDate: "Nov 2024",
    image: "/sold-luxury-condo.png",
  },
  {
    id: 3,
    title: "Suburban Townhouse",
    soldPrice: "$425,000",
    originalPrice: "$415,000",
    location: "Oak Valley, Denver",
    beds: 3,
    baths: 2.5,
    sqft: 1800,
    daysOnMarket: 15,
    soldDate: "Nov 2024",
    image: "/sold-townhouse.png",
  },
]

export function RecentSales() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">Recent Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how we've helped homeowners in your area sell their properties quickly and for top dollar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {recentSales.map((sale) => {
            const priceIncrease =
              Number.parseInt(sale.soldPrice.replace(/[$,]/g, "")) >
              Number.parseInt(sale.originalPrice.replace(/[$,]/g, ""))
            return (
              <Card key={sale.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img src={sale.image || "/placeholder.svg"} alt={sale.title} className="w-full h-48 object-cover" />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">SOLD</Badge>
                  <Badge className="absolute top-4 right-4 bg-card text-card-foreground">
                    {sale.daysOnMarket} days
                  </Badge>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{sale.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {sale.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      {sale.beds} beds
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {sale.baths} baths
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      {sale.sqft} sqft
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Listed Price:</span>
                      <span className="text-sm line-through text-muted-foreground">{sale.originalPrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sold Price:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">{sale.soldPrice}</span>
                        {priceIncrease && <TrendingUp className="h-4 w-4 text-green-600" />}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Sold Date:</span>
                      <span className="text-sm">{sale.soldDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
