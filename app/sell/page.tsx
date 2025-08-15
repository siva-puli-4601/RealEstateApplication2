import { SellPropertiesHeader } from "@/components/sell/sell-properties-header"
import { SellProcessSteps } from "@/components/sell/sell-process-steps"
import { PropertyValuationTool } from "@/components/sell/property-valuation-tool"
import { SellServices } from "@/components/sell/sell-services"
import { RecentSales } from "@/components/sell/recent-sales"

export default function SellPage() {
  return (
    <div className="min-h-screen bg-background">
      <SellPropertiesHeader />
      <main>
        <SellProcessSteps />
        <PropertyValuationTool />
        <SellServices />
        <RecentSales />
      </main>
    </div>
  )
}
