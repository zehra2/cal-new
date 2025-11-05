import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function TerminusCalculator() {
  const [startPoint, setStartPoint] = useState("");
  const [distance, setDistance] = useState("");
  const [angle, setAngle] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const start = parseFloat(startPoint);
    const dist = parseFloat(distance);
    const ang = parseFloat(angle);

    const radians = (ang * Math.PI) / 180;
    const xComponent = dist * Math.cos(radians);
    const yComponent = dist * Math.sin(radians);
    const terminus = start + dist;

    setResult({
      terminusPoint: terminus.toFixed(2),
      xComponent: xComponent.toFixed(2),
      yComponent: yComponent.toFixed(2),
      cartesian: `(${xComponent.toFixed(2)}, ${yComponent.toFixed(2)})`,
    });
  };

  return (
    <CalculatorLayout
      title="Terminus Calculator"
      description="Calculate terminus points, endpoints, and terminal values for mathematical applications."
      icon={MapPin}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Terminus Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="startPoint">Start Point</Label>
              <Input
                id="startPoint"
                type="number"
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                data-testid="input-start"
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="distance">Distance</Label>
              <Input
                id="distance"
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                data-testid="input-distance"
                placeholder="100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="angle">Angle (degrees)</Label>
              <Input
                id="angle"
                type="number"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
                data-testid="input-angle"
                placeholder="45"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Terminus
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Terminus Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Terminus Point</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-terminus">{result.terminusPoint}</p>
              </div>
              <div>
                <p className="text-sm font-medium">X Component</p>
                <p className="text-xl font-semibold" data-testid="text-x">{result.xComponent}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Y Component</p>
                <p className="text-xl font-semibold" data-testid="text-y">{result.yComponent}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Cartesian Coordinates</p>
                <p className="text-xl font-semibold" data-testid="text-cartesian">{result.cartesian}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
