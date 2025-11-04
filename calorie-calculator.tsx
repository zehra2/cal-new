import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CalorieCalculator() {
  const [unit, setUnit] = useState("imperial");
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [activityLevel, setActivityLevel] = useState("moderate");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let weightKg: number;
    let heightCm: number;

    if (unit === "imperial") {
      weightKg = parseFloat(weight) * 0.453592;
      heightCm = (parseFloat(heightFt) * 12 + parseFloat(heightIn || "0")) * 2.54;
    } else {
      weightKg = parseFloat(weight);
      heightCm = parseFloat(heightCm);
    }

    let bmr: number;
    if (gender === "male") {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * parseFloat(age) + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * parseFloat(age) - 161;
    }

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const maintenance = bmr * activityMultipliers[activityLevel];

    setResult({
      bmr: Math.round(bmr),
      maintenance: Math.round(maintenance),
      mildLoss: Math.round(maintenance - 250),
      loss: Math.round(maintenance - 500),
      extremeLoss: Math.round(maintenance - 1000),
      mildGain: Math.round(maintenance + 250),
      gain: Math.round(maintenance + 500),
      extremeGain: Math.round(maintenance + 1000),
    });
  };

  return (
    <CalculatorLayout
      title="Calorie Calculator"
      description="Calculate your daily calorie needs based on your activity level and fitness goals."
      icon={Activity}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={unit} onValueChange={setUnit}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="imperial" data-testid="tab-imperial">Imperial</TabsTrigger>
                <TabsTrigger value="metric" data-testid="tab-metric">Metric</TabsTrigger>
              </TabsList>

              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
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
                </div>

                <TabsContent value="imperial" className="space-y-4 mt-0">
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

                <TabsContent value="metric" className="space-y-4 mt-0">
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

                <div className="space-y-2">
                  <Label htmlFor="activity">Activity Level</Label>
                  <Select value={activityLevel} onValueChange={setActivityLevel}>
                    <SelectTrigger data-testid="select-activity">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little/no exercise)</SelectItem>
                      <SelectItem value="light">Light (exercise 1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderate (exercise 3-5 days/week)</SelectItem>
                      <SelectItem value="active">Active (exercise 6-7 days/week)</SelectItem>
                      <SelectItem value="veryActive">Very Active (intense daily exercise)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Tabs>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Calories
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Daily Calorie Needs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Basal Metabolic Rate (BMR)</p>
                <p className="text-2xl font-bold font-mono">{result.bmr} calories/day</p>
              </div>

              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Maintenance Calories</p>
                <p className="text-3xl font-bold font-mono text-primary" data-testid="text-maintenance">
                  {result.maintenance}
                </p>
                <p className="text-xs text-muted-foreground mt-1">To maintain current weight</p>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-sm">Weight Loss Goals:</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Mild weight loss (0.5 lb/week)</span>
                    <span className="font-mono font-semibold">{result.mildLoss}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Weight loss (1 lb/week)</span>
                    <span className="font-mono font-semibold">{result.loss}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Extreme loss (2 lb/week)</span>
                    <span className="font-mono font-semibold">{result.extremeLoss}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-sm">Weight Gain Goals:</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Mild gain (0.5 lb/week)</span>
                    <span className="font-mono font-semibold">{result.mildGain}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Weight gain (1 lb/week)</span>
                    <span className="font-mono font-semibold">{result.gain}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Extreme gain (2 lb/week)</span>
                    <span className="font-mono font-semibold">{result.extremeGain}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
