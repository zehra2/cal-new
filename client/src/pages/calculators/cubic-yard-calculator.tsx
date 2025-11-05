import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Ruler } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CubicYardCalculator() {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [depth, setDepth] = useState("");
  const [unit, setUnit] = useState("feet");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let l = parseFloat(length);
    let w = parseFloat(width);
    let d = parseFloat(depth);

    if (unit === "inches") {
      l = l / 12;
      w = w / 12;
      d = d / 12;
    }

    const cubicFeet = l * w * d;
    const cubicYards = cubicFeet / 27;

    setResult({
      cubicFeet: cubicFeet.toFixed(2),
      cubicYards: cubicYards.toFixed(2),
      cubicMeters: (cubicYards * 0.764555).toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Cubic Yard Calculator"
      description="Calculate cubic yards for concrete, soil, mulch, and construction materials."
      icon={Ruler}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="unit">Unit</Label>
              <Select value={unit} onValueChange={setUnit}>
                <SelectTrigger data-testid="select-unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="feet">Feet</SelectItem>
                  <SelectItem value="inches">Inches</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="length">Length ({unit})</Label>
              <Input
                id="length"
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                data-testid="input-length"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="width">Width ({unit})</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                data-testid="input-width"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="depth">Depth/Height ({unit})</Label>
              <Input
                id="depth"
                type="number"
                value={depth}
                onChange={(e) => setDepth(e.target.value)}
                data-testid="input-depth"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Volume
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Cubic Yards</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-cubic-yards">{result.cubicYards} yd³</p>
              </div>
              <div>
                <p className="text-sm font-medium">Cubic Feet</p>
                <p className="text-xl font-semibold" data-testid="text-cubic-feet">{result.cubicFeet} ft³</p>
              </div>
              <div>
                <p className="text-sm font-medium">Cubic Meters</p>
                <p className="text-xl font-semibold" data-testid="text-cubic-meters">{result.cubicMeters} m³</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
