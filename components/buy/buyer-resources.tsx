import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, Calculator, MapPin, Phone, Mail } from "lucide-react"

const resources = [
  {
    icon: FileText,
    title: "First-Time Buyer Guide",
    description: "Complete guide to buying your first home, from pre-approval to closing.",
    action: "Download Guide",
  },
  {
    icon: Calculator,
    title: "Affordability Calculator",
    description: "Determine how much house you can afford based on your income and expenses.",
    action: "Calculate Now",
  },
  {
    icon: MapPin,
    title: "Neighborhood Reports",
    description: "Get detailed insights about schools, amenities, and market trends.",
    action: "View Reports",
  },
  {
    icon: Users,
    title: "Find an Agent",
    description: "Connect with experienced local agents who know your target area.",
    action: "Find Agent",
  },
]

export function BuyerResources() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">Buyer Resources & Tools</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to make informed decisions and navigate the home buying process with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          {resources.map((resource, index) => {
            const Icon = resource.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription className="text-sm">{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent">
                    {resource.action}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Contact CTA */}
        <div className="bg-card rounded-lg p-8 border max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-heading font-bold mb-4">Ready to Start Your Home Search?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our experienced team is here to guide you through every step of the buying process. Get personalized
            assistance and expert advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Call (555) 123-4567
            </Button>
            <Button variant="outline" size="lg" className="flex items-center gap-2 bg-transparent">
              <Mail className="h-5 w-5" />
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
