import type { Property, PropertyFilter } from "./property-types"

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatSquareFeet(sqft: number): string {
  return new Intl.NumberFormat("en-US").format(sqft)
}

export function calculatePricePerSqft(price: string, sqft: number): string {
  const numericPrice = Number(price.replace(/[$,]/g, ""))
  const pricePerSqft = numericPrice / sqft
  return formatPrice(pricePerSqft)
}

export function filterProperties(properties: Property[], filters: Partial<PropertyFilter>): Property[] {
  return properties.filter((property) => {
    // Price range filter
    if (filters.priceRange) {
      const price = Number(property.price.replace(/[$,]/g, ""))
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false
      }
    }

    // Property type filter
    if (filters.propertyType && filters.propertyType !== "any") {
      // This would need to be implemented based on property data structure
    }

    // Bedrooms filter
    if (filters.bedrooms && property.beds < filters.bedrooms) {
      return false
    }

    // Bathrooms filter
    if (filters.bathrooms && property.baths < filters.bathrooms) {
      return false
    }

    // Square footage filter
    if (filters.sqftRange) {
      if (property.sqft < filters.sqftRange[0] || property.sqft > filters.sqftRange[1]) {
        return false
      }
    }

    // Features filter
    if (filters.features && filters.features.length > 0) {
      const hasAllFeatures = filters.features.every((feature) => property.features.includes(feature))
      if (!hasAllFeatures) {
        return false
      }
    }

    return true
  })
}

export function sortProperties(properties: Property[], sortBy: string): Property[] {
  const sorted = [...properties]

  switch (sortBy) {
    case "price-low-high":
      return sorted.sort((a, b) => {
        const priceA = Number(a.price.replace(/[$,]/g, ""))
        const priceB = Number(b.price.replace(/[$,]/g, ""))
        return priceA - priceB
      })
    case "price-high-low":
      return sorted.sort((a, b) => {
        const priceA = Number(a.price.replace(/[$,]/g, ""))
        const priceB = Number(b.price.replace(/[$,]/g, ""))
        return priceB - priceA
      })
    case "newest":
      return sorted.sort((a, b) => (a.daysOnMarket || 0) - (b.daysOnMarket || 0))
    case "sqft-high-low":
      return sorted.sort((a, b) => b.sqft - a.sqft)
    default:
      return sorted
  }
}
