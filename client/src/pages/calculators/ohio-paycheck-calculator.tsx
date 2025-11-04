import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Receipt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function OhioPaycheckCalculator() {
  const [grossPay, setGrossPay] = useState("4000");
  const [payFrequency, setPayFrequency] = useState("monthly");
  const [filingStatus, setFilingStatus] = useState("single");
  const [allowances, setAllowances] = useState("1");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const gross = parseFloat(grossPay);
    const annualGross = payFrequency === "monthly" ? gross * 12 : 
                        payFrequency === "biweekly" ? gross * 26 :
                        payFrequency === "weekly" ? gross * 52 : gross;

    const socialSecurity = gross * 0.062;
    const medicare = gross * 0.0145;
    
    const federalRate = annualGross > 100000 ? 0.22 :
                        annualGross > 50000 ? 0.12 : 0.10;
    const federalTax = gross * federalRate;
    
    const ohioStateRate = annualGross > 110650 ? 0.03990 :
                          annualGross > 88450 ? 0.03688 :
                          annualGross > 44250 ? 0.02969 : 0.00;
    const ohioStateTax = gross * ohioStateRate;

    const totalDeductions = socialSecurity + medicare + federalTax + ohioStateTax;
    const netPay = gross - totalDeductions;

    setResult({
      grossPay: gross.toFixed(2),
      socialSecurity: socialSecurity.toFixed(2),
      medicare: medicare.toFixed(2),
      federalTax: federalTax.toFixed(2),
      ohioStateTax: ohioStateTax.toFixed(2),
      totalDeductions: totalDeductions.toFixed(2),
      netPay: netPay.toFixed(2),
      takeHomePercentage: ((netPay / gross) * 100).toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Ohio Paycheck Calculator"
      description="Calculate Ohio state paycheck withholdings, federal taxes, and take-home pay for employees."
      icon={Receipt}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Paycheck Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="grossPay">Gross Pay</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="grossPay"
                  type="number"
                  className="pl-7"
                  value={grossPay}
                  onChange={(e) => setGrossPay(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payFrequency">Pay Frequency</Label>
              <Select value={payFrequency} onValueChange={setPayFrequency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filingStatus">Filing Status</Label>
              <Select value={filingStatus} onValueChange={setFilingStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married Filing Jointly</SelectItem>
                  <SelectItem value="head">Head of Household</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="allowances">W-4 Allowances</Label>
              <Input
                id="allowances"
                type="number"
                value={allowances}
                onChange={(e) => setAllowances(e.target.value)}
              />
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Paycheck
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
                <p className="text-sm text-muted-foreground mb-1">Net Pay (Take Home)</p>
                <p className="text-3xl font-bold text-primary">${parseFloat(result.netPay).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">{result.takeHomePercentage}% of gross pay</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Deductions:</h4>
                
                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="text-sm">Federal Tax</span>
                  <span className="font-medium">${parseFloat(result.federalTax).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="text-sm">Ohio State Tax</span>
                  <span className="font-medium">${parseFloat(result.ohioStateTax).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="text-sm">Social Security</span>
                  <span className="font-medium">${parseFloat(result.socialSecurity).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="text-sm">Medicare</span>
                  <span className="font-medium">${parseFloat(result.medicare).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-2 rounded-lg bg-primary/5 border border-primary/20 font-semibold">
                  <span className="text-sm">Total Deductions</span>
                  <span>${parseFloat(result.totalDeductions).toLocaleString()}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                * This calculator provides estimates. Actual withholdings may vary based on additional factors.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
