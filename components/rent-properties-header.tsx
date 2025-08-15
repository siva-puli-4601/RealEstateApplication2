import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, SlidersHorizontal } from "lucide-react"

export function RentPropertiesHeader() {
  return (
    <>
      <Header />
      <section className="bg-gradient-to-br from-background to-muted py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4 text-center">
              Properties for <span className="text-primary">Rent</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
              Find your perfect rental home, apartment, or commercial space. Browse thousands of available properties.
            </p>

            <div className="bg-card rounded-lg p-6 shadow-lg">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input placeholder="Enter location, city, or neighborhood" className="pl-10 h-12" />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="lg" className="h-12 bg-transparent">
                    <SlidersHorizontal className="mr-2 h-5 w-5" />
                    Filters
                  </Button>
                  <Button size="lg" className="h-12 px-8">
                    <Search className="mr-2 h-5 w-5" />
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
