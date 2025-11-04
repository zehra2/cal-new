import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Percent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PercentageCalculator() {
  const [tab, setTab] = useState("basic");
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculateBasic = () => {
    const percent = parseFloat(value1);
    const number = parseFloat(value2);
    const result = (percent / 100) * number;
    setResult({ type: "basic", value: result.toFixed(2) });
  };

  const calculateIncrease = () => {
    const original = parseFloat(value1);
    const newValue = parseFloat(value2);
    const increase = ((newValue - original) / original) * 100;
    setResult({
      type: "increase",
      percentage: increase.toFixed(2),
      difference: (newValue - original).toFixed(2),
    });
  };

  const calculateOf = () => {
    const part = parseFloat(value1);
    const whole = parseFloat(value2);
    const percentage = (part / whole) * 100;
    setResult({ type: "of", percentage: percentage.toFixed(2) });
  };

  return (
    <CalculatorLayout
      title="Percentage Calculator"
      description="Calculate percentages, percentage increases, and find what percent one number is of another."
      icon={Percent}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Calculate</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic" data-testid="tab-basic">Basic</TabsTrigger>
                <TabsTrigger value="increase" data-testid="tab-increase">Change</TabsTrigger>
                <TabsTrigger value="of" data-testid="tab-of">What %</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="percent">What is</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="percent"
                      type="number"
                      placeholder="10"
                      value={value1}
                      onChange={(e) => setValue1(e.target.value)}
                      data-testid="input-value1"
                    />
                    <span className="text-muted-foreground">% of</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Input
                    type="number"
                    placeholder="100"
                    value={value2}
                    onChange={(e) => setValue2(e.target.value)}
                    data-testid="input-value2"
                  />
                </div>
                <Button onClick={calculateBasic} className="w-full" data-testid="button-calculate">
                  Calculate
                </Button>
              </TabsContent>

              <TabsContent value="increase" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="original">Original Value</Label>
                  <Input
                    id="original"
                    type="number"
                    value={value1}
                    onChange={(e) => setValue1(e.target.value)}
                    data-testid="input-value1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new">New Value</Label>
                  <Input
                    id="new"
                    type="number"
                    value={value2}
                    onChange={(e) => setValue2(e.target.value)}
                    data-testid="input-value2"
                  />
                </div>
                <Button onClick={calculateIncrease} className="w-full" data-testid="button-calculate">
                  Calculate Change
                </Button>
              </TabsContent>

              <TabsContent value="of" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Input
                    type="number"
                    placeholder="25"
                    value={value1}
                    onChange={(e) => setValue1(e.target.value)}
                    data-testid="input-value1"
                  />
                  <p className="text-sm text-muted-foreground text-center">is what percent of</p>
                </div>
                <div className="space-y-2">
                  <Input
                    type="number"
                    placeholder="100"
                    value={value2}
                    onChange={(e) => setValue2(e.target.value)}
                    data-testid="input-value2"
                  />
                </div>
                <Button onClick={calculateOf} className="w-full" data-testid="button-calculate">
                  Calculate
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {result.type === "basic" && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Answer</p>
                  <p className="text-4xl font-bold font-mono text-primary" data-testid="text-result">
                    {result.value}
                  </p>
                </div>
              )}

              {result.type === "increase" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Percentage Change</p>
                    <p className="text-3xl font-bold font-mono text-primary" data-testid="text-result">
                      {result.percentage}%
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Difference</span>
                      <span className="font-semibold font-mono">{result.difference}</span>
                    </div>
                  </div>
                </div>
              )}

              {result.type === "of" && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Percentage</p>
                  <p className="text-4xl font-bold font-mono text-primary" data-testid="text-result">
                    {result.percentage}%
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
