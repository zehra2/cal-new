import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function TimeAndHalfCalculator() {
  const [hourlyRate, setHourlyRate] = useState("20");
  const [regularHours, setRegularHours] = useState("40");
  const [overtimeHours, setOvertimeHours] = useState("10");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const rate = parseFloat(hourlyRate);
    const regular = parseFloat(regularHours);
    const overtime = parseFloat(overtimeHours);

    const overtimeRate = rate * 1.5;
    const regularPay = regular * rate;
    const overtimePay = overtime * overtimeRate;
    const totalPay = regularPay + overtimePay;

    setResult({
      overtimeRate: overtimeRate.toFixed(2),
      regularPay: regularPay.toFixed(2),
      overtimePay: overtimePay.toFixed(2),
      totalPay: totalPay.toFixed(2),
      totalHours: (regular + overtime).toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Time and a Half Calculator"
      description="Calculate overtime pay at time and a half rate for hourly employees and workers."
      icon={Clock}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pay Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Regular Hourly Rate</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="hourlyRate"
                  type="number"
                  step="0.01"
                  className="pl-7"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="regularHours">Regular Hours Worked</Label>
              <Input
                id="regularHours"
                type="number"
                step="0.5"
                value={regularHours}
                onChange={(e) => setRegularHours(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Typically up to 40 hours per week
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="overtimeHours">Overtime Hours</Label>
              <Input
                id="overtimeHours"
                type="number"
                step="0.5"
                value={overtimeHours}
                onChange={(e) => setOvertimeHours(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Hours worked beyond 40 hours per week
              </p>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Pay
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
                <p className="text-sm text-muted-foreground mb-1">Total Pay</p>
                <p className="text-3xl font-bold text-primary">${parseFloat(result.totalPay).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">{result.totalHours} hours total</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Overtime Rate</span>
                  <span className="font-bold">${result.overtimeRate}/hr</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Regular Pay</span>
                  <span className="font-bold">${parseFloat(result.regularPay).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Overtime Pay</span>
                  <span className="font-bold">${parseFloat(result.overtimePay).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Overtime Pay Rules:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Federal law requires 1.5x for hours over 40/week</li>
                  <li>• Some states have daily overtime rules</li>
                  <li>• Double time may apply for holidays/Sundays</li>
                  <li>• Check local labor laws for specifics</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
