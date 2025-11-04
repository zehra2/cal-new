import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function InterestOnlyLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState("250000");
  const [interestRate, setInterestRate] = useState("5.5");
  const [interestOnlyPeriod, setInterestOnlyPeriod] = useState("5");
  const [totalLoanTerm, setTotalLoanTerm] = useState("30");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const interestYears = parseInt(interestOnlyPeriod);
    const totalYears = parseInt(totalLoanTerm);

    const monthlyRate = rate / 100 / 12;
    const interestOnlyPayment = principal * monthlyRate;

    const remainingTerm = (totalYears - interestYears) * 12;
    const principalAndInterestPayment = remainingTerm > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, remainingTerm)) /
        (Math.pow(1 + monthlyRate, remainingTerm) - 1)
      : 0;

    const totalInterestOnlyPaid = interestOnlyPayment * interestYears * 12;
    const totalPrincipalAndInterest = principalAndInterestPayment * remainingTerm;
    const totalPaid = totalInterestOnlyPaid + totalPrincipalAndInterest;

    setResult({
      interestOnlyPayment: interestOnlyPayment.toFixed(2),
      principalAndInterestPayment: principalAndInterestPayment.toFixed(2),
      totalInterestOnlyPaid: totalInterestOnlyPaid.toFixed(2),
      totalPaid: totalPaid.toFixed(2),
      totalInterest: (totalPaid - principal).toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Interest Only Loan Calculator"
      description="Calculate interest-only loan payments and compare them to traditional principal and interest payments."
      icon={Wallet}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="loanAmount">Loan Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="loanAmount"
                  type="number"
                  className="pl-7"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="interestRate">Interest Rate (%)</Label>
              <Input
                id="interestRate"
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interestOnlyPeriod">Interest-Only Period</Label>
              <Select value={interestOnlyPeriod} onValueChange={setInterestOnlyPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 years</SelectItem>
                  <SelectItem value="5">5 years</SelectItem>
                  <SelectItem value="7">7 years</SelectItem>
                  <SelectItem value="10">10 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalLoanTerm">Total Loan Term</Label>
              <Select value={totalLoanTerm} onValueChange={setTotalLoanTerm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 years</SelectItem>
                  <SelectItem value="20">20 years</SelectItem>
                  <SelectItem value="30">30 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Payments
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Interest-Only Payment</p>
                <p className="text-3xl font-bold text-primary">${parseFloat(result.interestOnlyPayment).toLocaleString()}/mo</p>
                <p className="text-xs text-muted-foreground mt-1">For first {interestOnlyPeriod} years</p>
              </div>

              <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800">
                <p className="text-sm text-muted-foreground mb-1">After Interest-Only Period</p>
                <p className="text-2xl font-bold">${parseFloat(result.principalAndInterestPayment).toLocaleString()}/mo</p>
                <p className="text-xs text-muted-foreground mt-1">Principal + Interest payment</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Interest Paid</span>
                  <span className="font-bold">${parseFloat(result.totalInterest).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Paid</span>
                  <span className="font-bold">${parseFloat(result.totalPaid).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
