import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Sprout } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function GrowGardenCalculator() {
  const [gardenLength, setGardenLength] = useState("20");
  const [gardenWidth, setGardenWidth] = useState("10");
  const [plantType, setPlantType] = useState("tomato");
  const [result, setResult] = useState<any>(null);

  const plantSpacing: Record<string, { rowSpacing: number; plantSpacing: number; name: string }> = {
    tomato: { rowSpacing: 36, plantSpacing: 24, name: "Tomatoes" },
    lettuce: { rowSpacing: 12, plantSpacing: 8, name: "Lettuce" },
    carrot: { rowSpacing: 12, plantSpacing: 2, name: "Carrots" },
    cucumber: { rowSpacing: 48, plantSpacing: 36, name: "Cucumbers" },
    pepper: { rowSpacing: 24, plantSpacing: 18, name: "Peppers" },
    onion: { rowSpacing: 12, plantSpacing: 4, name: "Onions" },
    squash: { rowSpacing: 48, plantSpacing: 48, name: "Squash" },
    beans: { rowSpacing: 18, plantSpacing: 4, name: "Beans" },
    corn: { rowSpacing: 30, plantSpacing: 12, name: "Corn" },
    broccoli: { rowSpacing: 24, plantSpacing: 18, name: "Broccoli" },
  };

  const calculate = () => {
    const length = parseFloat(gardenLength) * 12; // Convert to inches
    const width = parseFloat(gardenWidth) * 12;
    const spacing = plantSpacing[plantType];

    const numberOfRows = Math.floor(width / spacing.rowSpacing);
    const plantsPerRow = Math.floor(length / spacing.plantSpacing);
    const totalPlants = numberOfRows * plantsPerRow;

    const areaUsed = (numberOfRows * spacing.rowSpacing * length) / 144; // Convert to sq ft
    const totalArea = (length * width) / 144;
    const efficiency = (areaUsed / totalArea) * 100;

    setResult({
      plantName: spacing.name,
      numberOfRows,
      plantsPerRow,
      totalPlants,
      areaUsed: areaUsed.toFixed(1),
      totalArea: totalArea.toFixed(1),
      efficiency: efficiency.toFixed(1),
      rowSpacing: spacing.rowSpacing,
      plantSpacing: spacing.plantSpacing,
    });
  };

  return (
    <CalculatorLayout
      title="Grow a Garden Calculator"
      description="Plan your garden layout, spacing, and plant quantities for optimal vegetable and flower gardens."
      icon={Sprout}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Garden Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gardenLength">Garden Length (feet)</Label>
              <Input
                id="gardenLength"
                type="number"
                step="0.5"
                value={gardenLength}
                onChange={(e) => setGardenLength(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gardenWidth">Garden Width (feet)</Label>
              <Input
                id="gardenWidth"
                type="number"
                step="0.5"
                value={gardenWidth}
                onChange={(e) => setGardenWidth(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="plantType">Plant Type</Label>
              <Select value={plantType} onValueChange={setPlantType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomato">Tomatoes</SelectItem>
                  <SelectItem value="lettuce">Lettuce</SelectItem>
                  <SelectItem value="carrot">Carrots</SelectItem>
                  <SelectItem value="cucumber">Cucumbers</SelectItem>
                  <SelectItem value="pepper">Peppers</SelectItem>
                  <SelectItem value="onion">Onions</SelectItem>
                  <SelectItem value="squash">Squash</SelectItem>
                  <SelectItem value="beans">Beans</SelectItem>
                  <SelectItem value="corn">Corn</SelectItem>
                  <SelectItem value="broccoli">Broccoli</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full">
              Plan Garden Layout
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Garden Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">{result.plantName}</p>
                <p className="text-5xl font-bold text-primary">{result.totalPlants}</p>
                <p className="text-sm font-medium mt-2">Total Plants</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Number of Rows</span>
                  <span className="font-bold">{result.numberOfRows}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Plants per Row</span>
                  <span className="font-bold">{result.plantsPerRow}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Space Utilization</span>
                  <span className="font-bold">{result.efficiency}%</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Garden Area</span>
                  <span className="font-bold">{result.totalArea} sq ft</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950">
                <h4 className="font-semibold text-sm mb-2">Spacing Requirements:</h4>
                <ul className="text-sm space-y-1">
                  <li>• Row spacing: {result.rowSpacing} inches</li>
                  <li>• Plant spacing: {result.plantSpacing} inches</li>
                </ul>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Gardening Tips:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Water consistently for best growth</li>
                  <li>• Add compost for nutrient-rich soil</li>
                  <li>• Consider companion planting</li>
                  <li>• Rotate crops each season</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
