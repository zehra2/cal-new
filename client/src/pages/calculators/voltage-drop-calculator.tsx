import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function VoltageDropCalculator() {
  const [voltage, setVoltage] = useState("120");
  const [current, setCurrent] = useState("");
  const [distance, setDistance] = useState("");
  const [wireGauge, setWireGauge] = useState("12");
  const [result, setResult] = useState<any>(null);

  const wireResistance: Record<string, number> = {
    "14": 2.525,
    "12": 1.588,
    "10": 0.999,
    "8": 0.628,
    "6": 0.395,
    "4": 0.249,
  };

  const calculate = () => {
    const v = parseFloat(voltage);
    const i = parseFloat(current);
    const d = parseFloat(distance);
    const resistance = wireResistance[wireGauge];

    const voltageDrop = (2 * resistance * i * d) / 1000;
    const voltageDropPercent = (voltageDrop / v) * 100;
    const endVoltage = v - voltageDrop;

    setResult({
      voltageDrop: voltageDrop.toFixed(2),
      voltageDropPercent: voltageDropPercent.toFixed(2),
      endVoltage: endVoltage.toFixed(2),
      acceptable: voltageDropPercent <= 3,
    });
  };

  return (
    <CalculatorLayout
      title="Voltage Drop Calculator"
      description="Calculate voltage drop in electrical circuits to ensure proper wire sizing and safety."
      icon={Zap}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Circuit Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="voltage">Source Voltage (V)</Label>
              <Select value={voltage} onValueChange={setVoltage}>
                <SelectTrigger data-testid="select-voltage">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="120">120V</SelectItem>
                  <SelectItem value="240">240V</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="current">Current (Amps)</Label>
              <Input
                id="current"
                type="number"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                data-testid="input-current"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="distance">One-Way Distance (feet)</Label>
              <Input
                id="distance"
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                data-testid="input-distance"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wireGauge">Wire Gauge (AWG)</Label>
              <Select value={wireGauge} onValueChange={setWireGauge}>
                <SelectTrigger data-testid="select-wire">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="14">14 AWG</SelectItem>
                  <SelectItem value="12">12 AWG</SelectItem>
                  <SelectItem value="10">10 AWG</SelectItem>
                  <SelectItem value="8">8 AWG</SelectItem>
                  <SelectItem value="6">6 AWG</SelectItem>
                  <SelectItem value="4">4 AWG</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Voltage Drop
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium">Voltage Drop</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-drop">{result.voltageDrop}V</p>
              </div>
              <div>
                <p className="text-sm font-medium">Percentage Drop</p>
                <p className={`text-2xl font-bold ${result.acceptable ? 'text-green-600' : 'text-red-600'}`} data-testid="text-percent">
                  {result.voltageDropPercent}%
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">End Voltage</p>
                <p className="text-xl font-semibold" data-testid="text-end">{result.endVoltage}V</p>
              </div>
              <div className={`p-3 rounded-lg ${result.acceptable ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                <p className="text-sm font-medium">{result.acceptable ? '✓ Acceptable' : '✗ Exceeds 3% limit'}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {result.acceptable ? 'Wire size is adequate' : 'Consider larger wire gauge'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
