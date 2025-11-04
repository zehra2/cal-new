import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Dumbbell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function FFMICalculator() {
  const [weight, setWeight] = useState("180");
  const [height, setHeight] = useState("70");
  const [bodyFat, setBodyFat] = useState("15");
  const [unit, setUnit] = useState("imperial");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let weightKg = parseFloat(weight);
    let heightM = parseFloat(height);

    if (unit === "imperial") {
      weightKg = weightKg * 0.453592;
      heightM = (heightM * 2.54) / 100;
    } else {
      heightM = heightM / 100;
    }

    const bf = parseFloat(bodyFat);
    const fatMass = weightKg * (bf / 100);
    const leanMass = weightKg - fatMass;

    const ffmi = leanMass / (heightM * heightM);
    const normalizedFFMI = ffmi + 6.1 * (1.8 - heightM);

    let category;
    let interpretation;

    if (normalizedFFMI < 17) {
      category = "Below Average";
      interpretation = "Below average muscle mass. Consider strength training.";
    } else if (normalizedFFMI < 19) {
      category = "Average";
      interpretation = "Average muscle mass for general population.";
    } else if (normalizedFFMI < 22) {
      category = "Above Average";
      interpretation = "Above average muscle mass. Good fitness level.";
    } else if (normalizedFFMI < 25) {
      category = "Excellent";
      interpretation = "Excellent muscle mass. Advanced training level.";
    } else {
      category = "Exceptional";
      interpretation = "Exceptional muscle mass. Elite athlete level.";
    }

    setResult({
      ffmi: ffmi.toFixed(1),
      normalizedFFMI: normalizedFFMI.toFixed(1),
      leanMass: leanMass.toFixed(1),
      fatMass: fatMass.toFixed(1),
      category,
      interpretation,
    });
  };

  return (
    <CalculatorLayout
      title="FFMI Calculator"
      description="Calculate Fat-Free Mass Index to assess muscle mass and body composition for fitness tracking."
      icon={Dumbbell}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Body Measurements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="unit">Unit System</Label>
              <Select value={unit} onValueChange={setUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="imperial">Imperial (lbs/inches)</SelectItem>
                  <SelectItem value="metric">Metric (kg/cm)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight</Label>
              <div className="relative">
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  {unit === "imperial" ? "lbs" : "kg"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="height">Height</Label>
              <div className="relative">
                <Input
                  id="height"
                  type="number"
                  step="0.1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  {unit === "imperial" ? "inches" : "cm"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodyFat">Body Fat Percentage</Label>
              <div className="relative">
                <Input
                  id="bodyFat"
                  type="number"
                  step="0.1"
                  value={bodyFat}
                  onChange={(e) => setBodyFat(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Use a body fat calculator or scale to estimate
              </p>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate FFMI
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">Fat-Free Mass Index</p>
                <p className="text-4xl font-bold text-primary">{result.ffmi}</p>
                <p className="text-sm font-semibold mt-2">{result.category}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Normalized FFMI</span>
                  <span className="font-bold">{result.normalizedFFMI}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Lean Mass</span>
                  <span className="font-bold">{result.leanMass} kg</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Fat Mass</span>
                  <span className="font-bold">{result.fatMass} kg</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
                <p className="text-sm font-semibold mb-2">Interpretation:</p>
                <p className="text-sm text-muted-foreground">{result.interpretation}</p>
              </div>

              <div className="mt-4 p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">FFMI Ranges:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• 17-19: Average</li>
                  <li>• 19-22: Above Average</li>
                  <li>• 22-25: Excellent</li>
                  <li>• 25+: Exceptional (elite athletes)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
