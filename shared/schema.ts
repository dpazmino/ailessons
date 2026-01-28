import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password"),
  role: text("role").notNull().default("student"),
  displayName: text("display_name"),
  avatarIcon: text("avatar_icon"),
  avatarUrl: text("avatar_url"),
  level: integer("level").notNull().default(1),
  totalXp: integer("total_xp").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastActivityDate: text("last_activity_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const lessonProgress = pgTable("lesson_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  lessonId: text("lesson_id").notNull(),
  week: integer("week").notNull(),
  audience: text("audience").notNull(),
  video1Completed: boolean("video1_completed").notNull().default(false),
  video2Completed: boolean("video2_completed").notNull().default(false),
  video3Completed: boolean("video3_completed").notNull().default(false),
  xpEarned: integer("xp_earned").notNull().default(0),
  completedAt: timestamp("completed_at"),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  achievementType: text("achievement_type").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
  displayName: true,
  avatarIcon: true,
});

export const insertProgressSchema = createInsertSchema(lessonProgress).pick({
  userId: true,
  lessonId: true,
  week: true,
  audience: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LessonProgress = typeof lessonProgress.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;

export const XP_PER_VIDEO = 25;
export const XP_PER_LESSON = 100;
export const XP_PER_LEVEL = 500;

export function calculateLevel(totalXp: number): number {
  return Math.floor(totalXp / XP_PER_LEVEL) + 1;
}

export interface StudentProgress {
  user: {
    id: string;
    displayName: string | null;
    role: string;
    level: number;
    totalXp: number;
    currentStreak: number;
  };
  lessonsCompleted: number;
  totalLessons: number;
  videosWatched: number;
  totalVideos: number;
  progressPercent: number;
  currentWeek: number;
  recentProgress: LessonProgress[];
  achievements: Achievement[];
}
