import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Warehouse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function FreightClassCalculator() {
  const [weight, setWeight] = useState("500");
  const [length, setLength] = useState("48");
  const [width, setWidth] = useState("40");
  const [height, setHeight] = useState("48");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const l = parseFloat(length);
    const wd = parseFloat(width);
    const h = parseFloat(height);

    const cubicFeet = (l * wd * h) / 1728;
    const density = w / cubicFeet;

    let freightClass;
    let description;

    if (density < 1) {
      freightClass = 500;
      description = "Clean freight";
    } else if (density < 2) {
      freightClass = 400;
      description = "Clean freight";
    } else if (density < 4) {
      freightClass = 300;
      description = "Clean freight";
    } else if (density < 6) {
      freightClass = 250;
      description = "Clothing, furniture";
    } else if (density < 8) {
      freightClass = 175;
      description = "Light weight items";
    } else if (density < 10) {
      freightClass = 125;
      description = "Small household goods";
    } else if (density < 12) {
      freightClass = 100;
      description = "Boat covers, car accessories";
    } else if (density < 15) {
      freightClass = 92.5;
      description = "Computers, monitors";
    } else if (density < 22.5) {
      freightClass = 85;
      description = "Crated machinery, cast iron stoves";
    } else if (density < 30) {
      freightClass = 70;
      description = "Food items, automobile engines";
    } else {
      freightClass = 50;
      description = "Heavy items, bricks";
    }

    setResult({
      cubicFeet: cubicFeet.toFixed(2),
      density: density.toFixed(2),
      freightClass,
      description,
    });
  };

  return (
    <CalculatorLayout
      title="Freight Class Calculator"
      description="Determine freight class for shipping to calculate accurate shipping costs and logistics planning."
      icon={Warehouse}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Shipment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (lbs)</Label>
              <Input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="length">Length (inches)</Label>
              <Input
                id="length"
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="width">Width (inches)</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="height">Height (inches)</Label>
              <Input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Freight Class
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Freight Class</p>
                <p className="text-5xl font-bold text-primary">{result.freightClass}</p>
                <p className="text-sm font-medium mt-2">{result.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Cubic Feet</span>
                  <span className="font-bold">{result.cubicFeet} ft³</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Density</span>
                  <span className="font-bold">{result.density} lbs/ft³</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Common Freight Classes:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Class 50: Bricks, cement, hardwood</li>
                  <li>• Class 70-85: Car engines, machinery</li>
                  <li>• Class 100-125: Electronics, furniture</li>
                  <li>• Class 175-400: Clothing, light items</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
