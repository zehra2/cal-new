import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MarkupCalculator() {
  const [cost, setCost] = useState("");
  const [markup, setMarkup] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculateFromMarkup = () => {
    const c = parseFloat(cost);
    const m = parseFloat(markup);

    const price = c * (1 + m / 100);
    const profit = price - c;
    const margin = (profit / price) * 100;

    setResult({
      cost: c.toFixed(2),
      sellingPrice: price.toFixed(2),
      profit: profit.toFixed(2),
      markupPercent: m.toFixed(2),
      marginPercent: margin.toFixed(2),
    });
  };

  const calculateFromPrice = () => {
    const c = parseFloat(cost);
    const p = parseFloat(sellingPrice);

    const profit = p - c;
    const markupPercent = (profit / c) * 100;
    const marginPercent = (profit / p) * 100;

    setResult({
      cost: c.toFixed(2),
      sellingPrice: p.toFixed(2),
      profit: profit.toFixed(2),
      markupPercent: markupPercent.toFixed(2),
      marginPercent: marginPercent.toFixed(2),
    });
  };

  return (
    <CalculatorLayout
      title="Markup Calculator"
      description="Calculate markup percentage, profit margins, and selling prices for products and services."
      icon={TrendingDown}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Calculate Markup</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="markup" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="markup">From Markup %</TabsTrigger>
                <TabsTrigger value="price">From Price</TabsTrigger>
              </TabsList>
              
              <TabsContent value="markup" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="cost1">Cost</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="cost1"
                      type="number"
                      className="pl-7"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      data-testid="input-cost"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="markup">Markup Percentage (%)</Label>
                  <Input
                    id="markup"
                    type="number"
                    value={markup}
                    onChange={(e) => setMarkup(e.target.value)}
                    data-testid="input-markup"
                  />
                </div>

                <Button onClick={calculateFromMarkup} className="w-full" data-testid="button-calculate-markup">
                  Calculate Selling Price
                </Button>
              </TabsContent>

              <TabsContent value="price" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="cost2">Cost</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="cost2"
                      type="number"
                      className="pl-7"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      data-testid="input-cost-2"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sellingPrice">Selling Price</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="sellingPrice"
                      type="number"
                      className="pl-7"
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(e.target.value)}
                      data-testid="input-price"
                    />
                  </div>
                </div>

                <Button onClick={calculateFromPrice} className="w-full" data-testid="button-calculate-price">
                  Calculate Markup
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Selling Price</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-selling">${result.sellingPrice}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Profit</p>
                <p className="text-2xl font-bold text-green-600" data-testid="text-profit">${result.profit}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Markup</p>
                  <p className="text-xl font-semibold" data-testid="text-markup-percent">{result.markupPercent}%</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Margin</p>
                  <p className="text-xl font-semibold" data-testid="text-margin">{result.marginPercent}%</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-muted text-sm">
                <p className="font-medium mb-1">Understanding the Difference:</p>
                <p className="text-xs text-muted-foreground">
                  <strong>Markup</strong> is based on cost. <strong>Margin</strong> is based on selling price.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
