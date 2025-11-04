import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BodyFatCalculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("30");
  const [weight, setWeight] = useState("180");
  const [height, setHeight] = useState("70");
  const [neck, setNeck] = useState("15");
  const [waist, setWaist] = useState("32");
  const [hip, setHip] = useState("38");
  const [result, setResult] = useState<any>(null);

  const getCategory = (bodyFat: number, isMale: boolean) => {
    if (isMale) {
      if (bodyFat < 6) return { category: "Essential Fat", color: "text-blue-600 dark:text-blue-400" };
      if (bodyFat < 14) return { category: "Athletes", color: "text-green-600 dark:text-green-400" };
      if (bodyFat < 18) return { category: "Fitness", color: "text-green-600 dark:text-green-400" };
      if (bodyFat < 25) return { category: "Average", color: "text-yellow-600 dark:text-yellow-400" };
      return { category: "Obese", color: "text-red-600 dark:text-red-400" };
    } else {
      if (bodyFat < 14) return { category: "Essential Fat", color: "text-blue-600 dark:text-blue-400" };
      if (bodyFat < 21) return { category: "Athletes", color: "text-green-600 dark:text-green-400" };
      if (bodyFat < 25) return { category: "Fitness", color: "text-green-600 dark:text-green-400" };
      if (bodyFat < 32) return { category: "Average", color: "text-yellow-600 dark:text-yellow-400" };
      return { category: "Obese", color: "text-red-600 dark:text-red-400" };
    }
  };

  const calculate = () => {
    const heightInches = parseFloat(height);
    const neckInches = parseFloat(neck);
    const waistInches = parseFloat(waist);
    const weightLbs = parseFloat(weight);

    let bodyFat: number;

    if (gender === "male") {
      bodyFat =
        495 /
          (1.0324 -
            0.19077 * Math.log10(waistInches - neckInches) +
            0.15456 * Math.log10(heightInches)) -
        450;
    } else {
      const hipInches = parseFloat(hip);
      bodyFat =
        495 /
          (1.29579 -
            0.35004 * Math.log10(waistInches + hipInches - neckInches) +
            0.221 * Math.log10(heightInches)) -
        450;
    }

    const { category, color } = getCategory(bodyFat, gender === "male");
    const fatMass = (bodyFat / 100) * weightLbs;
    const leanMass = weightLbs - fatMass;

    setResult({
      bodyFat: bodyFat.toFixed(1),
      category,
      color,
      fatMass: fatMass.toFixed(1),
      leanMass: leanMass.toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Body Fat Calculator"
      description="Estimate your body fat percentage using the U.S. Navy method."
      icon={Heart}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Body Measurements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger data-testid="select-gender">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  data-testid="input-age"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  data-testid="input-weight"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (inches)</Label>
                <Input
                  id="height"
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  data-testid="input-height"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="neck">Neck Circumference (inches)</Label>
              <Input
                id="neck"
                type="number"
                step="0.1"
                value={neck}
                onChange={(e) => setNeck(e.target.value)}
                data-testid="input-neck"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="waist">Waist Circumference (inches)</Label>
              <Input
                id="waist"
                type="number"
                step="0.1"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                data-testid="input-waist"
              />
            </div>

            {gender === "female" && (
              <div className="space-y-2">
                <Label htmlFor="hip">Hip Circumference (inches)</Label>
                <Input
                  id="hip"
                  type="number"
                  step="0.1"
                  value={hip}
                  onChange={(e) => setHip(e.target.value)}
                  data-testid="input-hip"
                />
              </div>
            )}

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Body Fat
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
                <p className="text-sm text-muted-foreground mb-2">Body Fat Percentage</p>
                <p className="text-4xl font-bold font-mono text-primary mb-2" data-testid="text-body-fat">
                  {result.bodyFat}%
                </p>
                <p className={`text-lg font-semibold ${result.color}`} data-testid="text-category">
                  {result.category}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Fat Mass</span>
                  <span className="font-semibold font-mono">{result.fatMass} lbs</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Lean Mass</span>
                  <span className="font-semibold font-mono">{result.leanMass} lbs</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">Categories for {gender === "male" ? "Men" : "Women"}:</p>
                <p>• Essential Fat: {gender === "male" ? "2-5%" : "10-13%"}</p>
                <p>• Athletes: {gender === "male" ? "6-13%" : "14-20%"}</p>
                <p>• Fitness: {gender === "male" ? "14-17%" : "21-24%"}</p>
                <p>• Average: {gender === "male" ? "18-24%" : "25-31%"}</p>
                <p>• Obese: {gender === "male" ? "25%+" : "32%+"}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
