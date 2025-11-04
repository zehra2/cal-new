import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours } from "date-fns";

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const birth = new Date(birthDate);
    const today = new Date();

    const years = differenceInYears(today, birth);
    const months = differenceInMonths(today, birth) % 12;
    
    const yearMonthDate = new Date(birth);
    yearMonthDate.setFullYear(birth.getFullYear() + years);
    yearMonthDate.setMonth(birth.getMonth() + months);
    const days = differenceInDays(today, yearMonthDate);

    const totalDays = differenceInDays(today, birth);
    const totalHours = differenceInHours(today, birth);
    const totalMonths = differenceInMonths(today, birth);

    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBirthday = differenceInDays(nextBirthday, today);

    setResult({
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMonths,
      daysUntilBirthday,
    });
  };

  return (
    <CalculatorLayout
      title="Age Calculator"
      description="Calculate your exact age in years, months, days, and more."
      icon={User}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Birth Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="birthDate">Date of Birth</Label>
              <Input
                id="birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                data-testid="input-birth-date"
              />
            </div>

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate Age
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your Age</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Current Age</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-age">
                  {result.years} years, {result.months} months, {result.days} days
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-sm">You have lived:</p>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Total Months</span>
                  <span className="font-semibold font-mono">{result.totalMonths.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Total Days</span>
                  <span className="font-semibold font-mono">{result.totalDays.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Total Hours</span>
                  <span className="font-semibold font-mono">{result.totalHours.toLocaleString()}</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm font-semibold mb-1">Next Birthday</p>
                <p className="text-lg font-mono">
                  {result.daysUntilBirthday} days to go
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
