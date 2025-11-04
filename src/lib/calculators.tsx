import {
  Calculator,
  DollarSign,
  Home,
  PiggyBank,
  TrendingUp,
  Receipt,
  Heart,
  Activity,
  Scale,
  Target,
  Hash,
  Percent,
  Calendar,
  FlaskConical,
  User,
  GraduationCap,
  Dices,
} from "lucide-react";

export interface CalculatorInfo {
  id: string;
  name: string;
  description: string;
  icon: any;
  path: string;
  category: string;
}

export const calculators: CalculatorInfo[] = [
  {
    id: "mortgage",
    name: "Mortgage Calculator",
    description: "Calculate monthly mortgage payments, total interest, and create an amortization schedule.",
    icon: Home,
    path: "/calculator/mortgage",
    category: "Financial",
  },
  {
    id: "loan",
    name: "Loan Calculator",
    description: "Determine monthly loan payments and total interest for personal or auto loans.",
    icon: DollarSign,
    path: "/calculator/loan",
    category: "Financial",
  },
  {
    id: "interest",
    name: "Interest Calculator",
    description: "Calculate simple and compound interest on your savings or investments.",
    icon: TrendingUp,
    path: "/calculator/interest",
    category: "Financial",
  },
  {
    id: "retirement",
    name: "Retirement Calculator",
    description: "Plan your retirement savings and estimate how much you'll need.",
    icon: PiggyBank,
    path: "/calculator/retirement",
    category: "Financial",
  },
  {
    id: "tip",
    name: "Tip Calculator",
    description: "Quickly calculate tips and split bills among multiple people.",
    icon: Receipt,
    path: "/calculator/tip",
    category: "Financial",
  },
  {
    id: "bmi",
    name: "BMI Calculator",
    description: "Calculate your Body Mass Index and find out your healthy weight range.",
    icon: Scale,
    path: "/calculator/bmi",
    category: "Health & Fitness",
  },
  {
    id: "calorie",
    name: "Calorie Calculator",
    description: "Estimate daily calorie needs based on your activity level and goals.",
    icon: Activity,
    path: "/calculator/calorie",
    category: "Health & Fitness",
  },
  {
    id: "body-fat",
    name: "Body Fat Calculator",
    description: "Estimate your body fat percentage using various measurement methods.",
    icon: Heart,
    path: "/calculator/body-fat",
    category: "Health & Fitness",
  },
  {
    id: "ideal-weight",
    name: "Ideal Weight Calculator",
    description: "Find your ideal body weight based on height, gender, and frame size.",
    icon: Target,
    path: "/calculator/ideal-weight",
    category: "Health & Fitness",
  },
  {
    id: "basic",
    name: "Basic Calculator",
    description: "Perform basic arithmetic operations like addition, subtraction, multiplication, and division.",
    icon: Calculator,
    path: "/calculator/basic",
    category: "Math",
  },
  {
    id: "scientific",
    name: "Scientific Calculator",
    description: "Advanced calculator with trigonometric, logarithmic, and exponential functions.",
    icon: FlaskConical,
    path: "/calculator/scientific",
    category: "Math",
  },
  {
    id: "percentage",
    name: "Percentage Calculator",
    description: "Calculate percentages, percentage increase/decrease, and find what percent one number is of another.",
    icon: Percent,
    path: "/calculator/percentage",
    category: "Math",
  },
  {
    id: "date",
    name: "Date Calculator",
    description: "Calculate the difference between two dates or add/subtract days from a date.",
    icon: Calendar,
    path: "/calculator/date",
    category: "Math",
  },
  {
    id: "age",
    name: "Age Calculator",
    description: "Calculate your exact age in years, months, and days.",
    icon: User,
    path: "/calculator/age",
    category: "Other",
  },
  {
    id: "gpa",
    name: "GPA Calculator",
    description: "Calculate your Grade Point Average based on your course grades.",
    icon: GraduationCap,
    path: "/calculator/gpa",
    category: "Other",
  },
  {
    id: "random",
    name: "Random Number Generator",
    description: "Generate random numbers within a specified range.",
    icon: Dices,
    path: "/calculator/random",
    category: "Other",
  },
];

export const categories = [
  { name: "Financial", count: calculators.filter((c) => c.category === "Financial").length },
  { name: "Health & Fitness", count: calculators.filter((c) => c.category === "Health & Fitness").length },
  { name: "Math", count: calculators.filter((c) => c.category === "Math").length },
  { name: "Other", count: calculators.filter((c) => c.category === "Other").length },
];

export function getCalculatorsByCategory(category: string): CalculatorInfo[] {
  return calculators.filter((c) => c.category === category);
}

export function getCalculatorById(id: string): CalculatorInfo | undefined {
  return calculators.find((c) => c.id === id);
}
