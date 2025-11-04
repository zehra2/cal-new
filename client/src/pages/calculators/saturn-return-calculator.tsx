import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Stars } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SaturnReturnCalculator() {
  const [birthDate, setBirthDate] = useState("1995-06-15");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const birth = new Date(birthDate);
    const saturnCycle = 29.5; // Years

    const firstReturn = new Date(birth);
    firstReturn.setFullYear(birth.getFullYear() + Math.floor(saturnCycle));

    const secondReturn = new Date(birth);
    secondReturn.setFullYear(birth.getFullYear() + Math.floor(saturnCycle * 2));

    const thirdReturn = new Date(birth);
    thirdReturn.setFullYear(birth.getFullYear() + Math.floor(saturnCycle * 3));

    const today = new Date();
    const age = (today.getTime() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000);

    let currentPhase;
    let nextReturn;
    let daysUntil;

    if (age < saturnCycle) {
      currentPhase = "Building Phase (0-29)";
      nextReturn = firstReturn;
    } else if (age < saturnCycle * 2) {
      currentPhase = "Maturity Phase (29-58)";
      nextReturn = secondReturn;
    } else {
      currentPhase = "Wisdom Phase (58-87)";
      nextReturn = thirdReturn;
    }

    daysUntil = Math.floor((nextReturn.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));

    setResult({
      firstReturn: firstReturn.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      secondReturn: secondReturn.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      thirdReturn: thirdReturn.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      currentAge: age.toFixed(1),
      currentPhase,
      nextReturn: nextReturn.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      daysUntil: daysUntil > 0 ? daysUntil : 0,
      yearsUntil: (daysUntil / 365.25).toFixed(1),
    });
  };

  return (
    <CalculatorLayout
      title="Saturn Return Calculator"
      description="Calculate your Saturn return dates and astrological cycles for life planning and self-discovery."
      icon={Stars}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Birth Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="birthDate">Birth Date</Label>
              <Input
                id="birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Saturn Returns
            </Button>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">What is Saturn Return?</h4>
              <p className="text-xs text-muted-foreground">
                Saturn Return occurs when Saturn returns to the same position it occupied at your birth. 
                This happens approximately every 29.5 years and is considered a time of major life transitions, 
                self-reflection, and personal growth.
              </p>
            </div>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your Saturn Returns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Current Life Phase</p>
                <p className="text-xl font-bold text-primary">{result.currentPhase}</p>
                <p className="text-sm mt-2">Age: {result.currentAge} years</p>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800">
                  <p className="text-xs text-muted-foreground mb-1">First Saturn Return</p>
                  <p className="font-semibold">{result.firstReturn}</p>
                  <p className="text-xs text-muted-foreground mt-1">Ages 27-30: Foundation & Identity</p>
                </div>

                <div className="p-3 rounded-lg bg-violet-50 dark:bg-violet-950 border border-violet-200 dark:border-violet-800">
                  <p className="text-xs text-muted-foreground mb-1">Second Saturn Return</p>
                  <p className="font-semibold">{result.secondReturn}</p>
                  <p className="text-xs text-muted-foreground mt-1">Ages 57-60: Wisdom & Legacy</p>
                </div>

                <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800">
                  <p className="text-xs text-muted-foreground mb-1">Third Saturn Return</p>
                  <p className="font-semibold">{result.thirdReturn}</p>
                  <p className="text-xs text-muted-foreground mt-1">Ages 86-89: Completion & Reflection</p>
                </div>
              </div>

              {parseInt(result.daysUntil) > 0 && (
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950">
                  <p className="text-sm font-semibold mb-1">Next Saturn Return:</p>
                  <p className="text-sm">{result.nextReturn}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    In {result.yearsUntil} years ({result.daysUntil} days)
                  </p>
                </div>
              )}

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Saturn Return Themes:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Major life transitions & milestones</li>
                  <li>• Self-evaluation & authenticity</li>
                  <li>• Career shifts & life purpose</li>
                  <li>• Relationship changes & commitments</li>
                  <li>• Letting go of what no longer serves you</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
