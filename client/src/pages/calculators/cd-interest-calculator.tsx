import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Landmark } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CDInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("");
  const [compounding, setCompounding] = useState("monthly");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(term);

    const compoundingPeriods: Record<string, number> = {
      daily: 365,
      monthly: 12,
      quarterly: 4,
      annually: 1,
    };

    const n = compoundingPeriods[compounding];
    const amount = p * Math.pow(1 + r / n, n * t);
    const interest = amount - p;

    setResult({
      finalAmount: amount.toFixed(2),
      totalInterest: interest.toFixed(2),
      apy: ((Math.pow(1 + r / n, n) - 1) * 100).toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="CD Interest Calculator"
      description="Calculate certificate of deposit interest earnings and compare different CD rates."
      icon={Landmark}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>CD Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="principal">Initial Deposit</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="principal"
                  type="number"
                  className="pl-7"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  data-testid="input-principal"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Interest Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                data-testid="input-rate"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="term">Term (years)</Label>
              <Input
                id="term"
                type="number"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                data-testid="input-term"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="compounding">Compounding Frequency</Label>
              <Select value={compounding} onValueChange={setCompounding}>
                <SelectTrigger data-testid="select-compounding">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Returns
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>CD Returns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Final Amount</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-final-amount">${result.finalAmount}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Total Interest Earned</p>
                <p className="text-xl font-semibold text-green-600" data-testid="text-interest">${result.totalInterest}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Annual Percentage Yield (APY)</p>
                <p className="text-xl font-semibold" data-testid="text-apy">{result.apy}%</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
