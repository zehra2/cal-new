import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Hammer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function StairCalculator() {
  const [totalRise, setTotalRise] = useState("");
  const [totalRun, setTotalRun] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const rise = parseFloat(totalRise);
    const run = parseFloat(totalRun);

    const idealRise = 7.5;
    const idealRun = 10;

    const numRisers = Math.round(rise / idealRise);
    const actualRise = rise / numRisers;
    const numTreads = numRisers - 1;
    const actualRun = run / numTreads;

    const stringerLength = Math.sqrt(Math.pow(rise, 2) + Math.pow(run, 2));

    setResult({
      numberOfRisers: numRisers,
      numberOfTreads: numTreads,
      riseHeight: actualRise.toFixed(2),
      treadDepth: actualRun.toFixed(2),
      stringerLength: stringerLength.toFixed(2),
      angle: (Math.atan(rise / run) * (180 / Math.PI)).toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Stair Calculator"
      description="Calculate stair dimensions, rise, run, and stringer length for construction projects."
      icon={Hammer}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stair Measurements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="totalRise">Total Rise (inches)</Label>
              <Input
                id="totalRise"
                type="number"
                value={totalRise}
                onChange={(e) => setTotalRise(e.target.value)}
                data-testid="input-rise"
                placeholder="e.g., 120"
              />
              <p className="text-xs text-muted-foreground">Vertical height from floor to floor</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalRun">Total Run (inches)</Label>
              <Input
                id="totalRun"
                type="number"
                value={totalRun}
                onChange={(e) => setTotalRun(e.target.value)}
                data-testid="input-run"
                placeholder="e.g., 140"
              />
              <p className="text-xs text-muted-foreground">Horizontal depth of staircase</p>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Stair Dimensions
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Stair Specifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Number of Risers</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-risers">{result.numberOfRisers}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Number of Treads</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-treads">{result.numberOfTreads}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">Rise Height</p>
                <p className="text-xl font-semibold" data-testid="text-rise-height">{result.riseHeight} inches</p>
              </div>
              <div>
                <p className="text-sm font-medium">Tread Depth</p>
                <p className="text-xl font-semibold" data-testid="text-tread-depth">{result.treadDepth} inches</p>
              </div>
              <div>
                <p className="text-sm font-medium">Stringer Length</p>
                <p className="text-xl font-semibold" data-testid="text-stringer">{result.stringerLength} inches</p>
              </div>
              <div>
                <p className="text-sm font-medium">Stair Angle</p>
                <p className="text-xl font-semibold" data-testid="text-angle">{result.angle}°</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
