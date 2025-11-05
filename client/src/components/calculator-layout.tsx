import { Header } from "./header";
import { SEO } from "./seo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CalculatorLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon;
  children: React.ReactNode;
  keywords?: string;
}

export function CalculatorLayout({ title, description, icon: Icon, children, keywords }: CalculatorLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <SEO title={title} description={description} keywords={keywords} />
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
            </div>
          </div>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>

        {children}
      </div>
    </div>
  );
}
