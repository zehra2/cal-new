import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BMICalculator() {
  const [unit, setUnit] = useState("imperial");
  const [weight, setWeight] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [result, setResult] = useState<any>(null);

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "text-blue-600 dark:text-blue-400" };
    if (bmi < 25) return { category: "Normal weight", color: "text-green-600 dark:text-green-400" };
    if (bmi < 30) return { category: "Overweight", color: "text-yellow-600 dark:text-yellow-400" };
    return { category: "Obese", color: "text-red-600 dark:text-red-400" };
  };

  const calculate = () => {
    let bmi: number;
    let weightKg: number;
    let heightM: number;

    if (unit === "imperial") {
      const totalInches = parseFloat(heightFt) * 12 + parseFloat(heightIn || "0");
      const weightLbs = parseFloat(weight);
      bmi = (weightLbs / (totalInches * totalInches)) * 703;
      weightKg = weightLbs * 0.453592;
      heightM = totalInches * 0.0254;
    } else {
      weightKg = parseFloat(weight);
      heightM = parseFloat(heightCm) / 100;
      bmi = weightKg / (heightM * heightM);
    }

    const { category, color } = getBMICategory(bmi);
    const healthyWeightMin = 18.5 * heightM * heightM;
    const healthyWeightMax = 24.9 * heightM * heightM;

    setResult({
      bmi: bmi.toFixed(1),
      category,
      color,
      healthyWeightMin: unit === "imperial" 
        ? (healthyWeightMin * 2.20462).toFixed(1)
        : healthyWeightMin.toFixed(1),
      healthyWeightMax: unit === "imperial"
        ? (healthyWeightMax * 2.20462).toFixed(1)
        : healthyWeightMax.toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="BMI Calculator"
      description="Calculate your Body Mass Index and find out if you're at a healthy weight."
      icon={Scale}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Measurements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={unit} onValueChange={setUnit}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="imperial" data-testid="tab-imperial">Imperial</TabsTrigger>
                <TabsTrigger value="metric" data-testid="tab-metric">Metric</TabsTrigger>
              </TabsList>

              <TabsContent value="imperial" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="weight-lbs">Weight (lbs)</Label>
                  <Input
                    id="weight-lbs"
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    data-testid="input-weight"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height-ft">Height (ft)</Label>
                    <Input
                      id="height-ft"
                      type="number"
                      value={heightFt}
                      onChange={(e) => setHeightFt(e.target.value)}
                      data-testid="input-height-ft"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height-in">Height (in)</Label>
                    <Input
                      id="height-in"
                      type="number"
                      value={heightIn}
                      onChange={(e) => setHeightIn(e.target.value)}
                      data-testid="input-height-in"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="metric" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="weight-kg">Weight (kg)</Label>
                  <Input
                    id="weight-kg"
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    data-testid="input-weight"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height-cm">Height (cm)</Label>
                  <Input
                    id="height-cm"
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    data-testid="input-height-cm"
                  />
                </div>
              </TabsContent>
            </Tabs>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate BMI
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Your BMI</p>
                <p className="text-4xl font-bold font-mono text-primary mb-2" data-testid="text-bmi">
                  {result.bmi}
                </p>
                <p className={`text-lg font-semibold ${result.color}`} data-testid="text-category">
                  {result.category}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm font-semibold mb-2">Healthy Weight Range</p>
                <p className="text-sm text-muted-foreground">
                  For your height, a healthy weight is between{" "}
                  <span className="font-semibold text-foreground">
                    {result.healthyWeightMin} - {result.healthyWeightMax}
                  </span>{" "}
                  {unit === "imperial" ? "lbs" : "kg"}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <p className="font-semibold">BMI Categories:</p>
                <div className="space-y-1 text-muted-foreground">
                  <p>• Underweight: BMI less than 18.5</p>
                  <p>• Normal weight: BMI 18.5 - 24.9</p>
                  <p>• Overweight: BMI 25 - 29.9</p>
                  <p>• Obese: BMI 30 or greater</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
