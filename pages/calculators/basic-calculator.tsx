import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Calculator as CalculatorIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BasicCalculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue !== null && operation && !newNumber) {
      const prev = parseFloat(previousValue);
      let result = 0;
      
      switch (operation) {
        case "+":
          result = prev + current;
          break;
        case "-":
          result = prev - current;
          break;
        case "×":
          result = prev * current;
          break;
        case "÷":
          result = prev / current;
          break;
      }
      
      setDisplay(String(result));
      setPreviousValue(String(result));
    } else {
      setPreviousValue(display);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const prev = parseFloat(previousValue);
      let result = 0;

      switch (operation) {
        case "+":
          result = prev + current;
          break;
        case "-":
          result = prev - current;
          break;
        case "×":
          result = prev * current;
          break;
        case "÷":
          result = prev / current;
          break;
      }

      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
      setNewNumber(true);
    }
  };

  return (
    <CalculatorLayout
      title="Basic Calculator"
      description="Simple calculator for basic arithmetic operations."
      icon={CalculatorIcon}
    >
      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 p-4 rounded-lg bg-muted text-right">
              <div className="text-sm text-muted-foreground h-6">
                {previousValue && operation && `${previousValue} ${operation}`}
              </div>
              <div className="text-4xl font-bold font-mono text-primary" data-testid="text-display">
                {display}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <Button
                variant="outline"
                className="h-14 text-lg"
                onClick={handleClear}
                data-testid="button-clear"
              >
                AC
              </Button>
              <Button
                variant="outline"
                className="h-14 text-lg"
                onClick={handleBackspace}
                data-testid="button-backspace"
              >
                ⌫
              </Button>
              <Button
                variant="outline"
                className="h-14 text-lg col-span-2"
                onClick={() => handleOperation("÷")}
                data-testid="button-divide"
              >
                ÷
              </Button>

              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("7")}
                data-testid="button-7"
              >
                7
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("8")}
                data-testid="button-8"
              >
                8
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("9")}
                data-testid="button-9"
              >
                9
              </Button>
              <Button
                variant="outline"
                className="h-14 text-lg"
                onClick={() => handleOperation("×")}
                data-testid="button-multiply"
              >
                ×
              </Button>

              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("4")}
                data-testid="button-4"
              >
                4
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("5")}
                data-testid="button-5"
              >
                5
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("6")}
                data-testid="button-6"
              >
                6
              </Button>
              <Button
                variant="outline"
                className="h-14 text-lg"
                onClick={() => handleOperation("-")}
                data-testid="button-subtract"
              >
                -
              </Button>

              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("1")}
                data-testid="button-1"
              >
                1
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("2")}
                data-testid="button-2"
              >
                2
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={() => handleNumber("3")}
                data-testid="button-3"
              >
                3
              </Button>
              <Button
                variant="outline"
                className="h-14 text-lg"
                onClick={() => handleOperation("+")}
                data-testid="button-add"
              >
                +
              </Button>

              <Button
                variant="secondary"
                className="h-14 text-lg col-span-2"
                onClick={() => handleNumber("0")}
                data-testid="button-0"
              >
                0
              </Button>
              <Button
                variant="secondary"
                className="h-14 text-lg"
                onClick={handleDecimal}
                data-testid="button-decimal"
              >
                .
              </Button>
              <Button
                className="h-14 text-lg"
                onClick={handleEquals}
                data-testid="button-equals"
              >
                =
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </CalculatorLayout>
  );
}
