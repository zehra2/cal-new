import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Calculator metadata table
export const calculators = pgTable("calculators", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  path: text("path").notNull(),
});

// Calculation history table
export const calculationHistory = pgTable("calculation_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  calculatorId: varchar("calculator_id").notNull(),
  inputs: jsonb("inputs").notNull(),
  result: jsonb("result").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertCalculatorSchema = createInsertSchema(calculators).omit({ id: true });
export const insertCalculationHistorySchema = createInsertSchema(calculationHistory).omit({ id: true, timestamp: true });

export type Calculator = typeof calculators.$inferSelect;
export type InsertCalculator = z.infer<typeof insertCalculatorSchema>;
export type CalculationHistory = typeof calculationHistory.$inferSelect;
export type InsertCalculationHistory = z.infer<typeof insertCalculationHistorySchema>;

// Calculator input/output types
export const mortgageResultSchema = z.object({
  monthlyPayment: z.number(),
  totalPayment: z.number(),
  totalInterest: z.number(),
  schedule: z.array(z.object({
    month: z.number(),
    payment: z.number(),
    principal: z.number(),
    interest: z.number(),
    balance: z.number(),
  })).optional(),
});

export const loanResultSchema = z.object({
  monthlyPayment: z.number(),
  totalPayment: z.number(),
  totalInterest: z.number(),
});

export const bmiResultSchema = z.object({
  bmi: z.number(),
  category: z.string(),
  healthyRange: z.object({
    min: z.number(),
    max: z.number(),
  }),
});

export const calorieResultSchema = z.object({
  bmr: z.number(),
  maintenanceCalories: z.number(),
  mildWeightLoss: z.number(),
  weightLoss: z.number(),
  extremeWeightLoss: z.number(),
  mildWeightGain: z.number(),
  weightGain: z.number(),
  extremeWeightGain: z.number(),
});

export type MortgageResult = z.infer<typeof mortgageResultSchema>;
export type LoanResult = z.infer<typeof loanResultSchema>;
export type BMIResult = z.infer<typeof bmiResultSchema>;
export type CalorieResult = z.infer<typeof calorieResultSchema>;
