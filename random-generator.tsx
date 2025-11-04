import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Dices } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function RandomGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [count, setCount] = useState("1");
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const minNum = parseInt(min);
    const maxNum = parseInt(max);
    const numCount = parseInt(count);

    const generated: number[] = [];
    for (let i = 0; i < numCount; i++) {
      const random = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
      generated.push(random);
    }

    setResults(generated);
  };

  return (
    <CalculatorLayout
      title="Random Number Generator"
      description="Generate random numbers within your specified range."
      icon={Dices}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Generator Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="min">Minimum Value</Label>
                <Input
                  id="min"
                  type="number"
                  value={min}
                  onChange={(e) => setMin(e.target.value)}
                  data-testid="input-min"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max">Maximum Value</Label>
                <Input
                  id="max"
                  type="number"
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                  data-testid="input-max"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="count">How Many Numbers?</Label>
              <Input
                id="count"
                type="number"
                min="1"
                max="100"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                data-testid="input-count"
              />
              <p className="text-xs text-muted-foreground">Generate up to 100 numbers at once</p>
            </div>

            <Button onClick={generate} className="w-full" data-testid="button-generate">
              <Dices className="h-4 w-4 mr-2" />
              Generate Random Numbers
            </Button>
          </CardContent>
        </Card>

        {results.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Generated Numbers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20">
                <div className="flex flex-wrap gap-3 justify-center" data-testid="text-results">
                  {results.map((num, index) => (
                    <div
                      key={index}
                      className="w-16 h-16 rounded-lg bg-background border-2 border-primary flex items-center justify-center"
                    >
                      <span className="text-2xl font-bold font-mono text-primary">{num}</span>
                    </div>
                  ))}
                </div>
              </div>

              {results.length > 1 && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-sm text-muted-foreground">Total Generated</span>
                    <span className="font-semibold font-mono">{results.length}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-sm text-muted-foreground">Smallest</span>
                    <span className="font-semibold font-mono">{Math.min(...results)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-sm text-muted-foreground">Largest</span>
                    <span className="font-semibold font-mono">{Math.max(...results)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Average</span>
                    <span className="font-semibold font-mono">
                      {(results.reduce((a, b) => a + b, 0) / results.length).toFixed(1)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
