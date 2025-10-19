import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Calendar as CalendarIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { differenceInDays, differenceInMonths, differenceInYears, addDays, subDays, format } from "date-fns";

export default function DateCalculator() {
  const [tab, setTab] = useState("difference");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [baseDate, setBaseDate] = useState("");
  const [daysToAdd, setDaysToAdd] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculateDifference = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const days = Math.abs(differenceInDays(end, start));
    const months = Math.abs(differenceInMonths(end, start));
    const years = Math.abs(differenceInYears(end, start));
    const weeks = Math.floor(days / 7);

    setResult({
      type: "difference",
      days,
      weeks,
      months,
      years,
    });
  };

  const calculateAddDays = () => {
    const base = new Date(baseDate);
    const days = parseInt(daysToAdd);
    const newDate = days >= 0 ? addDays(base, days) : subDays(base, Math.abs(days));

    setResult({
      type: "add",
      date: format(newDate, "MMMM dd, yyyy"),
      dayOfWeek: format(newDate, "EEEE"),
    });
  };

  return (
    <CalculatorLayout
      title="Date Calculator"
      description="Calculate the difference between dates or add/subtract days from a date."
      icon={CalendarIcon}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Date Operations</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="difference" data-testid="tab-difference">Difference</TabsTrigger>
                <TabsTrigger value="add" data-testid="tab-add">Add/Subtract</TabsTrigger>
              </TabsList>

              <TabsContent value="difference" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    data-testid="input-start-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    data-testid="input-end-date"
                  />
                </div>
                <Button onClick={calculateDifference} className="w-full" data-testid="button-calculate">
                  Calculate Difference
                </Button>
              </TabsContent>

              <TabsContent value="add" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="baseDate">Starting Date</Label>
                  <Input
                    id="baseDate"
                    type="date"
                    value={baseDate}
                    onChange={(e) => setBaseDate(e.target.value)}
                    data-testid="input-base-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="daysToAdd">Days to Add/Subtract</Label>
                  <Input
                    id="daysToAdd"
                    type="number"
                    placeholder="Use negative numbers to subtract"
                    value={daysToAdd}
                    onChange={(e) => setDaysToAdd(e.target.value)}
                    data-testid="input-days"
                  />
                  <p className="text-xs text-muted-foreground">
                    Use negative numbers to subtract days
                  </p>
                </div>
                <Button onClick={calculateAddDays} className="w-full" data-testid="button-calculate">
                  Calculate Date
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {result.type === "difference" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Total Days</p>
                    <p className="text-4xl font-bold font-mono text-primary" data-testid="text-days">
                      {result.days}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-sm text-muted-foreground">Weeks</span>
                      <span className="font-semibold font-mono">{result.weeks}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-sm text-muted-foreground">Months</span>
                      <span className="font-semibold font-mono">{result.months}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Years</span>
                      <span className="font-semibold font-mono">{result.years}</span>
                    </div>
                  </div>
                </div>
              )}

              {result.type === "add" && (
                <div className="space-y-4">
                  <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Result Date</p>
                    <p className="text-2xl font-bold text-primary mb-1" data-testid="text-result-date">
                      {result.date}
                    </p>
                    <p className="text-sm text-muted-foreground">{result.dayOfWeek}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
