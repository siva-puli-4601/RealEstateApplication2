import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Camera, Users, HandCoins } from "lucide-react"

const steps = [
  {
    icon: Home,
    title: "Property Evaluation",
    description:
      "We assess your property's condition, location, and market value to determine the optimal listing price.",
    step: "01",
  },
  {
    icon: Camera,
    title: "Professional Marketing",
    description:
      "High-quality photos, virtual tours, and compelling listings to showcase your property's best features.",
    step: "02",
  },
  {
    icon: Users,
    title: "Buyer Matching",
    description: "We connect you with qualified buyers and handle all showings and negotiations on your behalf.",
    step: "03",
  },
  {
    icon: HandCoins,
    title: "Closing Support",
    description: "Complete transaction management from offer acceptance to final closing and key handover.",
    step: "04",
  },
]

export function SellProcessSteps() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">How We Help You Sell</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our proven 4-step process ensures you get the best price for your property in the shortest time possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card key={step.title} className="text-center relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-heading font-bold text-muted/20">{step.step}</div>
                <CardHeader className="relative z-10">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-sm leading-relaxed">{step.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
