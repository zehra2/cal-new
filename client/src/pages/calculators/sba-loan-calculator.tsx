import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Banknote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SBALoanCalculator() {
  const [loanAmount, setLoanAmount] = useState("350000");
  const [interestRate, setInterestRate] = useState("6.5");
  const [loanTerm, setLoanTerm] = useState("10");
  const [guaranteeFee, setGuaranteeFee] = useState("3.5");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const years = parseInt(loanTerm);
    const feePercent = parseFloat(guaranteeFee);

    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;

    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;
    const sbaGuaranteeFee = principal * (feePercent / 100);
    const totalCost = totalPayment + sbaGuaranteeFee;

    setResult({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      sbaGuaranteeFee: sbaGuaranteeFee.toFixed(2),
      totalCost: totalCost.toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="SBA Loan Calculator"
      description="Calculate Small Business Administration loan payments, fees, and total costs for your business financing needs."
      icon={Banknote}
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
              <Label htmlFor="loanTerm">Loan Term</Label>
              <Select value={loanTerm} onValueChange={setLoanTerm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 years</SelectItem>
                  <SelectItem value="7">7 years</SelectItem>
                  <SelectItem value="10">10 years</SelectItem>
                  <SelectItem value="25">25 years (Real Estate)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="guaranteeFee">SBA Guarantee Fee (%)</Label>
              <Input
                id="guaranteeFee"
                type="number"
                step="0.1"
                value={guaranteeFee}
                onChange={(e) => setGuaranteeFee(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Typically 2-3.5% based on loan amount and term
              </p>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate SBA Loan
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
                <p className="text-sm text-muted-foreground mb-1">Monthly Payment</p>
                <p className="text-3xl font-bold text-primary">${parseFloat(result.monthlyPayment).toLocaleString()}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">SBA Guarantee Fee</span>
                  <span className="font-bold">${parseFloat(result.sbaGuaranteeFee).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Interest</span>
                  <span className="font-bold">${parseFloat(result.totalInterest).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Loan Cost</span>
                  <span className="font-bold">${parseFloat(result.totalCost).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">SBA Loan Benefits:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Lower down payment requirements</li>
                  <li>• Longer repayment terms</li>
                  <li>• Competitive interest rates</li>
                  <li>• Government-backed guarantee</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
