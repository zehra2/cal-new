import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { SEO } from "@/components/seo";
import { CalculatorCard } from "@/components/calculator-card";
import { calculators, categories } from "@/lib/calculators";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator } from "lucide-react";
import { SimpleCalculatorWidget } from "@/components/simple-calculator-widget";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCalculators = useMemo(() => {
    if (!searchQuery.trim()) return calculators;
    
    const query = searchQuery.toLowerCase();
    return calculators.filter(
      (calc) =>
        calc.name.toLowerCase().includes(query) ||
        calc.description.toLowerCase().includes(query) ||
        calc.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const groupedCalculators = useMemo(() => {
    const grouped: Record<string, typeof calculators> = {};
    filteredCalculators.forEach((calc) => {
      if (!grouped[calc.category]) {
        grouped[calc.category] = [];
      }
      grouped[calc.category].push(calc);
    });
    return grouped;
  }, [filteredCalculators]);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Free Online Calculators - Financial, Health, Math & More"
        description="Access 40+ free professional calculators for financial planning, health tracking, construction projects, and mathematical calculations. Fast, accurate, and easy to use."
        keywords="calculator, online calculator, financial calculator, mortgage calculator, loan calculator, health calculator, BMI calculator, construction calculator, math calculator"
      />
      <Header onSearch={setSearchQuery} showSearch={true} />
      
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex lg:justify-start justify-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Calculator className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center lg:text-left">
                Free Online Calculators
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-center lg:text-left">
                Access 40+ professional calculators for financial planning, health tracking, 
                construction, and mathematical calculations. Fast, accurate, and completely free.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <SimpleCalculatorWidget />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {searchQuery && (
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">
              Found {filteredCalculators.length} calculator{filteredCalculators.length !== 1 ? 's' : ''} 
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
        )}

        {!searchQuery && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {categories.map((category) => (
              <Card key={category.name} className="hover-elevate active-elevate-2 transition-all">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count} calculator{category.count !== 1 ? 's' : ''}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {Object.entries(groupedCalculators).map(([category, calcs]) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {calcs.map((calc) => (
                <CalculatorCard
                  key={calc.id}
                  title={calc.name}
                  description={calc.description}
                  icon={calc.icon}
                  path={calc.path}
                  category={calc.category}
                />
              ))}
            </div>
          </div>
        ))}

        {filteredCalculators.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No calculators found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
