import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMonumentSchema, insertSourceSchema, insertPhotoSchema, insertPhotoVerificationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Monument routes
  app.get("/api/monuments", async (req, res) => {
    try {
      const { search, region, era, category, hasPhotos } = req.query;
      const filters = {
        search: search as string,
        region: region as string,
        era: era as string,
        category: category as string,
        hasPhotos: hasPhotos === "true",
      };
      
      const monuments = await storage.getMonuments(filters);
      res.json(monuments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch monuments" });
    }
  });

  app.get("/api/monuments/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const monument = await storage.getMonument(id);
      
      if (!monument) {
        return res.status(404).json({ message: "Monument not found" });
      }
      
      res.json(monument);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch monument" });
    }
  });

  app.post("/api/monuments", async (req, res) => {
    try {
      const validatedData = insertMonumentSchema.parse(req.body);
      const monument = await storage.createMonument(validatedData);
      res.status(201).json(monument);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid monument data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create monument" });
    }
  });

  app.put("/api/monuments/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertMonumentSchema.partial().parse(req.body);
      const monument = await storage.updateMonument(id, validatedData);
      
      if (!monument) {
        return res.status(404).json({ message: "Monument not found" });
      }
      
      res.json(monument);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid monument data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update monument" });
    }
  });

  app.delete("/api/monuments/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteMonument(id);
      
      if (!success) {
        return res.status(404).json({ message: "Monument not found" });
      }
      
      res.json({ message: "Monument deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete monument" });
    }
  });

  // Source routes
  app.get("/api/monuments/:monumentId/sources", async (req, res) => {
    try {
      const monumentId = parseInt(req.params.monumentId);
      const sources = await storage.getSourcesByMonument(monumentId);
      res.json(sources);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sources" });
    }
  });

  app.post("/api/sources", async (req, res) => {
    try {
      const validatedData = insertSourceSchema.parse(req.body);
      const source = await storage.createSource(validatedData);
      res.status(201).json(source);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid source data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create source" });
    }
  });

  app.put("/api/sources/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertSourceSchema.partial().parse(req.body);
      const source = await storage.updateSource(id, validatedData);
      
      if (!source) {
        return res.status(404).json({ message: "Source not found" });
      }
      
      res.json(source);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid source data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update source" });
    }
  });

  app.delete("/api/sources/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteSource(id);
      
      if (!success) {
        return res.status(404).json({ message: "Source not found" });
      }
      
      res.json({ message: "Source deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete source" });
    }
  });

  // Photo routes
  app.get("/api/monuments/:monumentId/photos", async (req, res) => {
    try {
      const monumentId = parseInt(req.params.monumentId);
      const photos = await storage.getPhotosByMonument(monumentId);
      res.json(photos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch photos" });
    }
  });

  app.post("/api/photos", async (req, res) => {
    try {
      const validatedData = insertPhotoSchema.parse(req.body);
      const photo = await storage.createPhoto(validatedData);
      res.status(201).json(photo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid photo data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create photo" });
    }
  });

  app.put("/api/photos/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertPhotoSchema.partial().parse(req.body);
      const photo = await storage.updatePhoto(id, validatedData);
      
      if (!photo) {
        return res.status(404).json({ message: "Photo not found" });
      }
      
      res.json(photo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid photo data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update photo" });
    }
  });

  app.delete("/api/photos/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deletePhoto(id);
      
      if (!success) {
        return res.status(404).json({ message: "Photo not found" });
      }
      
      res.json({ message: "Photo deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete photo" });
    }
  });

  app.get("/api/admin/photos/pending", async (req, res) => {
    try {
      const photos = await storage.getPendingPhotos();
      res.json(photos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pending photos" });
    }
  });

  // Photo verification routes
  app.post("/api/photos/:photoId/verify", async (req, res) => {
    try {
      const photoId = parseInt(req.params.photoId);
      const validatedData = insertPhotoVerificationSchema.parse({
        ...req.body,
        photoId,
      });
      const verification = await storage.verifyPhoto(validatedData);
      res.status(201).json(verification);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid verification data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to verify photo" });
    }
  });

  app.get("/api/photos/:photoId/verifications", async (req, res) => {
    try {
      const photoId = parseInt(req.params.photoId);
      const verifications = await storage.getPhotoVerifications(photoId);
      res.json(verifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch verifications" });
    }
  });

  // Admin stats
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin stats" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
