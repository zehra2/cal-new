import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function IdealWeightCalculator() {
  const [unit, setUnit] = useState("imperial");
  const [gender, setGender] = useState("male");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let heightInches: number;

    if (unit === "imperial") {
      heightInches = parseFloat(heightFt) * 12 + parseFloat(heightIn || "0");
    } else {
      heightInches = parseFloat(heightCm) / 2.54;
    }

    const robinson = gender === "male"
      ? 52 + 1.9 * (heightInches - 60)
      : 49 + 1.7 * (heightInches - 60);

    const miller = gender === "male"
      ? 56.2 + 1.41 * (heightInches - 60)
      : 53.1 + 1.36 * (heightInches - 60);

    const devine = gender === "male"
      ? 50 + 2.3 * (heightInches - 60)
      : 45.5 + 2.3 * (heightInches - 60);

    const hamwi = gender === "male"
      ? 48 + 2.7 * (heightInches - 60)
      : 45.5 + 2.2 * (heightInches - 60);

    const average = (robinson + miller + devine + hamwi) / 4;

    setResult({
      robinson: unit === "imperial" ? (robinson * 2.20462).toFixed(1) : robinson.toFixed(1),
      miller: unit === "imperial" ? (miller * 2.20462).toFixed(1) : miller.toFixed(1),
      devine: unit === "imperial" ? (devine * 2.20462).toFixed(1) : devine.toFixed(1),
      hamwi: unit === "imperial" ? (hamwi * 2.20462).toFixed(1) : hamwi.toFixed(1),
      average: unit === "imperial" ? (average * 2.20462).toFixed(1) : average.toFixed(1),
      unit: unit === "imperial" ? "lbs" : "kg",
    });
  };

  return (
    <CalculatorLayout
      title="Ideal Weight Calculator"
      description="Calculate your ideal body weight using various established formulas."
      icon={Target}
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

                <TabsContent value="imperial" className="space-y-4 mt-0">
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
              </div>
            </Tabs>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Ideal Weight
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Ideal Weight Estimates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">Average Ideal Weight</p>
                <p className="text-3xl font-bold font-mono text-primary" data-testid="text-average">
                  {result.average} {result.unit}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold">Based on Different Formulas:</p>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Robinson (1983)</span>
                  <span className="font-semibold font-mono">{result.robinson} {result.unit}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Miller (1983)</span>
                  <span className="font-semibold font-mono">{result.miller} {result.unit}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Devine (1974)</span>
                  <span className="font-semibold font-mono">{result.devine} {result.unit}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Hamwi (1964)</span>
                  <span className="font-semibold font-mono">{result.hamwi} {result.unit}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted text-xs text-muted-foreground">
                <p>
                  These formulas are commonly used by healthcare professionals. Your ideal weight 
                  may vary based on body composition, muscle mass, and overall health.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
