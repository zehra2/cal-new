import {
  type Calculator,
  type InsertCalculator,
  type CalculationHistory,
  type InsertCalculationHistory,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllCalculators(): Promise<Calculator[]>;
  getCalculatorById(id: string): Promise<Calculator | undefined>;
  createCalculator(calculator: InsertCalculator): Promise<Calculator>;
  
  getCalculationHistory(calculatorId?: string, limit?: number): Promise<CalculationHistory[]>;
  createCalculationHistory(history: InsertCalculationHistory): Promise<CalculationHistory>;
  clearCalculationHistory(calculatorId?: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private calculators: Map<string, Calculator>;
  private calculationHistory: CalculationHistory[];

  constructor() {
    this.calculators = new Map();
    this.calculationHistory = [];
    this.initializeCalculators();
  }

  private initializeCalculators() {
    const defaultCalculators: Calculator[] = [
      {
        id: "mortgage",
        name: "Mortgage Calculator",
        category: "Financial",
        description: "Calculate monthly mortgage payments, total interest, and create an amortization schedule.",
        icon: "Home",
        path: "/calculator/mortgage",
      },
      {
        id: "loan",
        name: "Loan Calculator",
        category: "Financial",
        description: "Determine monthly loan payments and total interest for personal or auto loans.",
        icon: "DollarSign",
        path: "/calculator/loan",
      },
      {
        id: "interest",
        name: "Interest Calculator",
        category: "Financial",
        description: "Calculate simple and compound interest on your savings or investments.",
        icon: "TrendingUp",
        path: "/calculator/interest",
      },
      {
        id: "retirement",
        name: "Retirement Calculator",
        category: "Financial",
        description: "Plan your retirement savings and estimate how much you'll need.",
        icon: "PiggyBank",
        path: "/calculator/retirement",
      },
      {
        id: "tip",
        name: "Tip Calculator",
        category: "Financial",
        description: "Quickly calculate tips and split bills among multiple people.",
        icon: "Receipt",
        path: "/calculator/tip",
      },
      {
        id: "bmi",
        name: "BMI Calculator",
        category: "Health & Fitness",
        description: "Calculate your Body Mass Index and find out your healthy weight range.",
        icon: "Scale",
        path: "/calculator/bmi",
      },
      {
        id: "calorie",
        name: "Calorie Calculator",
        category: "Health & Fitness",
        description: "Estimate daily calorie needs based on your activity level and goals.",
        icon: "Activity",
        path: "/calculator/calorie",
      },
      {
        id: "body-fat",
        name: "Body Fat Calculator",
        category: "Health & Fitness",
        description: "Estimate your body fat percentage using various measurement methods.",
        icon: "Heart",
        path: "/calculator/body-fat",
      },
      {
        id: "ideal-weight",
        name: "Ideal Weight Calculator",
        category: "Health & Fitness",
        description: "Find your ideal body weight based on height, gender, and frame size.",
        icon: "Target",
        path: "/calculator/ideal-weight",
      },
      {
        id: "basic",
        name: "Basic Calculator",
        category: "Math",
        description: "Perform basic arithmetic operations like addition, subtraction, multiplication, and division.",
        icon: "Calculator",
        path: "/calculator/basic",
      },
      {
        id: "scientific",
        name: "Scientific Calculator",
        category: "Math",
        description: "Advanced calculator with trigonometric, logarithmic, and exponential functions.",
        icon: "FlaskConical",
        path: "/calculator/scientific",
      },
      {
        id: "percentage",
        name: "Percentage Calculator",
        category: "Math",
        description: "Calculate percentages, percentage increase/decrease, and find what percent one number is of another.",
        icon: "Percent",
        path: "/calculator/percentage",
      },
      {
        id: "date",
        name: "Date Calculator",
        category: "Math",
        description: "Calculate the difference between two dates or add/subtract days from a date.",
        icon: "Calendar",
        path: "/calculator/date",
      },
      {
        id: "age",
        name: "Age Calculator",
        category: "Other",
        description: "Calculate your exact age in years, months, and days.",
        icon: "User",
        path: "/calculator/age",
      },
      {
        id: "gpa",
        name: "GPA Calculator",
        category: "Other",
        description: "Calculate your Grade Point Average based on your course grades.",
        icon: "GraduationCap",
        path: "/calculator/gpa",
      },
      {
        id: "random",
        name: "Random Number Generator",
        category: "Other",
        description: "Generate random numbers within a specified range.",
        icon: "Dices",
        path: "/calculator/random",
      },
    ];

    defaultCalculators.forEach((calc) => {
      this.calculators.set(calc.id, calc);
    });
  }

  async getAllCalculators(): Promise<Calculator[]> {
    return Array.from(this.calculators.values());
  }

  async getCalculatorById(id: string): Promise<Calculator | undefined> {
    return this.calculators.get(id);
  }

  async createCalculator(insertCalculator: InsertCalculator): Promise<Calculator> {
    const id = insertCalculator.name.toLowerCase().replace(/\s+/g, "-");
    const calculator: Calculator = { id, ...insertCalculator };
    this.calculators.set(id, calculator);
    return calculator;
  }

  async getCalculationHistory(calculatorId?: string, limit: number = 50): Promise<CalculationHistory[]> {
    let history = this.calculationHistory;

    if (calculatorId) {
      history = history.filter((h) => h.calculatorId === calculatorId);
    }

    return history
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  async createCalculationHistory(
    insertHistory: InsertCalculationHistory
  ): Promise<CalculationHistory> {
    const id = randomUUID();
    const history: CalculationHistory = {
      id,
      ...insertHistory,
      timestamp: new Date(),
    };
    this.calculationHistory.push(history);
    return history;
  }

  async clearCalculationHistory(calculatorId?: string): Promise<void> {
    if (calculatorId) {
      this.calculationHistory = this.calculationHistory.filter(
        (h) => h.calculatorId !== calculatorId
      );
    } else {
      this.calculationHistory = [];
    }
  }
}

export const storage = new MemStorage();
