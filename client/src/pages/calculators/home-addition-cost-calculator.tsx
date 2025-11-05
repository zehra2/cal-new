import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function HomeAdditionCostCalculator() {
  const [squareFeet, setSquareFeet] = useState("");
  const [additionType, setAdditionType] = useState("bedroom");
  const [quality, setQuality] = useState("standard");
  const [result, setResult] = useState<any>(null);

  const costPerSqFt: Record<string, Record<string, number>> = {
    bedroom: { basic: 100, standard: 150, premium: 250 },
    bathroom: { basic: 150, standard: 200, premium: 350 },
    kitchen: { basic: 200, standard: 300, premium: 500 },
    "living-room": { basic: 90, standard: 140, premium: 220 },
    "sunroom": { basic: 80, standard: 120, premium: 200 },
  };

  const calculate = () => {
    const sqft = parseFloat(squareFeet);
    const costPerFoot = costPerSqFt[additionType][quality];
    
    const baseCost = sqft * costPerFoot;
    const permits = baseCost * 0.02;
    const contingency = baseCost * 0.10;
    const totalCost = baseCost + permits + contingency;

    setResult({
      baseCost: baseCost.toFixed(2),
      permits: permits.toFixed(2),
      contingency: contingency.toFixed(2),
      totalCost: totalCost.toFixed(2),
      costPerSqFt: costPerFoot,
    });
  };

  return (
    <CalculatorLayout
      title="Home Addition Cost Calculator"
      description="Estimate costs for home additions and renovations including materials and labor."
      icon={Home}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Addition Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="additionType">Addition Type</Label>
              <Select value={additionType} onValueChange={setAdditionType}>
                <SelectTrigger data-testid="select-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bedroom">Bedroom</SelectItem>
                  <SelectItem value="bathroom">Bathroom</SelectItem>
                  <SelectItem value="kitchen">Kitchen</SelectItem>
                  <SelectItem value="living-room">Living Room</SelectItem>
                  <SelectItem value="sunroom">Sunroom</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="squareFeet">Square Footage</Label>
              <Input
                id="squareFeet"
                type="number"
                value={squareFeet}
                onChange={(e) => setSquareFeet(e.target.value)}
                data-testid="input-sqft"
                placeholder="200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quality">Quality Level</Label>
              <Select value={quality} onValueChange={setQuality}>
                <SelectTrigger data-testid="select-quality">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Cost
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Cost Estimate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Total Estimated Cost</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-total">${result.totalCost}</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Base Construction</span>
                  <span className="font-semibold" data-testid="text-base">${result.baseCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Permits & Fees (2%)</span>
                  <span className="font-semibold" data-testid="text-permits">${result.permits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Contingency (10%)</span>
                  <span className="font-semibold" data-testid="text-contingency">${result.contingency}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">Cost per Square Foot</p>
                <p className="text-xl font-bold">${result.costPerSqFt}/sq ft</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
