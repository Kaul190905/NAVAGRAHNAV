import {
  users,
  temples,
  stories,
  events,
  userFavorites,
  userEventRegistrations,
  userTempleVisits,
  crowdReports,
  type User,
  type UpsertUser,
  type Temple,
  type InsertTemple,
  type Story,
  type InsertStory,
  type Event,
  type InsertEvent,
  type UserFavorite,
  type InsertUserFavorite,
  type UserEventRegistration,
  type InsertUserEventRegistration,
  type UserTempleVisit,
  type InsertUserTempleVisit,
  type CrowdReport,
  type InsertCrowdReport,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Temple operations
  getAllTemples(): Promise<Temple[]>;
  getTemple(id: string): Promise<Temple | undefined>;
  createTemple(temple: InsertTemple): Promise<Temple>;
  updateTempleCrowdInfo(id: string, crowdLevel: string, waitTime: number): Promise<void>;
  
  // Story operations
  getStoriesByTemple(templeId: string): Promise<Story[]>;
  getStory(id: string): Promise<Story | undefined>;
  createStory(story: InsertStory): Promise<Story>;
  
  // Event operations
  getUpcomingEvents(): Promise<Event[]>;
  getOngoingEvents(): Promise<Event[]>;
  getEventsByTemple(templeId: string): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  
  // User interaction operations
  addUserFavorite(userId: string, templeId: string): Promise<UserFavorite>;
  removeUserFavorite(userId: string, templeId: string): Promise<void>;
  getUserFavorites(userId: string): Promise<Temple[]>;
  registerUserForEvent(userId: string, eventId: string): Promise<UserEventRegistration>;
  unregisterUserFromEvent(userId: string, eventId: string): Promise<void>;
  getUserEventRegistrations(userId: string): Promise<Event[]>;
  recordTempleVisit(userId: string, templeId: string): Promise<UserTempleVisit>;
  getUserTempleVisits(userId: string): Promise<Temple[]>;
  
  // Crowd reporting
  reportCrowd(report: InsertCrowdReport): Promise<CrowdReport>;
  getRecentCrowdReports(templeId: string): Promise<CrowdReport[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Temple operations
  async getAllTemples(): Promise<Temple[]> {
    return await db.select().from(temples).orderBy(temples.name);
  }

  async getTemple(id: string): Promise<Temple | undefined> {
    const [temple] = await db.select().from(temples).where(eq(temples.id, id));
    return temple;
  }

  async createTemple(temple: InsertTemple): Promise<Temple> {
    const [newTemple] = await db.insert(temples).values(temple).returning();
    return newTemple;
  }

  async updateTempleCrowdInfo(id: string, crowdLevel: string, waitTime: number): Promise<void> {
    await db
      .update(temples)
      .set({ 
        crowdLevel: crowdLevel as "low" | "moderate" | "high",
        waitTime,
        updatedAt: new Date()
      })
      .where(eq(temples.id, id));
  }

  // Story operations
  async getStoriesByTemple(templeId: string): Promise<Story[]> {
    return await db
      .select()
      .from(stories)
      .where(eq(stories.templeId, templeId))
      .orderBy(desc(stories.createdAt));
  }

  async getStory(id: string): Promise<Story | undefined> {
    const [story] = await db.select().from(stories).where(eq(stories.id, id));
    return story;
  }

  async createStory(story: InsertStory): Promise<Story> {
    const [newStory] = await db.insert(stories).values(story).returning();
    return newStory;
  }

  // Event operations
  async getUpcomingEvents(): Promise<Event[]> {
    return await db
      .select()
      .from(events)
      .where(gte(events.startTime, new Date()))
      .orderBy(events.startTime);
  }

  async getOngoingEvents(): Promise<Event[]> {
    const now = new Date();
    return await db
      .select()
      .from(events)
      .where(and(lte(events.startTime, now), gte(events.endTime, now)))
      .orderBy(events.startTime);
  }

  async getEventsByTemple(templeId: string): Promise<Event[]> {
    return await db
      .select()
      .from(events)
      .where(eq(events.templeId, templeId))
      .orderBy(events.startTime);
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  // User interaction operations
  async addUserFavorite(userId: string, templeId: string): Promise<UserFavorite> {
    const [favorite] = await db
      .insert(userFavorites)
      .values({ userId, templeId })
      .returning();
    return favorite;
  }

  async removeUserFavorite(userId: string, templeId: string): Promise<void> {
    await db
      .delete(userFavorites)
      .where(and(eq(userFavorites.userId, userId), eq(userFavorites.templeId, templeId)));
  }

  async getUserFavorites(userId: string): Promise<Temple[]> {
    const result = await db
      .select({ temple: temples })
      .from(userFavorites)
      .innerJoin(temples, eq(userFavorites.templeId, temples.id))
      .where(eq(userFavorites.userId, userId));
    
    return result.map(r => r.temple);
  }

  async registerUserForEvent(userId: string, eventId: string): Promise<UserEventRegistration> {
    const [registration] = await db
      .insert(userEventRegistrations)
      .values({ userId, eventId })
      .returning();
    
    // Update event attendee count
    await db
      .update(events)
      .set({ currentAttendees: sql`${events.currentAttendees} + 1` })
      .where(eq(events.id, eventId));
    
    return registration;
  }

  async unregisterUserFromEvent(userId: string, eventId: string): Promise<void> {
    await db
      .delete(userEventRegistrations)
      .where(and(eq(userEventRegistrations.userId, userId), eq(userEventRegistrations.eventId, eventId)));
    
    // Update event attendee count
    await db
      .update(events)
      .set({ currentAttendees: sql`${events.currentAttendees} - 1` })
      .where(eq(events.id, eventId));
  }

  async getUserEventRegistrations(userId: string): Promise<Event[]> {
    const result = await db
      .select({ event: events })
      .from(userEventRegistrations)
      .innerJoin(events, eq(userEventRegistrations.eventId, events.id))
      .where(eq(userEventRegistrations.userId, userId));
    
    return result.map(r => r.event);
  }

  async recordTempleVisit(userId: string, templeId: string): Promise<UserTempleVisit> {
    const [visit] = await db
      .insert(userTempleVisits)
      .values({ userId, templeId })
      .returning();
    return visit;
  }

  async getUserTempleVisits(userId: string): Promise<Temple[]> {
    const result = await db
      .select({ temple: temples })
      .from(userTempleVisits)
      .innerJoin(temples, eq(userTempleVisits.templeId, temples.id))
      .where(eq(userTempleVisits.userId, userId))
      .orderBy(desc(userTempleVisits.visitedAt));
    
    return result.map(r => r.temple);
  }

  // Crowd reporting
  async reportCrowd(report: InsertCrowdReport): Promise<CrowdReport> {
    const [crowdReport] = await db.insert(crowdReports).values(report).returning();
    
    // Update temple crowd info based on recent reports
    const recentReports = await this.getRecentCrowdReports(report.templeId);
    if (recentReports.length >= 3) {
      const avgWaitTime = Math.round(
        recentReports.reduce((sum, r) => sum + (r.waitTime || 0), 0) / recentReports.length
      );
      
      // Determine crowd level based on recent reports
      const crowdCounts = recentReports.reduce((acc, r) => {
        acc[r.crowdLevel] = (acc[r.crowdLevel] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const dominantCrowdLevel = Object.entries(crowdCounts)
        .sort(([,a], [,b]) => b - a)[0][0];
      
      await this.updateTempleCrowdInfo(report.templeId, dominantCrowdLevel, avgWaitTime);
    }
    
    return crowdReport;
  }

  async getRecentCrowdReports(templeId: string): Promise<CrowdReport[]> {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    return await db
      .select()
      .from(crowdReports)
      .where(and(eq(crowdReports.templeId, templeId), gte(crowdReports.reportedAt, oneHourAgo)))
      .orderBy(desc(crowdReports.reportedAt))
      .limit(10);
  }
}

export const storage = new DatabaseStorage();
