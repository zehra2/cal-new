import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("5");
  const [time, setTime] = useState("10");
  const [compoundFrequency, setCompoundFrequency] = useState("12");
  const [interestType, setInterestType] = useState("compound");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);

    let totalAmount: number;
    let interest: number;

    if (interestType === "simple") {
      interest = p * r * t;
      totalAmount = p + interest;
    } else {
      const n = parseInt(compoundFrequency);
      totalAmount = p * Math.pow(1 + r / n, n * t);
      interest = totalAmount - p;
    }

    setResult({
      totalAmount: totalAmount.toFixed(2),
      interest: interest.toFixed(2),
      principal: p.toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Interest Calculator"
      description="Calculate simple or compound interest on your savings and investments."
      icon={TrendingUp}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Investment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={interestType} onValueChange={setInterestType}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="compound" data-testid="tab-compound">Compound</TabsTrigger>
                <TabsTrigger value="simple" data-testid="tab-simple">Simple</TabsTrigger>
              </TabsList>

              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="principal">Principal Amount</Label>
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
                  <Label htmlFor="rate">Annual Interest Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    step="0.1"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    data-testid="input-rate"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Time Period (years)</Label>
                  <Input
                    id="time"
                    type="number"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    data-testid="input-time"
                  />
                </div>

                {interestType === "compound" && (
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Compound Frequency</Label>
                    <Input
                      id="frequency"
                      type="number"
                      value={compoundFrequency}
                      onChange={(e) => setCompoundFrequency(e.target.value)}
                      placeholder="12 for monthly"
                      data-testid="input-frequency"
                    />
                    <p className="text-xs text-muted-foreground">
                      1 = Annually, 4 = Quarterly, 12 = Monthly, 365 = Daily
                    </p>
                  </div>
                )}
              </div>
            </Tabs>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Interest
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
                <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                <p className="text-3xl font-bold font-mono text-primary" data-testid="text-total">
                  ${result.totalAmount}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Principal</span>
                  <span className="font-semibold font-mono">${result.principal}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Interest Earned</span>
                  <span className="font-semibold font-mono text-green-600 dark:text-green-400">
                    ${result.interest}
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
