import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SimpleCalculatorWidget() {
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

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="p-4">
        <div className="mb-3 p-3 rounded-lg bg-muted text-right">
          <div className="text-xs text-muted-foreground h-4">
            {previousValue && operation && `${previousValue} ${operation}`}
          </div>
          <div className="text-2xl font-bold font-mono text-primary" data-testid="widget-display">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="h-12 text-sm"
            onClick={handleClear}
            data-testid="widget-button-clear"
          >
            AC
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-12 text-sm col-span-2"
            onClick={() => handleOperation("÷")}
            data-testid="widget-button-divide"
          >
            ÷
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleOperation("×")}
            data-testid="widget-button-multiply"
          >
            ×
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("7")}
            data-testid="widget-button-7"
          >
            7
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("8")}
            data-testid="widget-button-8"
          >
            8
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("9")}
            data-testid="widget-button-9"
          >
            9
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleOperation("-")}
            data-testid="widget-button-subtract"
          >
            −
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("4")}
            data-testid="widget-button-4"
          >
            4
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("5")}
            data-testid="widget-button-5"
          >
            5
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("6")}
            data-testid="widget-button-6"
          >
            6
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleOperation("+")}
            data-testid="widget-button-add"
          >
            +
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("1")}
            data-testid="widget-button-1"
          >
            1
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("2")}
            data-testid="widget-button-2"
          >
            2
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={() => handleNumber("3")}
            data-testid="widget-button-3"
          >
            3
          </Button>
          <Button
            variant="default"
            size="sm"
            className="h-12 text-sm row-span-2"
            onClick={handleEquals}
            data-testid="widget-button-equals"
          >
            =
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm col-span-2"
            onClick={() => handleNumber("0")}
            data-testid="widget-button-0"
          >
            0
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-12 text-sm"
            onClick={handleDecimal}
            data-testid="widget-button-decimal"
          >
            .
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
