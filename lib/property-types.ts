export interface Property {
  id: number
  title: string
  price: string
  location: string
  beds: number
  baths: number
  sqft: number
  image: string
  features: string[]
  type: "rent" | "buy" | "sell"
  status?: string
  daysOnMarket?: number
  yearBuilt?: number
  lotSize?: string
}

export interface RentalProperty extends Property {
  type: "rent"
  monthlyRent: string
  deposit: string
  availableDate: string
  petPolicy: string
  utilities: string[]
}

export interface SaleProperty extends Property {
  type: "buy" | "sell"
  listPrice: string
  soldPrice?: string
  soldDate?: string
  originalPrice?: string
  priceHistory: Array<{
    date: string
    price: string
    event: string
  }>
}

export type PropertyFilter = {
  priceRange: [number, number]
  propertyType: string
  bedrooms: number
  bathrooms: number
  sqftRange: [number, number]
  features: string[]
}
