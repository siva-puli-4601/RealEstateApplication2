import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

export function RentFilters() {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Filters
          <Button variant="ghost" size="sm">
            Clear All
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Monthly Rent</Label>
          <div className="space-y-3">
            <Slider defaultValue={[500, 3000]} max={5000} min={0} step={100} className="w-full" />
            <div className="flex gap-2">
              <Input placeholder="Min" className="text-sm" />
              <Input placeholder="Max" className="text-sm" />
            </div>
          </div>
        </div>

        {/* Property Type */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Property Type</Label>
          <div className="space-y-2">
            {["Apartment", "House", "Condo", "Townhouse", "Studio"].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox id={type} />
                <Label htmlFor={type} className="text-sm">
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Bedrooms</Label>
          <div className="grid grid-cols-3 gap-2">
            {["Any", "1+", "2+", "3+", "4+", "5+"].map((bed) => (
              <Button key={bed} variant="outline" size="sm" className="text-xs bg-transparent">
                {bed}
              </Button>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Bathrooms</Label>
          <div className="grid grid-cols-3 gap-2">
            {["Any", "1+", "2+", "3+", "4+"].map((bath) => (
              <Button key={bath} variant="outline" size="sm" className="text-xs bg-transparent">
                {bath}
              </Button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Amenities</Label>
          <div className="space-y-2">
            {["Pet Friendly", "Parking", "Gym", "Pool", "Laundry", "Balcony"].map((amenity) => (
              <div key={amenity} className="flex items-center space-x-2">
                <Checkbox id={amenity} />
                <Label htmlFor={amenity} className="text-sm">
                  {amenity}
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
