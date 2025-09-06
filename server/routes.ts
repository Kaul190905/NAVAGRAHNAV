import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertTempleSchema,
  insertStorySchema,
  insertEventSchema,
  insertUserFavoriteSchema,
  insertCrowdReportSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Temple routes
  app.get('/api/temples', async (req, res) => {
    try {
      const temples = await storage.getAllTemples();
      res.json(temples);
    } catch (error) {
      console.error("Error fetching temples:", error);
      res.status(500).json({ message: "Failed to fetch temples" });
    }
  });

  app.get('/api/temples/:id', async (req, res) => {
    try {
      const temple = await storage.getTemple(req.params.id);
      if (!temple) {
        return res.status(404).json({ message: "Temple not found" });
      }
      res.json(temple);
    } catch (error) {
      console.error("Error fetching temple:", error);
      res.status(500).json({ message: "Failed to fetch temple" });
    }
  });

  app.post('/api/temples', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertTempleSchema.parse(req.body);
      const temple = await storage.createTemple(validatedData);
      res.status(201).json(temple);
    } catch (error) {
      console.error("Error creating temple:", error);
      res.status(400).json({ message: "Invalid temple data" });
    }
  });

  // Story routes
  app.get('/api/temples/:id/stories', async (req, res) => {
    try {
      const stories = await storage.getStoriesByTemple(req.params.id);
      res.json(stories);
    } catch (error) {
      console.error("Error fetching stories:", error);
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  app.get('/api/stories/:id', async (req, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      res.json(story);
    } catch (error) {
      console.error("Error fetching story:", error);
      res.status(500).json({ message: "Failed to fetch story" });
    }
  });

  app.post('/api/stories', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertStorySchema.parse(req.body);
      const story = await storage.createStory(validatedData);
      res.status(201).json(story);
    } catch (error) {
      console.error("Error creating story:", error);
      res.status(400).json({ message: "Invalid story data" });
    }
  });

  // Event routes
  app.get('/api/events/upcoming', async (req, res) => {
    try {
      const events = await storage.getUpcomingEvents();
      res.json(events);
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
      res.status(500).json({ message: "Failed to fetch upcoming events" });
    }
  });

  app.get('/api/events/ongoing', async (req, res) => {
    try {
      const events = await storage.getOngoingEvents();
      res.json(events);
    } catch (error) {
      console.error("Error fetching ongoing events:", error);
      res.status(500).json({ message: "Failed to fetch ongoing events" });
    }
  });

  app.get('/api/temples/:id/events', async (req, res) => {
    try {
      const events = await storage.getEventsByTemple(req.params.id);
      res.json(events);
    } catch (error) {
      console.error("Error fetching temple events:", error);
      res.status(500).json({ message: "Failed to fetch temple events" });
    }
  });

  app.get('/api/events/:id', async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      console.error("Error fetching event:", error);
      res.status(500).json({ message: "Failed to fetch event" });
    }
  });

  app.post('/api/events', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(400).json({ message: "Invalid event data" });
    }
  });

  // User interaction routes
  app.get('/api/user/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favorites = await storage.getUserFavorites(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching user favorites:", error);
      res.status(500).json({ message: "Failed to fetch user favorites" });
    }
  });

  app.post('/api/user/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { templeId } = req.body;
      const favorite = await storage.addUserFavorite(userId, templeId);
      res.status(201).json(favorite);
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(400).json({ message: "Failed to add favorite" });
    }
  });

  app.delete('/api/user/favorites/:templeId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.removeUserFavorite(userId, req.params.templeId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(400).json({ message: "Failed to remove favorite" });
    }
  });

  app.get('/api/user/events', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const events = await storage.getUserEventRegistrations(userId);
      res.json(events);
    } catch (error) {
      console.error("Error fetching user events:", error);
      res.status(500).json({ message: "Failed to fetch user events" });
    }
  });

  app.post('/api/user/events/:eventId/register', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const registration = await storage.registerUserForEvent(userId, req.params.eventId);
      res.status(201).json(registration);
    } catch (error) {
      console.error("Error registering for event:", error);
      res.status(400).json({ message: "Failed to register for event" });
    }
  });

  app.delete('/api/user/events/:eventId/register', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.unregisterUserFromEvent(userId, req.params.eventId);
      res.status(204).send();
    } catch (error) {
      console.error("Error unregistering from event:", error);
      res.status(400).json({ message: "Failed to unregister from event" });
    }
  });

  app.get('/api/user/visits', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const visits = await storage.getUserTempleVisits(userId);
      res.json(visits);
    } catch (error) {
      console.error("Error fetching temple visits:", error);
      res.status(500).json({ message: "Failed to fetch temple visits" });
    }
  });

  app.post('/api/user/visits', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { templeId } = req.body;
      const visit = await storage.recordTempleVisit(userId, templeId);
      res.status(201).json(visit);
    } catch (error) {
      console.error("Error recording temple visit:", error);
      res.status(400).json({ message: "Failed to record temple visit" });
    }
  });

  // Crowd reporting routes
  app.post('/api/crowd-reports', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertCrowdReportSchema.parse({
        ...req.body,
        userId
      });
      const report = await storage.reportCrowd(validatedData);
      res.status(201).json(report);
    } catch (error) {
      console.error("Error creating crowd report:", error);
      res.status(400).json({ message: "Invalid crowd report data" });
    }
  });

  app.get('/api/temples/:id/crowd-reports', async (req, res) => {
    try {
      const reports = await storage.getRecentCrowdReports(req.params.id);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching crowd reports:", error);
      res.status(500).json({ message: "Failed to fetch crowd reports" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
