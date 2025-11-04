import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Trees } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function BoardFeetCalculator() {
  const [thickness, setThickness] = useState("2");
  const [width, setWidth] = useState("6");
  const [length, setLength] = useState("12");
  const [quantity, setQuantity] = useState("10");
  const [pricePerBoardFoot, setPricePerBoardFoot] = useState("4.50");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const t = parseFloat(thickness);
    const w = parseFloat(width);
    const l = parseFloat(length);
    const qty = parseInt(quantity);
    const price = parseFloat(pricePerBoardFoot);

    const boardFeetPerPiece = (t * w * l) / 12;
    const totalBoardFeet = boardFeetPerPiece * qty;
    const totalCost = totalBoardFeet * price;

    setResult({
      boardFeetPerPiece: boardFeetPerPiece.toFixed(2),
      totalBoardFeet: totalBoardFeet.toFixed(2),
      totalCost: totalCost.toFixed(2),
      quantity: qty,
    });
  };

  return (
    <CalculatorLayout
      title="Board Feet Calculator"
      description="Calculate board feet for lumber and wood materials for construction and woodworking projects."
      icon={Trees}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Lumber Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="thickness">Thickness (inches)</Label>
              <Input
                id="thickness"
                type="number"
                step="0.25"
                value={thickness}
                onChange={(e) => setThickness(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="width">Width (inches)</Label>
              <Input
                id="width"
                type="number"
                step="0.25"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="length">Length (feet)</Label>
              <Input
                id="length"
                type="number"
                step="0.5"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Number of Pieces</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricePerBoardFoot">Price per Board Foot</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="pricePerBoardFoot"
                  type="number"
                  step="0.01"
                  className="pl-7"
                  value={pricePerBoardFoot}
                  onChange={(e) => setPricePerBoardFoot(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate Board Feet
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Total Board Feet</p>
                <p className="text-3xl font-bold text-primary">{result.totalBoardFeet} BF</p>
                <p className="text-xs text-muted-foreground mt-1">For {result.quantity} pieces</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Board Feet per Piece</span>
                  <span className="font-bold">{result.boardFeetPerPiece} BF</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Cost</span>
                  <span className="font-bold">${parseFloat(result.totalCost).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Board Feet Formula:</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  Board Feet = (Thickness × Width × Length) ÷ 12
                </p>
                <p className="text-xs text-muted-foreground">
                  All measurements in inches except length in feet
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
