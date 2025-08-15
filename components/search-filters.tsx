"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { PropertyFilter } from "@/lib/property-types"

interface SearchFiltersProps {
  filters: Partial<PropertyFilter>
  onFiltersChange: (filters: Partial<PropertyFilter>) => void
  onClearFilters: () => void
}

export function SearchFilters({ filters, onFiltersChange, onClearFilters }: SearchFiltersProps) {
  const commonFeatures = [
    "Garage",
    "Pool",
    "Fireplace",
    "Hardwood Floors",
    "Updated Kitchen",
    "Basement",
    "Patio",
    "Gym",
    "Concierge",
    "Rooftop Access",
    "Solar Panels",
    "Large Yard",
  ]

  const updateFilter = (key: keyof PropertyFilter, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <Card className="sticky top-4">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Search Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Price Range</Label>
          <div className="px-2">
            <Slider
              value={filters.priceRange || [200000, 800000]}
              onValueChange={(value) => updateFilter("priceRange", value as [number, number])}
              max={1500000}
              min={50000}
              step={25000}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${((filters.priceRange?.[0] || 200000) / 1000).toFixed(0)}K</span>
            <span>${((filters.priceRange?.[1] || 800000) / 1000).toFixed(0)}K</span>
          </div>
        </div>

        {/* Property Type */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Property Type</Label>
          <Select value={filters.propertyType || "any"} onValueChange={(value) => updateFilter("propertyType", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Any Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Type</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="condo">Condo</SelectItem>
              <SelectItem value="townhouse">Townhouse</SelectItem>
              <SelectItem value="land">Land</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bedrooms */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Bedrooms</Label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((bed) => (
              <Button
                key={bed}
                variant={filters.bedrooms === bed ? "default" : "outline"}
                size="sm"
                className="h-8"
                onClick={() => updateFilter("bedrooms", bed)}
              >
                {bed}+
              </Button>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Bathrooms</Label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((bath) => (
              <Button
                key={bath}
                variant={filters.bathrooms === bath ? "default" : "outline"}
                size="sm"
                className="h-8"
                onClick={() => updateFilter("bathrooms", bath)}
              >
                {bath}+
              </Button>
            ))}
          </div>
        </div>

        {/* Square Footage */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Square Footage</Label>
          <div className="px-2">
            <Slider
              value={filters.sqftRange || [1000, 3000]}
              onValueChange={(value) => updateFilter("sqftRange", value as [number, number])}
              max={5000}
              min={500}
              step={100}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{(filters.sqftRange?.[0] || 1000).toLocaleString()} sqft</span>
            <span>{(filters.sqftRange?.[1] || 3000).toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Features</Label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {commonFeatures.map((feature) => (
              <div key={feature} className="flex items-center space-x-2">
                <Checkbox
                  id={feature}
                  checked={filters.features?.includes(feature) || false}
                  onCheckedChange={(checked) => {
                    const currentFeatures = filters.features || []
                    if (checked) {
                      updateFilter("features", [...currentFeatures, feature])
                    } else {
                      updateFilter(
                        "features",
                        currentFeatures.filter((f) => f !== feature),
                      )
                    }
                  }}
                />
                <Label htmlFor={feature} className="text-sm font-normal">
                  {feature}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Button className="w-full">Apply Filters</Button>
      </CardContent>
    </Card>
  )
}
