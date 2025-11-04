import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Pill } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function CorrectedCalciumCalculator() {
  const [totalCalcium, setTotalCalcium] = useState("8.5");
  const [albumin, setAlbumin] = useState("3.0");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const calcium = parseFloat(totalCalcium);
    const alb = parseFloat(albumin);

    const correctedCalcium = calcium + 0.8 * (4.0 - alb);

    let status;
    let recommendation;

    if (correctedCalcium < 8.5) {
      status = "Low (Hypocalcemia)";
      recommendation = "Calcium supplementation may be needed. Consult healthcare provider.";
    } else if (correctedCalcium > 10.5) {
      status = "High (Hypercalcemia)";
      recommendation = "Elevated calcium levels. Further evaluation recommended.";
    } else {
      status = "Normal";
      recommendation = "Calcium levels are within normal range.";
    }

    setResult({
      correctedCalcium: correctedCalcium.toFixed(2),
      status,
      recommendation,
      normalRange: "8.5-10.5 mg/dL",
    });
  };

  return (
    <CalculatorLayout
      title="Corrected Calcium Calculator"
      description="Calculate corrected calcium levels accounting for albumin to assess true calcium status."
      icon={Pill}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Lab Values</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="totalCalcium">Total Serum Calcium</Label>
              <div className="relative">
                <Input
                  id="totalCalcium"
                  type="number"
                  step="0.1"
                  value={totalCalcium}
                  onChange={(e) => setTotalCalcium(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">mg/dL</span>
              </div>
              <p className="text-xs text-muted-foreground">Normal: 8.5-10.5 mg/dL</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="albumin">Serum Albumin</Label>
              <div className="relative">
                <Input
                  id="albumin"
                  type="number"
                  step="0.1"
                  value={albumin}
                  onChange={(e) => setAlbumin(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">g/dL</span>
              </div>
              <p className="text-xs text-muted-foreground">Normal: 3.5-5.0 g/dL</p>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Corrected Calcium
            </Button>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Formula:</h4>
              <p className="text-xs text-muted-foreground">
                Corrected Calcium = Total Calcium + 0.8 × (4.0 - Albumin)
              </p>
            </div>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={`p-4 rounded-lg border ${
                result.status === "Normal" ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' :
                'bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800'
              }`}>
                <p className="text-sm text-muted-foreground mb-1">Corrected Calcium</p>
                <p className="text-3xl font-bold">{result.correctedCalcium} mg/dL</p>
                <p className="text-sm font-semibold mt-2">{result.status}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Normal Range</span>
                  <span className="font-bold">{result.normalRange}</span>
                </div>

                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
                  <p className="text-sm font-semibold mb-2">Recommendation:</p>
                  <p className="text-sm text-muted-foreground">{result.recommendation}</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Why Correct for Albumin?</h4>
                <p className="text-xs text-muted-foreground">
                  About 40% of calcium is bound to albumin. Low albumin levels can make total calcium appear low even when ionized (active) calcium is normal. This correction provides a more accurate assessment.
                </p>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                * This calculator is for educational purposes. Always consult healthcare providers for medical decisions.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
