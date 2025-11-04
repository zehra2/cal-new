import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCalculationHistorySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/calculators", async (req, res) => {
    try {
      const calculators = await storage.getAllCalculators();
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch calculators" });
    }
  });

  app.get("/api/calculators/:id", async (req, res) => {
    try {
      const calculator = await storage.getCalculatorById(req.params.id);
      if (!calculator) {
        return res.status(404).json({ error: "Calculator not found" });
      }
      res.json(calculator);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch calculator" });
    }
  });

  app.get("/api/history", async (req, res) => {
    try {
      const calculatorId = req.query.calculatorId as string | undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const history = await storage.getCalculationHistory(calculatorId, limit);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch calculation history" });
    }
  });

  app.post("/api/history", async (req, res) => {
    try {
      const validatedData = insertCalculationHistorySchema.parse(req.body);
      const history = await storage.createCalculationHistory(validatedData);
      res.status(201).json(history);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create calculation history" });
      }
    }
  });

  app.delete("/api/history", async (req, res) => {
    try {
      const calculatorId = req.query.calculatorId as string | undefined;
      await storage.clearCalculationHistory(calculatorId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to clear calculation history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
