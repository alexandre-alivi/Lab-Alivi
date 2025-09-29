import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDentalOrderSchema, type DentalOrder } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Save dental order
  app.post("/api/dental-orders", async (req, res) => {
    try {
      const validatedData = insertDentalOrderSchema.parse(req.body);
      const dentalOrder: DentalOrder = {
        ...validatedData,
        timestamp: new Date().toISOString(),
      };
      
      // In a real app, you would save to database here
      // For now, we'll just return the data with timestamp
      res.json({ success: true, data: dentalOrder });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid data" 
      });
    }
  });

  // Get dental orders (for future implementation)
  app.get("/api/dental-orders", async (req, res) => {
    // Future: Return saved orders from database
    res.json({ success: true, data: [] });
  });

  const httpServer = createServer(app);
  return httpServer;
}
