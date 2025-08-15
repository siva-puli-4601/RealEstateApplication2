import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Calculator, TrendingUp, Users } from "lucide-react"

export function SellPropertiesHeader() {
  return (
    <>
      <Header />
      <section className="bg-gradient-to-br from-background to-muted py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Sell Your Property with <span className="text-primary">Confidence</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get the best value for your property with our expert guidance, market insights, and proven selling
              strategies.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-card rounded-lg p-6 text-center">
                <Calculator className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">Free Valuation</h3>
                <p className="text-muted-foreground text-sm">Get an instant estimate of your property's market value</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center">
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">Market Analysis</h3>
                <p className="text-muted-foreground text-sm">Comprehensive market insights and pricing strategies</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">Expert Support</h3>
                <p className="text-muted-foreground text-sm">Dedicated agents to guide you through every step</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Get Free Valuation
              </Button>
              <Button variant="outline" size="lg" className="px-8 bg-transparent">
                List Your Property
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
