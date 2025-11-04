import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import MortgageCalculator from "@/pages/calculators/mortgage-calculator";
import LoanCalculator from "@/pages/calculators/loan-calculator";
import InterestCalculator from "@/pages/calculators/interest-calculator";
import RetirementCalculator from "@/pages/calculators/retirement-calculator";
import TipCalculator from "@/pages/calculators/tip-calculator";
import BMICalculator from "@/pages/calculators/bmi-calculator";
import CalorieCalculator from "@/pages/calculators/calorie-calculator";
import BodyFatCalculator from "@/pages/calculators/body-fat-calculator";
import IdealWeightCalculator from "@/pages/calculators/ideal-weight-calculator";
import BasicCalculator from "@/pages/calculators/basic-calculator";
import ScientificCalculator from "@/pages/calculators/scientific-calculator";
import PercentageCalculator from "@/pages/calculators/percentage-calculator";
import DateCalculator from "@/pages/calculators/date-calculator";
import AgeCalculator from "@/pages/calculators/age-calculator";
import GPACalculator from "@/pages/calculators/gpa-calculator";
import RandomGenerator from "@/pages/calculators/random-generator";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/calculator/mortgage" component={MortgageCalculator} />
      <Route path="/calculator/loan" component={LoanCalculator} />
      <Route path="/calculator/interest" component={InterestCalculator} />
      <Route path="/calculator/retirement" component={RetirementCalculator} />
      <Route path="/calculator/tip" component={TipCalculator} />
      <Route path="/calculator/bmi" component={BMICalculator} />
      <Route path="/calculator/calorie" component={CalorieCalculator} />
      <Route path="/calculator/body-fat" component={BodyFatCalculator} />
      <Route path="/calculator/ideal-weight" component={IdealWeightCalculator} />
      <Route path="/calculator/basic" component={BasicCalculator} />
      <Route path="/calculator/scientific" component={ScientificCalculator} />
      <Route path="/calculator/percentage" component={PercentageCalculator} />
      <Route path="/calculator/date" component={DateCalculator} />
      <Route path="/calculator/age" component={AgeCalculator} />
      <Route path="/calculator/gpa" component={GPACalculator} />
      <Route path="/calculator/random" component={RandomGenerator} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
