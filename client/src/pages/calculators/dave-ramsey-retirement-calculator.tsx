import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { PiggyBank } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function DaveRamseyRetirementCalculator() {
  const [currentAge, setCurrentAge] = useState("30");
  const [retirementAge, setRetirementAge] = useState("65");
  const [monthlyInvestment, setMonthlyInvestment] = useState("500");
  const [currentSavings, setCurrentSavings] = useState("25000");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const age = parseInt(currentAge);
    const retire = parseInt(retirementAge);
    const monthly = parseFloat(monthlyInvestment);
    const current = parseFloat(currentSavings);

    const yearsToRetirement = retire - age;
    const monthsToRetirement = yearsToRetirement * 12;

    const annualReturn = 0.11;
    const monthlyReturn = annualReturn / 12;

    const futureValueCurrent = current * Math.pow(1 + monthlyReturn, monthsToRetirement);
    const futureValueMonthly = monthly * ((Math.pow(1 + monthlyReturn, monthsToRetirement) - 1) / monthlyReturn);
    const totalAtRetirement = futureValueCurrent + futureValueMonthly;

    const withdrawalRate = 0.04;
    const annualIncome = totalAtRetirement * withdrawalRate;
    const monthlyIncome = annualIncome / 12;

    const totalContributed = (monthly * monthsToRetirement) + current;
    const totalGrowth = totalAtRetirement - totalContributed;

    setResult({
      totalAtRetirement: totalAtRetirement.toFixed(0),
      monthlyIncome: monthlyIncome.toFixed(0),
      annualIncome: annualIncome.toFixed(0),
      totalContributed: totalContributed.toFixed(0),
      totalGrowth: totalGrowth.toFixed(0),
      yearsToRetirement,
    });
  };

  return (
    <CalculatorLayout
      title="Dave Ramsey Retirement Calculator"
      description="Plan your retirement using Dave Ramsey's proven methods and investment principles for financial peace."
      icon={PiggyBank}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Retirement Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentAge">Current Age</Label>
              <Input
                id="currentAge"
                type="number"
                value={currentAge}
                onChange={(e) => setCurrentAge(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="retirementAge">Retirement Age</Label>
              <Input
                id="retirementAge"
                type="number"
                value={retirementAge}
                onChange={(e) => setRetirementAge(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthlyInvestment">Monthly Investment</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="monthlyInvestment"
                  type="number"
                  className="pl-7"
                  value={monthlyInvestment}
                  onChange={(e) => setMonthlyInvestment(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">Dave recommends 15% of income</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentSavings">Current Retirement Savings</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="currentSavings"
                  type="number"
                  className="pl-7"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Retirement
            </Button>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Assumptions:</h4>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• 11% average annual return (Dave's recommendation)</li>
                <li>• 4% safe withdrawal rate in retirement</li>
                <li>• Growth mutual funds investment strategy</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your Retirement Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">At Retirement</p>
                <p className="text-4xl font-bold text-primary">${parseFloat(result.totalAtRetirement).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2">In {result.yearsToRetirement} years</p>
              </div>

              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
                <p className="text-sm text-muted-foreground mb-1">Monthly Retirement Income</p>
                <p className="text-3xl font-bold">${parseFloat(result.monthlyIncome).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  ${parseFloat(result.annualIncome).toLocaleString()} per year
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Contributed</span>
                  <span className="font-bold">${parseFloat(result.totalContributed).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Investment Growth</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    +${parseFloat(result.totalGrowth).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Dave Ramsey's Baby Steps:</h4>
                <ol className="text-xs space-y-1 text-muted-foreground list-decimal list-inside">
                  <li>Save $1,000 emergency fund</li>
                  <li>Pay off all debt (except mortgage)</li>
                  <li>Build 3-6 month emergency fund</li>
                  <li>Invest 15% for retirement</li>
                  <li>Save for kids' college</li>
                  <li>Pay off home early</li>
                  <li>Build wealth & give</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
