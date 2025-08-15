import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, FileText, Megaphone, Shield } from "lucide-react"

const services = [
  {
    icon: Camera,
    title: "Professional Photography",
    description:
      "High-quality photos and virtual tours that showcase your property's best features and attract more buyers.",
    features: ["HD Photography", "Virtual Tours", "Drone Shots", "Floor Plans"],
  },
  {
    icon: FileText,
    title: "Market Analysis",
    description: "Comprehensive market research and pricing strategy to ensure your property is competitively priced.",
    features: ["Comparable Sales", "Market Trends", "Pricing Strategy", "Monthly Reports"],
  },
  {
    icon: Megaphone,
    title: "Marketing & Promotion",
    description: "Multi-channel marketing campaign to reach the widest audience of potential buyers.",
    features: ["MLS Listing", "Social Media", "Online Portals", "Print Advertising"],
  },
  {
    icon: Shield,
    title: "Transaction Management",
    description: "Complete support from listing to closing, handling all paperwork and negotiations.",
    features: ["Contract Review", "Negotiation", "Closing Support", "Legal Assistance"],
  },
]

export function SellServices() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Complete Selling Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to sell your property quickly and for the best price.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full bg-transparent">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
