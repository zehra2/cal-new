import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const countries = [
  { name: "United States", continent: "North America", capital: "Washington, D.C.", population: "331M" },
  { name: "Canada", continent: "North America", capital: "Ottawa", population: "38M" },
  { name: "Mexico", continent: "North America", capital: "Mexico City", population: "128M" },
  { name: "Brazil", continent: "South America", capital: "Brasília", population: "213M" },
  { name: "Argentina", continent: "South America", capital: "Buenos Aires", population: "45M" },
  { name: "United Kingdom", continent: "Europe", capital: "London", population: "67M" },
  { name: "France", continent: "Europe", capital: "Paris", population: "65M" },
  { name: "Germany", continent: "Europe", capital: "Berlin", population: "83M" },
  { name: "Italy", continent: "Europe", capital: "Rome", population: "60M" },
  { name: "Spain", continent: "Europe", capital: "Madrid", population: "47M" },
  { name: "Russia", continent: "Europe/Asia", capital: "Moscow", population: "144M" },
  { name: "China", continent: "Asia", capital: "Beijing", population: "1.4B" },
  { name: "India", continent: "Asia", capital: "New Delhi", population: "1.4B" },
  { name: "Japan", continent: "Asia", capital: "Tokyo", population: "126M" },
  { name: "South Korea", continent: "Asia", capital: "Seoul", population: "52M" },
  { name: "Thailand", continent: "Asia", capital: "Bangkok", population: "70M" },
  { name: "Vietnam", continent: "Asia", capital: "Hanoi", population: "98M" },
  { name: "Australia", continent: "Oceania", capital: "Canberra", population: "26M" },
  { name: "New Zealand", continent: "Oceania", capital: "Wellington", population: "5M" },
  { name: "Egypt", continent: "Africa", capital: "Cairo", population: "102M" },
  { name: "South Africa", continent: "Africa", capital: "Pretoria", population: "60M" },
  { name: "Nigeria", continent: "Africa", capital: "Abuja", population: "206M" },
  { name: "Kenya", continent: "Africa", capital: "Nairobi", population: "54M" },
  { name: "Morocco", continent: "Africa", capital: "Rabat", population: "37M" },
  { name: "Turkey", continent: "Europe/Asia", capital: "Ankara", population: "84M" },
  { name: "Saudi Arabia", continent: "Asia", capital: "Riyadh", population: "35M" },
  { name: "UAE", continent: "Asia", capital: "Abu Dhabi", population: "10M" },
  { name: "Israel", continent: "Asia", capital: "Jerusalem", population: "9M" },
  { name: "Greece", continent: "Europe", capital: "Athens", population: "11M" },
  { name: "Portugal", continent: "Europe", capital: "Lisbon", population: "10M" },
  { name: "Netherlands", continent: "Europe", capital: "Amsterdam", population: "17M" },
  { name: "Sweden", continent: "Europe", capital: "Stockholm", population: "10M" },
  { name: "Norway", continent: "Europe", capital: "Oslo", population: "5M" },
  { name: "Denmark", continent: "Europe", capital: "Copenhagen", population: "6M" },
  { name: "Finland", continent: "Europe", capital: "Helsinki", population: "6M" },
  { name: "Poland", continent: "Europe", capital: "Warsaw", population: "38M" },
  { name: "Czech Republic", continent: "Europe", capital: "Prague", population: "11M" },
  { name: "Austria", continent: "Europe", capital: "Vienna", population: "9M" },
  { name: "Switzerland", continent: "Europe", capital: "Bern", population: "9M" },
  { name: "Belgium", continent: "Europe", capital: "Brussels", population: "12M" },
  { name: "Ireland", continent: "Europe", capital: "Dublin", population: "5M" },
  { name: "Singapore", continent: "Asia", capital: "Singapore", population: "6M" },
  { name: "Malaysia", continent: "Asia", capital: "Kuala Lumpur", population: "33M" },
  { name: "Indonesia", continent: "Asia", capital: "Jakarta", population: "274M" },
  { name: "Philippines", continent: "Asia", capital: "Manila", population: "110M" },
  { name: "Chile", continent: "South America", capital: "Santiago", population: "19M" },
  { name: "Peru", continent: "South America", capital: "Lima", population: "33M" },
  { name: "Colombia", continent: "South America", capital: "Bogotá", population: "51M" },
];

export default function RandomCountryGenerator() {
  const [numberOfCountries, setNumberOfCountries] = useState("1");
  const [result, setResult] = useState<any[]>([]);

  const generate = () => {
    const count = Math.min(parseInt(numberOfCountries) || 1, countries.length);
    const shuffled = [...countries].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    setResult(selected);
  };

  return (
    <CalculatorLayout
      title="Random Country Generator"
      description="Generate random countries from around the world for games, learning, and travel inspiration."
      icon={Globe}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Generate Countries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="numberOfCountries">Number of Countries</Label>
              <Input
                id="numberOfCountries"
                type="number"
                min="1"
                max={countries.length}
                value={numberOfCountries}
                onChange={(e) => setNumberOfCountries(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Maximum: {countries.length} countries
              </p>
            </div>

            <Button onClick={generate} className="w-full">
              Generate Random Countries
            </Button>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Use Cases:</h4>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Geography learning & quizzes</li>
                <li>• Travel bucket list inspiration</li>
                <li>• Random game selections</li>
                <li>• Cultural exploration</li>
                <li>• Education and research</li>
              </ul>
            </div>

            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <p className="text-xs text-muted-foreground">
                Database includes {countries.length} countries from all continents with capitals and populations.
              </p>
            </div>
          </CardContent>
        </Card>

        {result.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Random Countries ({result.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.map((country, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-primary/10 border border-primary/20"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{country.name}</h3>
                      <div className="mt-2 space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Continent:</span>{" "}
                          <span className="font-medium">{country.continent}</span>
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Capital:</span>{" "}
                          <span className="font-medium">{country.capital}</span>
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Population:</span>{" "}
                          <span className="font-medium">{country.population}</span>
                        </p>
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-primary/30">
                      #{index + 1}
                    </span>
                  </div>
                </div>
              ))}

              <Button onClick={generate} variant="outline" className="w-full mt-4">
                Generate Again
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
