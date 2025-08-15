import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Filter } from "lucide-react"

export function BuyPropertiesHeader() {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">Find Your Dream Home</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover the perfect property with our comprehensive search tools and expert guidance throughout your buying
            journey.
          </p>

          {/* Search Bar */}
          <div className="bg-card rounded-lg p-6 shadow-lg border max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Enter city, neighborhood, or ZIP code" className="pl-10 h-12 text-base" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="lg" className="h-12 px-6 bg-transparent">
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                </Button>
                <Button size="lg" className="h-12 px-8">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">2,847</div>
              <div className="text-sm text-muted-foreground">Homes for Sale</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">$485K</div>
              <div className="text-sm text-muted-foreground">Median Price</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">18</div>
              <div className="text-sm text-muted-foreground">Days on Market</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">94%</div>
              <div className="text-sm text-muted-foreground">Sale to List Ratio</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
