import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Receipt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercent, setTipPercent] = useState("15");
  const [numPeople, setNumPeople] = useState("1");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercent);
    const people = parseInt(numPeople);

    const tipAmount = (bill * tip) / 100;
    const total = bill + tipAmount;
    const perPerson = total / people;
    const tipPerPerson = tipAmount / people;

    setResult({
      tipAmount: tipAmount.toFixed(2),
      total: total.toFixed(2),
      perPerson: perPerson.toFixed(2),
      tipPerPerson: tipPerPerson.toFixed(2),
    });
  };

  const quickTip = (percent: number) => {
    setTipPercent(percent.toString());
  };

  return (
    <CalculatorLayout
      title="Tip Calculator"
      description="Calculate tips and split bills easily among multiple people."
      icon={Receipt}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Bill Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="billAmount">Bill Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="billAmount"
                  type="number"
                  className="pl-7"
                  value={billAmount}
                  onChange={(e) => setBillAmount(e.target.value)}
                  data-testid="input-bill-amount"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipPercent">Tip Percentage (%)</Label>
              <Input
                id="tipPercent"
                type="number"
                value={tipPercent}
                onChange={(e) => setTipPercent(e.target.value)}
                data-testid="input-tip-percent"
              />
              <div className="flex gap-2 mt-2">
                {[10, 15, 18, 20].map((percent) => (
                  <Button
                    key={percent}
                    variant="outline"
                    size="sm"
                    onClick={() => quickTip(percent)}
                    data-testid={`button-tip-${percent}`}
                  >
                    {percent}%
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="numPeople">Number of People</Label>
              <Input
                id="numPeople"
                type="number"
                min="1"
                value={numPeople}
                onChange={(e) => setNumPeople(e.target.value)}
                data-testid="input-num-people"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Tip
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
                  ${result.total}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Tip Amount</span>
                  <span className="font-semibold font-mono">${result.tipAmount}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Per Person</span>
                  <span className="font-semibold font-mono">${result.perPerson}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Tip Per Person</span>
                  <span className="font-semibold font-mono">${result.tipPerPerson}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
