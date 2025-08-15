"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator, DollarSign, Percent, Calendar } from "lucide-react"
import { useState } from "react"

export function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState("500000")
  const [downPayment, setDownPayment] = useState("100000")
  const [interestRate, setInterestRate] = useState("6.5")
  const [loanTerm, setLoanTerm] = useState("30")

  const calculateMonthlyPayment = () => {
    const principal = Number(homePrice) - Number(downPayment)
    const monthlyRate = Number(interestRate) / 100 / 12
    const numPayments = Number(loanTerm) * 12

    if (monthlyRate === 0) return principal / numPayments

    const monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1)

    return monthlyPayment
  }

  const monthlyPayment = calculateMonthlyPayment()

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Mortgage Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="homePrice" className="text-sm font-medium flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            Home Price
          </Label>
          <Input
            id="homePrice"
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(e.target.value)}
            placeholder="500,000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="downPayment" className="text-sm font-medium flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            Down Payment
          </Label>
          <Input
            id="downPayment"
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value)}
            placeholder="100,000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="interestRate" className="text-sm font-medium flex items-center gap-1">
            <Percent className="h-4 w-4" />
            Interest Rate (%)
          </Label>
          <Input
            id="interestRate"
            type="number"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="6.5"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="loanTerm" className="text-sm font-medium flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            Loan Term (years)
          </Label>
          <Input
            id="loanTerm"
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
            placeholder="30"
          />
        </div>

        <div className="pt-4 border-t">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Estimated Monthly Payment</div>
            <div className="text-2xl font-bold text-primary">
              ${monthlyPayment.toLocaleString("en-US", { maximumFractionDigits: 0 })}
            </div>
          </div>
        </div>

        <Button className="w-full bg-transparent" variant="outline">
          Get Pre-Approved
        </Button>
      </CardContent>
    </Card>
  )
}
