import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { FlaskConical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DifferentialEquationCalculator() {
  const [equationType, setEquationType] = useState("firstOrder");
  const [coefficient, setCoefficient] = useState("2");
  const [constant, setConstant] = useState("3");
  const [initialConditionY, setInitialConditionY] = useState("1");
  const [initialConditionX, setInitialConditionX] = useState("0");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const a = parseFloat(coefficient);
    const b = parseFloat(constant);
    const y0 = parseFloat(initialConditionY);
    const x0 = parseFloat(initialConditionX);

    if (equationType === "firstOrder") {
      const C = y0 - (b / a);
      const solution = `y = ${b / a} + ${C.toFixed(2)}e^(${a}x)`;
      const generalSolution = `y = ${b / a} + Ce^(${a}x)`;

      setResult({
        equationType: "First-Order Linear DE",
        standardForm: `dy/dx + ${a}y = ${b}`,
        generalSolution,
        particularSolution: solution,
        constant: C.toFixed(2),
        steps: [
          "1. Identify the linear first-order DE: dy/dx + ay = b",
          `2. General solution: y = b/a + Ce^(ax)`,
          `3. Apply initial condition y(${x0}) = ${y0}`,
          `4. Solve for C: ${y0} = ${b / a} + C`,
          `5. C = ${C.toFixed(2)}`,
        ],
      });
    } else {
      const discriminant = a * a - 4 * b;
      let solution;
      let steps;

      if (discriminant > 0) {
        const r1 = (-a + Math.sqrt(discriminant)) / 2;
        const r2 = (-a - Math.sqrt(discriminant)) / 2;
        solution = `y = C₁e^(${r1.toFixed(2)}x) + C₂e^(${r2.toFixed(2)}x)`;
        steps = [
          "1. Characteristic equation: r² + ar + b = 0",
          `2. Discriminant = ${discriminant.toFixed(2)} > 0 (two real roots)`,
          `3. r₁ = ${r1.toFixed(2)}, r₂ = ${r2.toFixed(2)}`,
          `4. General solution: ${solution}`,
        ];
      } else if (discriminant === 0) {
        const r = -a / 2;
        solution = `y = (C₁ + C₂x)e^(${r.toFixed(2)}x)`;
        steps = [
          "1. Characteristic equation: r² + ar + b = 0",
          `2. Discriminant = 0 (repeated root)`,
          `3. r = ${r.toFixed(2)}`,
          `4. General solution: ${solution}`,
        ];
      } else {
        const realPart = -a / 2;
        const imagPart = Math.sqrt(-discriminant) / 2;
        solution = `y = e^(${realPart.toFixed(2)}x)(C₁cos(${imagPart.toFixed(2)}x) + C₂sin(${imagPart.toFixed(2)}x))`;
        steps = [
          "1. Characteristic equation: r² + ar + b = 0",
          `2. Discriminant < 0 (complex roots)`,
          `3. r = ${realPart.toFixed(2)} ± ${imagPart.toFixed(2)}i`,
          `4. General solution: ${solution}`,
        ];
      }

      setResult({
        equationType: "Second-Order Homogeneous DE",
        standardForm: `d²y/dx² + ${a}dy/dx + ${b}y = 0`,
        generalSolution: solution,
        discriminant: discriminant.toFixed(2),
        steps,
      });
    }
  };

  return (
    <CalculatorLayout
      title="Differential Equation Calculator"
      description="Solve first-order and second-order differential equations with step-by-step solutions."
      icon={FlaskConical}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Equation Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="equationType">Equation Type</Label>
              <Select value={equationType} onValueChange={setEquationType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="firstOrder">First-Order Linear</SelectItem>
                  <SelectItem value="secondOrder">Second-Order Homogeneous</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {equationType === "firstOrder" ? (
              <>
                <p className="text-sm text-muted-foreground">
                  Form: dy/dx + ay = b
                </p>
                <div className="space-y-2">
                  <Label htmlFor="coefficient">Coefficient (a)</Label>
                  <Input
                    id="coefficient"
                    type="number"
                    step="0.1"
                    value={coefficient}
                    onChange={(e) => setCoefficient(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="constant">Constant (b)</Label>
                  <Input
                    id="constant"
                    type="number"
                    step="0.1"
                    value={constant}
                    onChange={(e) => setConstant(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="initialConditionY">Initial Condition y(x₀)</Label>
                  <Input
                    id="initialConditionY"
                    type="number"
                    step="0.1"
                    value={initialConditionY}
                    onChange={(e) => setInitialConditionY(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="initialConditionX">Initial x₀</Label>
                  <Input
                    id="initialConditionX"
                    type="number"
                    step="0.1"
                    value={initialConditionX}
                    onChange={(e) => setInitialConditionX(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">
                  Form: d²y/dx² + a·dy/dx + b·y = 0
                </p>
                <div className="space-y-2">
                  <Label htmlFor="coefficient">First Derivative Coefficient (a)</Label>
                  <Input
                    id="coefficient"
                    type="number"
                    step="0.1"
                    value={coefficient}
                    onChange={(e) => setCoefficient(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="constant">y Coefficient (b)</Label>
                  <Input
                    id="constant"
                    type="number"
                    step="0.1"
                    value={constant}
                    onChange={(e) => setConstant(e.target.value)}
                  />
                </div>
              </>
            )}

            <Button onClick={calculate} className="w-full">
              Solve Equation
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Solution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">{result.equationType}</p>
                <p className="text-sm font-mono font-semibold">{result.standardForm}</p>
              </div>

              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950">
                <p className="text-sm font-semibold mb-2">General Solution:</p>
                <p className="font-mono text-sm">{result.generalSolution}</p>
              </div>

              {result.particularSolution && (
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
                  <p className="text-sm font-semibold mb-2">Particular Solution:</p>
                  <p className="font-mono text-sm">{result.particularSolution}</p>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-sm font-semibold">Solution Steps:</p>
                {result.steps.map((step: string, index: number) => (
                  <p key={index} className="text-xs text-muted-foreground">{step}</p>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
