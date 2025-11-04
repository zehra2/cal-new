import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { FlaskConical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ScientificCalculator() {
  const [display, setDisplay] = useState("0");
  const [memory, setMemory] = useState(0);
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

  const handleFunction = (func: string) => {
    const value = parseFloat(display);
    let result = 0;

    try {
      switch (func) {
        case "sin":
          result = Math.sin(value);
          break;
        case "cos":
          result = Math.cos(value);
          break;
        case "tan":
          result = Math.tan(value);
          break;
        case "log":
          result = Math.log10(value);
          break;
        case "ln":
          result = Math.log(value);
          break;
        case "sqrt":
          result = Math.sqrt(value);
          break;
        case "square":
          result = value * value;
          break;
        case "1/x":
          result = 1 / value;
          break;
        case "abs":
          result = Math.abs(value);
          break;
      }
      setDisplay(String(result));
      setNewNumber(true);
    } catch (e) {
      setDisplay("Error");
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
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
      title="Scientific Calculator"
      description="Advanced calculator with trigonometric, logarithmic, and exponential functions."
      icon={FlaskConical}
    >
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 p-4 rounded-lg bg-muted text-right">
              <div className="text-4xl font-bold font-mono text-primary break-all" data-testid="text-display">
                {display}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2">
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("sin")}
                data-testid="button-sin"
              >
                sin
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("cos")}
                data-testid="button-cos"
              >
                cos
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("tan")}
                data-testid="button-tan"
              >
                tan
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("log")}
                data-testid="button-log"
              >
                log
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("ln")}
                data-testid="button-ln"
              >
                ln
              </Button>

              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("sqrt")}
                data-testid="button-sqrt"
              >
                √
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("square")}
                data-testid="button-square"
              >
                x²
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("1/x")}
                data-testid="button-reciprocal"
              >
                1/x
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => handleFunction("abs")}
                data-testid="button-abs"
              >
                |x|
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={handleClear}
                data-testid="button-clear"
              >
                AC
              </Button>

              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("7")}
                data-testid="button-7"
              >
                7
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("8")}
                data-testid="button-8"
              >
                8
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("9")}
                data-testid="button-9"
              >
                9
              </Button>
              <Button
                variant="outline"
                className="h-12 text-lg"
                onClick={handleBackspace}
                data-testid="button-backspace"
              >
                ⌫
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => {
                  setDisplay(String(Math.PI));
                  setNewNumber(true);
                }}
                data-testid="button-pi"
              >
                π
              </Button>

              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("4")}
                data-testid="button-4"
              >
                4
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("5")}
                data-testid="button-5"
              >
                5
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("6")}
                data-testid="button-6"
              >
                6
              </Button>
              <Button
                variant="secondary"
                className="h-12"
                onClick={() => {
                  const val = parseFloat(display);
                  setDisplay(String(-val));
                }}
                data-testid="button-negate"
              >
                +/-
              </Button>
              <Button
                variant="outline"
                className="h-12 text-sm"
                onClick={() => {
                  setDisplay(String(Math.E));
                  setNewNumber(true);
                }}
                data-testid="button-e"
              >
                e
              </Button>

              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("1")}
                data-testid="button-1"
              >
                1
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("2")}
                data-testid="button-2"
              >
                2
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={() => handleNumber("3")}
                data-testid="button-3"
              >
                3
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg col-span-2 row-span-2"
                data-testid="button-equals"
              >
                =
              </Button>

              <Button
                variant="secondary"
                className="h-12 text-lg col-span-2"
                onClick={() => handleNumber("0")}
                data-testid="button-0"
              >
                0
              </Button>
              <Button
                variant="secondary"
                className="h-12 text-lg"
                onClick={handleDecimal}
                data-testid="button-decimal"
              >
                .
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </CalculatorLayout>
  );
}
