import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get student progress by ID - External API endpoint
  app.get("/api/students/:id/progress", async (req, res) => {
    try {
      const { id } = req.params;
      const progress = await storage.getStudentProgress(id);
      
      if (!progress) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      res.json(progress);
    } catch (error) {
      console.error("Error fetching student progress:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get user by ID
  app.get("/api/users/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Create/register user (no password required)
  app.post("/api/users", async (req, res) => {
    try {
      const schema = z.object({
        name: z.string().min(2),
        role: z.enum(["student", "teacher"]).default("student"),
        icon: z.string().optional(),
      });
      
      const data = schema.parse(req.body);
      
      // Generate a unique username from name + random suffix
      const username = `${data.name.toLowerCase().replace(/\s+/g, '_')}_${Date.now().toString(36)}`;
      
      const user = await storage.createUser({
        username,
        displayName: data.name,
        role: data.role,
        avatarIcon: data.icon,
      });
      
      res.status(201).json({
        id: user.id,
        name: user.displayName,
        role: user.role,
        icon: user.avatarIcon,
        createdAt: user.createdAt,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Mark video as complete
  app.post("/api/progress/video", async (req, res) => {
    try {
      const schema = z.object({
        userId: z.string(),
        lessonId: z.string(),
        week: z.number().min(1).max(52),
        audience: z.enum(["core", "student", "teacher"]),
        videoIndex: z.number().min(0).max(2),
      });
      
      const data = schema.parse(req.body);
      const progress = await storage.markVideoComplete(
        data.userId,
        data.lessonId,
        data.week,
        data.audience,
        data.videoIndex
      );
      
      res.json(progress);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error marking video complete:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get user's lesson progress
  app.get("/api/users/:id/lessons", async (req, res) => {
    try {
      const { id } = req.params;
      const progress = await storage.getUserProgress(id);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching lesson progress:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get user's achievements
  app.get("/api/users/:id/achievements", async (req, res) => {
    try {
      const { id } = req.params;
      const achievements = await storage.getAchievements(id);
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get all students (for teacher view)
  app.get("/api/students", async (req, res) => {
    try {
      // For now, return a placeholder - could be expanded to list all students
      res.json({ message: "Use /api/students/:id/progress to get individual student progress" });
    } catch (error) {
      console.error("Error fetching students:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
