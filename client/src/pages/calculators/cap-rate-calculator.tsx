import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function CapRateCalculator() {
  const [annualIncome, setAnnualIncome] = useState("120000");
  const [propertyValue, setPropertyValue] = useState("1500000");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const income = parseFloat(annualIncome);
    const value = parseFloat(propertyValue);

    if (value === 0) {
      setResult({ error: "Property value cannot be zero" });
      return;
    }

    const capRate = (income / value) * 100;
    const monthlyIncome = income / 12;

    setResult({
      capRate: capRate.toFixed(2),
      monthlyIncome: monthlyIncome.toFixed(2),
      annualIncome: income.toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Cap Rate Calculator"
      description="Calculate the capitalization rate for real estate investments to evaluate property profitability and potential ROI."
      icon={Building2}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Property Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="annualIncome">Annual Net Operating Income (NOI)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="annualIncome"
                  type="number"
                  className="pl-7"
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Annual rental income minus operating expenses
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="propertyValue">Property Value / Purchase Price</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="propertyValue"
                  type="number"
                  className="pl-7"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Cap Rate
            </Button>
          </CardContent>
        </Card>

        {result && !result.error && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Capitalization Rate</p>
                <p className="text-3xl font-bold text-primary">{result.capRate}%</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Monthly Income</span>
                  <span className="font-bold">${parseFloat(result.monthlyIncome).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Annual Income</span>
                  <span className="font-bold">${parseFloat(result.annualIncome).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Understanding Cap Rate:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• 4-10% is typical for most markets</li>
                  <li>• Higher cap rate = higher return, higher risk</li>
                  <li>• Lower cap rate = lower return, lower risk</li>
                  <li>• Compare to similar properties in the area</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {result && result.error && (
          <Card>
            <CardHeader>
              <CardTitle>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{result.error}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
