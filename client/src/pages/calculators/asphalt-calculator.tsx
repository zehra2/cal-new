import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Construction } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AsphaltCalculator() {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [thickness, setThickness] = useState("3");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    const t = parseFloat(thickness);

    const area = l * w;
    const volumeCubicFeet = (l * w * (t / 12));
    const volumeCubicYards = volumeCubicFeet / 27;
    const tons = volumeCubicYards * 2.25;

    setResult({
      area: area.toFixed(2),
      cubicYards: volumeCubicYards.toFixed(2),
      tons: tons.toFixed(2),
      cost: (tons * 100).toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Asphalt Calculator"
      description="Calculate asphalt quantities needed for paving projects including driveways and parking lots."
      icon={Construction}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Project Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="length">Length (feet)</Label>
              <Input
                id="length"
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                data-testid="input-length"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="width">Width (feet)</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                data-testid="input-width"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thickness">Thickness (inches)</Label>
              <Input
                id="thickness"
                type="number"
                value={thickness}
                onChange={(e) => setThickness(e.target.value)}
                data-testid="input-thickness"
              />
              <p className="text-xs text-muted-foreground">Typical: 2-4 inches for driveways, 3-6 for parking lots</p>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Asphalt Needed
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Asphalt Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Area</p>
                <p className="text-2xl font-bold text-primary" data-testid="text-area">{result.area} sq ft</p>
              </div>
              <div>
                <p className="text-sm font-medium">Volume</p>
                <p className="text-xl font-semibold" data-testid="text-volume">{result.cubicYards} cubic yards</p>
              </div>
              <div>
                <p className="text-sm font-medium">Asphalt Needed</p>
                <p className="text-3xl font-bold text-green-600" data-testid="text-tons">{result.tons} tons</p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-sm font-medium">Estimated Cost</p>
                <p className="text-xl font-semibold" data-testid="text-cost">${result.cost}</p>
                <p className="text-xs text-muted-foreground mt-1">Based on $100/ton average</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
