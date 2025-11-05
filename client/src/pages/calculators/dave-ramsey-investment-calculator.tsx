import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function DaveRamseyInvestmentCalculator() {
  const [initialInvestment, setInitialInvestment] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [years, setYears] = useState("30");
  const [rateOfReturn, setRateOfReturn] = useState("12");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const initial = parseFloat(initialInvestment) || 0;
    const monthly = parseFloat(monthlyContribution);
    const time = parseFloat(years);
    const rate = parseFloat(rateOfReturn) / 100 / 12;

    const months = time * 12;
    
    const futureValueInitial = initial * Math.pow(1 + rate, months);
    
    const futureValueMonthly = monthly * ((Math.pow(1 + rate, months) - 1) / rate);
    
    const totalValue = futureValueInitial + futureValueMonthly;
    const totalContributed = initial + (monthly * months);
    const totalGrowth = totalValue - totalContributed;

    setResult({
      futureValue: totalValue.toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      totalGrowth: totalGrowth.toFixed(2),
      returnOnInvestment: ((totalGrowth / totalContributed) * 100).toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Dave Ramsey Investment Calculator"
      description="Calculate investment growth using Dave Ramsey's proven investment strategies and compound interest."
      icon={TrendingUp}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Investment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="initialInvestment">Initial Investment</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="initialInvestment"
                  type="number"
                  className="pl-7"
                  value={initialInvestment}
                  onChange={(e) => setInitialInvestment(e.target.value)}
                  data-testid="input-initial"
                  placeholder="0"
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
                  data-testid="input-monthly"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="years">Investment Period (years)</Label>
              <Input
                id="years"
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                data-testid="input-years"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rateOfReturn">Expected Rate of Return (%)</Label>
              <Input
                id="rateOfReturn"
                type="number"
                step="0.1"
                value={rateOfReturn}
                onChange={(e) => setRateOfReturn(e.target.value)}
                data-testid="input-rate"
              />
              <p className="text-xs text-muted-foreground">Dave Ramsey suggests 12% average return</p>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Investment Growth
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Investment Projection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Future Value</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-future">${result.futureValue}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Total Contributed</p>
                <p className="text-xl font-semibold" data-testid="text-contributed">${result.totalContributed}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Total Growth</p>
                <p className="text-2xl font-bold text-green-600" data-testid="text-growth">${result.totalGrowth}</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10">
                <p className="text-sm font-medium">Return on Investment</p>
                <p className="text-xl font-bold" data-testid="text-roi">{result.returnOnInvestment}%</p>
              </div>
              <p className="text-xs text-muted-foreground italic">
                "The best time to plant a tree was 20 years ago. The second best time is now." - Dave Ramsey
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
