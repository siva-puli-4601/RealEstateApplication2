import { BuyPropertiesHeader } from "@/components/buy/buy-properties-header"
import { BuyFilters } from "@/components/buy/buy-filters"
import { BuyPropertyGrid } from "@/components/buy/buy-property-grid"
import { MortgageCalculator } from "@/components/buy/mortgage-calculator"
import { BuyerResources } from "@/components/buy/buyer-resources"

export default function BuyPage() {
  return (
    <div className="min-h-screen bg-background">
      <BuyPropertiesHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar with filters and tools */}
          <div className="lg:w-80 space-y-6">
            <BuyFilters />
            <MortgageCalculator />
          </div>

          {/* Main content */}
          <div className="flex-1">
            <BuyPropertyGrid />
          </div>
        </div>
      </div>

      <BuyerResources />
    </div>
  )
}
