import { TrendingUp, TrendingDown, Home, DollarSign } from "lucide-react"

interface PropertyStatsProps {
  totalProperties: number
  medianPrice: string
  averageDaysOnMarket: number
  saleToListRatio: number
  className?: string
}

export function PropertyStats({
  totalProperties,
  medianPrice,
  averageDaysOnMarket,
  saleToListRatio,
  className = "",
}: PropertyStatsProps) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${className}`}>
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <Home className="h-5 w-5 text-primary mr-1" />
        </div>
        <div className="text-2xl font-bold text-primary">{totalProperties.toLocaleString()}</div>
        <div className="text-sm text-muted-foreground">Properties Available</div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <DollarSign className="h-5 w-5 text-primary mr-1" />
        </div>
        <div className="text-2xl font-bold text-primary">{medianPrice}</div>
        <div className="text-sm text-muted-foreground">Median Price</div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <TrendingUp className="h-5 w-5 text-primary mr-1" />
        </div>
        <div className="text-2xl font-bold text-primary">{averageDaysOnMarket}</div>
        <div className="text-sm text-muted-foreground">Days on Market</div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          {saleToListRatio >= 95 ? (
            <TrendingUp className="h-5 w-5 text-green-600 mr-1" />
          ) : (
            <TrendingDown className="h-5 w-5 text-orange-600 mr-1" />
          )}
        </div>
        <div className="text-2xl font-bold text-primary">{saleToListRatio}%</div>
        <div className="text-sm text-muted-foreground">Sale to List Ratio</div>
      </div>
    </div>
  )
}
