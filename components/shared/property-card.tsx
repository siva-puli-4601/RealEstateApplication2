"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, Heart, Calendar, Eye } from "lucide-react"
import type { Property } from "@/lib/property-types"
import { formatSquareFeet, calculatePricePerSqft } from "@/lib/property-utils"

interface PropertyCardProps {
  property: Property
  showSaveButton?: boolean
  showTourButton?: boolean
  onSave?: (propertyId: number) => void
  onViewDetails?: (propertyId: number) => void
  onScheduleTour?: (propertyId: number) => void
}

export function PropertyCard({
  property,
  showSaveButton = true,
  showTourButton = true,
  onSave,
  onViewDetails,
  onScheduleTour,
}: PropertyCardProps) {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "New Listing":
        return "bg-green-100 text-green-800 border-green-200"
      case "Price Reduced":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Open House":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Available":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={property.image || "/placeholder.svg?height=200&width=400"}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        {property.status && (
          <Badge className={`absolute top-4 left-4 ${getStatusColor(property.status)}`}>{property.status}</Badge>
        )}
        {showSaveButton && (
          <Button
            variant="secondary"
            size="sm"
            className="absolute top-4 right-4 h-8 w-8 p-0"
            onClick={() => onSave?.(property.id)}
          >
            <Heart className="h-4 w-4" />
          </Button>
        )}
        {property.daysOnMarket && (
          <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
            {property.daysOnMarket} days on market
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold text-primary">{property.price}</CardTitle>
            <CardDescription className="text-lg font-medium text-foreground mt-1">{property.title}</CardDescription>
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
            {formatSquareFeet(property.sqft)} sqft
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          {calculatePricePerSqft(property.price, property.sqft)} per sqft
        </div>

        <div className="flex flex-wrap gap-1">
          {property.features.slice(0, 3).map((feature) => (
            <Badge key={feature} variant="secondary" className="text-xs">
              {feature}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2 pt-2">
          <Button className="flex-1" onClick={() => onViewDetails?.(property.id)}>
            <Eye className="h-4 w-4 mr-1" />
            View Details
          </Button>
          {showTourButton && (
            <Button variant="outline" size="sm" onClick={() => onScheduleTour?.(property.id)}>
              <Calendar className="h-4 w-4 mr-1" />
              Tour
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
