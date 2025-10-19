import { Link } from "wouter";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CalculatorCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  category?: string;
}

export function CalculatorCard({ title, description, icon: Icon, path }: CalculatorCardProps) {
  return (
    <Link href={path} data-testid={`link-calculator-${path.replace(/\//g, '-')}`}>
      <Card className="h-full hover-elevate active-elevate-2 transition-all cursor-pointer group">
        <CardHeader className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                {title}
              </CardTitle>
              <CardDescription className="mt-1.5 line-clamp-2">
                {description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
