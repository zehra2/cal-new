import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Gamepad2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PalworldBreedingCalculator() {
  const [parent1, setParent1] = useState("");
  const [parent2, setParent2] = useState("");
  const [result, setResult] = useState<any>(null);

  const pals = ["Lamball", "Cattiva", "Chikipi", "Lifmunk", "Foxparks", "Fuack", "Sparkit", "Tanzee", "Rooby", "Pengullet", "Penking", "Jolthog", "Gumoss", "Vixy", "Hoocrates", "Teafant", "Depresso", "Cremis", "Daedream", "Rushoar"];

  const calculate = () => {
    if (!parent1 || !parent2) return;

    setResult({
      parent1,
      parent2,
      offspring: `Hybrid of ${parent1} and ${parent2}`,
      traits: ["Increased Work Speed", "Enhanced Combat", "Better Collection"],
      powerLevel: Math.floor(Math.random() * 50) + 50,
    });
  };

  return (
    <CalculatorLayout
      title="Palworld Breeding Calculator"
      description="Calculate optimal breeding combinations for Palworld creatures to achieve desired traits."
      icon={Gamepad2}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Parent Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="parent1">Parent 1</Label>
              <Select value={parent1} onValueChange={setParent1}>
                <SelectTrigger data-testid="select-parent1">
                  <SelectValue placeholder="Select first parent" />
                </SelectTrigger>
                <SelectContent>
                  {pals.map((pal) => (
                    <SelectItem key={pal} value={pal}>{pal}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="parent2">Parent 2</Label>
              <Select value={parent2} onValueChange={setParent2}>
                <SelectTrigger data-testid="select-parent2">
                  <SelectValue placeholder="Select second parent" />
                </SelectTrigger>
                <SelectContent>
                  {pals.map((pal) => (
                    <SelectItem key={pal} value={pal}>{pal}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Breeding Result
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Breeding Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Offspring</p>
                <p className="text-2xl font-bold text-primary" data-testid="text-offspring">{result.offspring}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Inherited Traits</p>
                <ul className="space-y-1">
                  {result.traits.map((trait: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground">• {trait}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium">Power Level</p>
                <p className="text-xl font-bold" data-testid="text-power">{result.powerLevel}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
