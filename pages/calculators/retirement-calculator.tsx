import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { PiggyBank } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState("30");
  const [retirementAge, setRetirementAge] = useState("65");
  const [currentSavings, setCurrentSavings] = useState("50000");
  const [monthlyContribution, setMonthlyContribution] = useState("500");
  const [returnRate, setReturnRate] = useState("7");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const yearsToRetirement = parseInt(retirementAge) - parseInt(currentAge);
    const monthsToRetirement = yearsToRetirement * 12;
    const monthlyRate = parseFloat(returnRate) / 100 / 12;
    const current = parseFloat(currentSavings);
    const monthly = parseFloat(monthlyContribution);

    const futureValueCurrent = current * Math.pow(1 + monthlyRate, monthsToRetirement);

    const futureValueContributions =
      monthly * ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);

    const totalSavings = futureValueCurrent + futureValueContributions;
    const totalContributions = current + monthly * monthsToRetirement;

    setResult({
      totalSavings: totalSavings.toFixed(2),
      totalContributions: totalContributions.toFixed(2),
      earnings: (totalSavings - totalContributions).toFixed(2),
      yearsToRetirement,
    });
  };

  return (
    <CalculatorLayout
      title="Retirement Calculator"
      description="Estimate how much you'll have saved by retirement and plan accordingly."
      icon={PiggyBank}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Retirement Planning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentAge">Current Age</Label>
                <Input
                  id="currentAge"
                  type="number"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(e.target.value)}
                  data-testid="input-current-age"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="retirementAge">Retirement Age</Label>
                <Input
                  id="retirementAge"
                  type="number"
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(e.target.value)}
                  data-testid="input-retirement-age"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentSavings">Current Savings</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="currentSavings"
                  type="number"
                  className="pl-7"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(e.target.value)}
                  data-testid="input-current-savings"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthlyContribution">Monthly Contribution</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="monthlyContribution"
                  type="number"
                  className="pl-7"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(e.target.value)}
                  data-testid="input-monthly-contribution"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="returnRate">Expected Annual Return (%)</Label>
              <Input
                id="returnRate"
                type="number"
                step="0.1"
                value={returnRate}
                onChange={(e) => setReturnRate(e.target.value)}
                data-testid="input-return-rate"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Retirement
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Retirement Projection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Total at Retirement</p>
                <p className="text-3xl font-bold font-mono text-primary" data-testid="text-total">
                  ${result.totalSavings}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Years Until Retirement</span>
                  <span className="font-semibold">{result.yearsToRetirement} years</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Total Contributions</span>
                  <span className="font-semibold font-mono">${result.totalContributions}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Investment Earnings</span>
                  <span className="font-semibold font-mono text-green-600 dark:text-green-400">
                    ${result.earnings}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
