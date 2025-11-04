import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { SquareRoot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function RacineCarreeCalculator() {
  const [number, setNumber] = useState("64");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const num = parseFloat(number);

    if (num < 0) {
      setResult({
        error: "Cannot calculate square root of negative numbers (use complex numbers)",
      });
      return;
    }

    const squareRoot = Math.sqrt(num);
    const squared = num;
    const cubeRoot = Math.cbrt(num);

    const isPerfectSquare = Number.isInteger(squareRoot);
    const nearestPerfect = Math.round(squareRoot) ** 2;

    setResult({
      squareRoot: squareRoot.toFixed(6),
      squareRootRounded: squareRoot.toFixed(2),
      squared,
      cubeRoot: cubeRoot.toFixed(6),
      isPerfectSquare,
      nearestPerfect,
      error: null,
    });
  };

  return (
    <CalculatorLayout
      title="Racine Carrée Calculator"
      description="Calculate square roots (racine carrée) with precision for mathematical and scientific applications."
      icon={SquareRoot}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Nombre (Number)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="number">Enter Number</Label>
              <Input
                id="number"
                type="number"
                step="0.000001"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="Enter a number"
              />
            </div>

            <Button onClick={calculate} className="w-full">
              Calculer la Racine Carrée
            </Button>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Formule:</h4>
              <p className="text-sm font-mono">√{number} = ?</p>
              <p className="text-xs text-muted-foreground mt-2">
                La racine carrée de x est le nombre qui, multiplié par lui-même, donne x.
              </p>
            </div>
          </CardContent>
        </Card>

        {result && !result.error && (
          <Card>
            <CardHeader>
              <CardTitle>Résultats (Results)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">Racine Carrée</p>
                <p className="text-4xl font-bold text-primary font-mono">
                  √{number} = {result.squareRootRounded}
                </p>
                {result.isPerfectSquare && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    ✓ Carré parfait!
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Precise Value</span>
                  <span className="font-mono text-sm">{result.squareRoot}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Racine Cubique (∛)</span>
                  <span className="font-mono text-sm">{result.cubeRoot}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Vérification</span>
                  <span className="font-mono text-sm">
                    {result.squareRootRounded}² = {(parseFloat(result.squareRootRounded) ** 2).toFixed(2)}
                  </span>
                </div>
              </div>

              {!result.isPerfectSquare && (
                <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-950">
                  <p className="text-sm font-semibold mb-1">Carré Parfait le Plus Proche:</p>
                  <p className="text-sm">√{result.nearestPerfect} = {Math.sqrt(result.nearestPerfect)}</p>
                </div>
              )}

              <div className="mt-4 p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Exemples de Carrés Parfaits:</h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div>√1 = 1</div>
                  <div>√4 = 2</div>
                  <div>√9 = 3</div>
                  <div>√16 = 4</div>
                  <div>√25 = 5</div>
                  <div>√36 = 6</div>
                  <div>√49 = 7</div>
                  <div>√64 = 8</div>
                  <div>√81 = 9</div>
                  <div>√100 = 10</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {result && result.error && (
          <Card>
            <CardHeader>
              <CardTitle>Erreur</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{result.error}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
