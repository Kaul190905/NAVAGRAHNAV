import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Temples table
export const temples = pgTable("temples", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  nameHindi: varchar("name_hindi"),
  nameMarathi: varchar("name_marathi"),
  description: text("description"),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  address: text("address"),
  imageUrl: varchar("image_url"),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  isJyotirlinga: boolean("is_jyotirlinga").default(false),
  crowdLevel: varchar("crowd_level", { enum: ["low", "moderate", "high"] }).default("moderate"),
  waitTime: integer("wait_time"), // in minutes
  openTime: varchar("open_time"),
  closeTime: varchar("close_time"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Stories table
export const stories = pgTable("stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templeId: varchar("temple_id").references(() => temples.id),
  title: varchar("title").notNull(),
  titleHindi: varchar("title_hindi"),
  titleMarathi: varchar("title_marathi"),
  content: text("content").notNull(),
  contentHindi: text("content_hindi"),
  contentMarathi: text("content_marathi"),
  audioUrlEn: varchar("audio_url_en"),
  audioUrlHi: varchar("audio_url_hi"),
  audioUrlMr: varchar("audio_url_mr"),
  duration: integer("duration"), // in seconds
  imageUrl: varchar("image_url"),
  category: varchar("category", { enum: ["legend", "history", "ritual", "mythology"] }).default("legend"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Events table
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templeId: varchar("temple_id").references(() => temples.id),
  title: varchar("title").notNull(),
  titleHindi: varchar("title_hindi"),
  titleMarathi: varchar("title_marathi"),
  description: text("description"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  category: varchar("category", { enum: ["festival", "aarti", "ritual", "special"] }).default("ritual"),
  status: varchar("status", { enum: ["upcoming", "ongoing", "ended"] }).default("upcoming"),
  imageUrl: varchar("image_url"),
  isLive: boolean("is_live").default(false),
  liveStreamUrl: varchar("live_stream_url"),
  maxAttendees: integer("max_attendees"),
  currentAttendees: integer("current_attendees").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User favorites table
export const userFavorites = pgTable("user_favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  templeId: varchar("temple_id").references(() => temples.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User event registrations table
export const userEventRegistrations = pgTable("user_event_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  eventId: varchar("event_id").references(() => events.id).notNull(),
  registeredAt: timestamp("registered_at").defaultNow(),
});

// User temple visits table
export const userTempleVisits = pgTable("user_temple_visits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  templeId: varchar("temple_id").references(() => temples.id).notNull(),
  visitedAt: timestamp("visited_at").defaultNow(),
});

// Crowd reports table
export const crowdReports = pgTable("crowd_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templeId: varchar("temple_id").references(() => temples.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  crowdLevel: varchar("crowd_level", { enum: ["low", "moderate", "high"] }).notNull(),
  waitTime: integer("wait_time"), // in minutes
  reportedAt: timestamp("reported_at").defaultNow(),
});

// Schema types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertTemple = typeof temples.$inferInsert;
export type Temple = typeof temples.$inferSelect;

export type InsertStory = typeof stories.$inferInsert;
export type Story = typeof stories.$inferSelect;

export type InsertEvent = typeof events.$inferInsert;
export type Event = typeof events.$inferSelect;

export type InsertUserFavorite = typeof userFavorites.$inferInsert;
export type UserFavorite = typeof userFavorites.$inferSelect;

export type InsertUserEventRegistration = typeof userEventRegistrations.$inferInsert;
export type UserEventRegistration = typeof userEventRegistrations.$inferSelect;

export type InsertUserTempleVisit = typeof userTempleVisits.$inferInsert;
export type UserTempleVisit = typeof userTempleVisits.$inferSelect;

export type InsertCrowdReport = typeof crowdReports.$inferInsert;
export type CrowdReport = typeof crowdReports.$inferSelect;

// Validation schemas
export const insertTempleSchema = createInsertSchema(temples).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUserFavoriteSchema = createInsertSchema(userFavorites).omit({
  id: true,
  createdAt: true,
});

export const insertCrowdReportSchema = createInsertSchema(crowdReports).omit({
  id: true,
  reportedAt: true,
});
