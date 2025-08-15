import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Key, DollarSign } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Home,
    title: "Buy Properties",
    description: "Browse thousands of homes, condos, and commercial properties for sale.",
    href: "/buy",
    color: "text-primary",
  },
  {
    icon: Key,
    title: "Rent Properties",
    description: "Find your perfect rental home, apartment, or office space.",
    href: "/rent",
    color: "text-secondary",
  },
  {
    icon: DollarSign,
    title: "Sell Properties",
    description: "List your property and connect with qualified buyers quickly.",
    href: "/sell",
    color: "text-accent",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">How Can We Help You?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're looking to buy, sell, or rent, we have the tools and expertise to help you succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.title} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                    <Icon className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={service.href}>Explore {service.title.split(" ")[0]}</Link>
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
