import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function FreelanceRateCalculator() {
  const [desiredSalary, setDesiredSalary] = useState("");
  const [billableHours, setBillableHours] = useState("1600");
  const [expenses, setExpenses] = useState("");
  const [profitMargin, setProfitMargin] = useState("20");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const salary = parseFloat(desiredSalary);
    const hours = parseFloat(billableHours);
    const exp = parseFloat(expenses) || 0;
    const margin = parseFloat(profitMargin) / 100;

    const totalCost = salary + exp;
    const withProfit = totalCost / (1 - margin);
    const hourlyRate = withProfit / hours;
    const dailyRate = hourlyRate * 8;
    const weeklyRate = hourlyRate * 40;

    setResult({
      hourlyRate: hourlyRate.toFixed(2),
      dailyRate: dailyRate.toFixed(2),
      weeklyRate: weeklyRate.toFixed(2),
      monthlyRate: (hourlyRate * (hours / 12)).toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Freelance Rate Calculator"
      description="Calculate your freelance hourly or project rates based on expenses and desired income."
      icon={Briefcase}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="desiredSalary">Desired Annual Salary</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="desiredSalary"
                  type="number"
                  className="pl-7"
                  value={desiredSalary}
                  onChange={(e) => setDesiredSalary(e.target.value)}
                  data-testid="input-salary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="billableHours">Billable Hours per Year</Label>
              <Input
                id="billableHours"
                type="number"
                value={billableHours}
                onChange={(e) => setBillableHours(e.target.value)}
                data-testid="input-hours"
              />
              <p className="text-xs text-muted-foreground">Typical: 1600-1800 hours/year</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="expenses">Annual Business Expenses</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="expenses"
                  type="number"
                  className="pl-7"
                  value={expenses}
                  onChange={(e) => setExpenses(e.target.value)}
                  data-testid="input-expenses"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profitMargin">Profit Margin (%)</Label>
              <Input
                id="profitMargin"
                type="number"
                value={profitMargin}
                onChange={(e) => setProfitMargin(e.target.value)}
                data-testid="input-margin"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Rates
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your Freelance Rates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Hourly Rate</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-hourly">${result.hourlyRate}/hr</p>
              </div>
              <div>
                <p className="text-sm font-medium">Daily Rate (8 hours)</p>
                <p className="text-xl font-semibold" data-testid="text-daily">${result.dailyRate}/day</p>
              </div>
              <div>
                <p className="text-sm font-medium">Weekly Rate (40 hours)</p>
                <p className="text-xl font-semibold" data-testid="text-weekly">${result.weeklyRate}/week</p>
              </div>
              <div>
                <p className="text-sm font-medium">Monthly Rate</p>
                <p className="text-xl font-semibold" data-testid="text-monthly">${result.monthlyRate}/month</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
