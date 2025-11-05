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
import CapRateCalculator from "@/pages/calculators/cap-rate-calculator";
import InterestOnlyLoanCalculator from "@/pages/calculators/interest-only-loan-calculator";
import SBALoanCalculator from "@/pages/calculators/sba-loan-calculator";
import TimeAndHalfCalculator from "@/pages/calculators/time-and-half-calculator";
import OhioPaycheckCalculator from "@/pages/calculators/ohio-paycheck-calculator";
import DaveRamseyRetirementCalculator from "@/pages/calculators/dave-ramsey-retirement-calculator";
import APLangScoreCalculator from "@/pages/calculators/ap-lang-score-calculator";
import BoardFeetCalculator from "@/pages/calculators/board-feet-calculator";
import FreightClassCalculator from "@/pages/calculators/freight-class-calculator";
import ASQCalculator from "@/pages/calculators/asq-calculator";
import CorrectedCalciumCalculator from "@/pages/calculators/corrected-calcium-calculator";
import FFMICalculator from "@/pages/calculators/ffmi-calculator";
import DifferentialEquationCalculator from "@/pages/calculators/differential-equation-calculator";
import RacineCarreeCalculator from "@/pages/calculators/racine-carree-calculator";
import GrowGardenCalculator from "@/pages/calculators/grow-garden-calculator";
import SaturnReturnCalculator from "@/pages/calculators/saturn-return-calculator";
import RandomCountryGenerator from "@/pages/calculators/random-country-generator";
import PalworldBreedingCalculator from "@/pages/calculators/palworld-breeding-calculator";
import CubicYardCalculator from "@/pages/calculators/cubic-yard-calculator";
import CDInterestCalculator from "@/pages/calculators/cd-interest-calculator";
import FreelanceRateCalculator from "@/pages/calculators/freelance-rate-calculator";
import StairCalculator from "@/pages/calculators/stair-calculator";
import TerminusCalculator from "@/pages/calculators/terminus-calculator";
import VoltageDropCalculator from "@/pages/calculators/voltage-drop-calculator";
import AsphaltCalculator from "@/pages/calculators/asphalt-calculator";
import HomeAdditionCostCalculator from "@/pages/calculators/home-addition-cost-calculator";
import DaveRamseyInvestmentCalculator from "@/pages/calculators/dave-ramsey-investment-calculator";
import MarkupCalculator from "@/pages/calculators/markup-calculator";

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
      <Route path="/calculator/cap-rate" component={CapRateCalculator} />
      <Route path="/calculator/interest-only-loan" component={InterestOnlyLoanCalculator} />
      <Route path="/calculator/sba-loan" component={SBALoanCalculator} />
      <Route path="/calculator/time-and-half" component={TimeAndHalfCalculator} />
      <Route path="/calculator/ohio-paycheck" component={OhioPaycheckCalculator} />
      <Route path="/calculator/dave-ramsey-retirement" component={DaveRamseyRetirementCalculator} />
      <Route path="/calculator/ap-lang-score" component={APLangScoreCalculator} />
      <Route path="/calculator/board-feet" component={BoardFeetCalculator} />
      <Route path="/calculator/freight-class" component={FreightClassCalculator} />
      <Route path="/calculator/asq" component={ASQCalculator} />
      <Route path="/calculator/corrected-calcium" component={CorrectedCalciumCalculator} />
      <Route path="/calculator/ffmi" component={FFMICalculator} />
      <Route path="/calculator/differential-equation" component={DifferentialEquationCalculator} />
      <Route path="/calculator/racine-carree" component={RacineCarreeCalculator} />
      <Route path="/calculator/grow-garden" component={GrowGardenCalculator} />
      <Route path="/calculator/saturn-return" component={SaturnReturnCalculator} />
      <Route path="/calculator/random-country" component={RandomCountryGenerator} />
      <Route path="/calculator/palworld-breeding" component={PalworldBreedingCalculator} />
      <Route path="/calculator/cubic-yard" component={CubicYardCalculator} />
      <Route path="/calculator/cd-interest" component={CDInterestCalculator} />
      <Route path="/calculator/freelance-rate" component={FreelanceRateCalculator} />
      <Route path="/calculator/stair" component={StairCalculator} />
      <Route path="/calculator/terminus" component={TerminusCalculator} />
      <Route path="/calculator/voltage-drop" component={VoltageDropCalculator} />
      <Route path="/calculator/asphalt" component={AsphaltCalculator} />
      <Route path="/calculator/home-addition-cost" component={HomeAdditionCostCalculator} />
      <Route path="/calculator/dave-ramsey-investment" component={DaveRamseyInvestmentCalculator} />
      <Route path="/calculator/markup" component={MarkupCalculator} />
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
