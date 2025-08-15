import { RentPropertiesHeader } from "@/components/rent/rent-properties-header"
import { RentFilters } from "@/components/rent/rent-filters"
import { RentPropertyGrid } from "@/components/rent/rent-property-grid"

export default function RentPage() {
  return (
    <div className="min-h-screen bg-background">
      <RentPropertiesHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-80">
            <RentFilters />
          </aside>
          <main className="flex-1">
            <RentPropertyGrid />
          </main>
        </div>
      </div>
    </div>
  )
}
