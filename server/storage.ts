import { 
  type User, 
  type InsertUser, 
  type LessonProgress, 
  type Achievement,
  type StudentProgress,
  users, 
  lessonProgress, 
  achievements,
  XP_PER_VIDEO,
  XP_PER_LESSON,
  calculateLevel
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllStudents(): Promise<StudentProgress[]>;
  
  getProgress(userId: string, lessonId: string): Promise<LessonProgress | undefined>;
  getUserProgress(userId: string): Promise<LessonProgress[]>;
  markVideoComplete(userId: string, lessonId: string, week: number, audience: string, videoIndex: number): Promise<LessonProgress>;
  getStudentProgress(userId: string): Promise<StudentProgress | null>;
  
  getAchievements(userId: string): Promise<Achievement[]>;
  grantAchievement(userId: string, achievementType: string): Promise<Achievement>;
  
  updateUserXpAndStreak(userId: string): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllStudents(): Promise<StudentProgress[]> {
    const allStudents = await db.select().from(users).where(eq(users.role, "student"));
    const results: StudentProgress[] = [];
    
    for (const user of allStudents) {
      const progress = await this.getStudentProgress(user.id);
      if (progress) {
        results.push(progress);
      }
    }
    
    return results.sort((a, b) => b.user.totalXp - a.user.totalXp);
  }

  async getProgress(userId: string, lessonId: string): Promise<LessonProgress | undefined> {
    const [progress] = await db.select()
      .from(lessonProgress)
      .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, lessonId)));
    return progress;
  }

  async getUserProgress(userId: string): Promise<LessonProgress[]> {
    return db.select()
      .from(lessonProgress)
      .where(eq(lessonProgress.userId, userId))
      .orderBy(desc(lessonProgress.week));
  }

  async markVideoComplete(
    userId: string, 
    lessonId: string, 
    week: number, 
    audience: string, 
    videoIndex: number
  ): Promise<LessonProgress> {
    let progress = await this.getProgress(userId, lessonId);
    
    if (!progress) {
      const [newProgress] = await db.insert(lessonProgress).values({
        userId,
        lessonId,
        week,
        audience,
        video1Completed: videoIndex === 0,
        video2Completed: videoIndex === 1,
        video3Completed: videoIndex === 2,
        xpEarned: XP_PER_VIDEO,
      }).returning();
      progress = newProgress;
    } else {
      const updates: Partial<LessonProgress> = {};
      let newXp = progress.xpEarned;
      
      if (videoIndex === 0 && !progress.video1Completed) {
        updates.video1Completed = true;
        newXp += XP_PER_VIDEO;
      } else if (videoIndex === 1 && !progress.video2Completed) {
        updates.video2Completed = true;
        newXp += XP_PER_VIDEO;
      } else if (videoIndex === 2 && !progress.video3Completed) {
        updates.video3Completed = true;
        newXp += XP_PER_VIDEO;
      }
      
      const allComplete = 
        (videoIndex === 0 || progress.video1Completed) &&
        (videoIndex === 1 || progress.video2Completed) &&
        (videoIndex === 2 || progress.video3Completed);
      
      if (allComplete && !progress.completedAt) {
        updates.completedAt = new Date();
        newXp += XP_PER_LESSON;
      }
      
      updates.xpEarned = newXp;
      
      const [updated] = await db.update(lessonProgress)
        .set(updates)
        .where(eq(lessonProgress.id, progress.id))
        .returning();
      progress = updated!;
    }
    
    await this.updateUserXpAndStreak(userId);
    return progress!;
  }

  async updateUserXpAndStreak(userId: string): Promise<User> {
    const userProgressList = await this.getUserProgress(userId);
    const totalXp = userProgressList.reduce((sum, p) => sum + p.xpEarned, 0);
    const level = calculateLevel(totalXp);
    
    const today = new Date().toISOString().split('T')[0];
    const user = await this.getUser(userId);
    
    let currentStreak = user?.currentStreak || 0;
    let longestStreak = user?.longestStreak || 0;
    
    if (user?.lastActivityDate) {
      const lastDate = new Date(user.lastActivityDate);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        currentStreak += 1;
      } else if (diffDays > 1) {
        currentStreak = 1;
      }
    } else {
      currentStreak = 1;
    }
    
    longestStreak = Math.max(longestStreak, currentStreak);
    
    const [updated] = await db.update(users)
      .set({ totalXp, level, currentStreak, longestStreak, lastActivityDate: today })
      .where(eq(users.id, userId))
      .returning();
    
    return updated;
  }

  async getStudentProgress(userId: string): Promise<StudentProgress | null> {
    const user = await this.getUser(userId);
    if (!user) return null;
    
    const progressList = await this.getUserProgress(userId);
    const achievementsList = await this.getAchievements(userId);
    
    const totalLessons = 52;
    const totalVideos = 156;
    
    let videosWatched = 0;
    let lessonsCompleted = 0;
    let currentWeek = 1;
    
    for (const p of progressList) {
      if (p.video1Completed) videosWatched++;
      if (p.video2Completed) videosWatched++;
      if (p.video3Completed) videosWatched++;
      if (p.completedAt) lessonsCompleted++;
      if (p.week > currentWeek && p.completedAt) {
        currentWeek = p.week + 1;
      }
    }
    
    currentWeek = Math.min(currentWeek, 52);
    
    return {
      user: {
        id: user.id,
        displayName: user.displayName,
        role: user.role,
        level: user.level,
        totalXp: user.totalXp,
        currentStreak: user.currentStreak,
      },
      lessonsCompleted,
      totalLessons,
      videosWatched,
      totalVideos,
      progressPercent: Math.round((lessonsCompleted / totalLessons) * 100),
      currentWeek,
      recentProgress: progressList.slice(0, 10),
      achievements: achievementsList,
    };
  }

  async getAchievements(userId: string): Promise<Achievement[]> {
    return db.select()
      .from(achievements)
      .where(eq(achievements.userId, userId))
      .orderBy(desc(achievements.earnedAt));
  }

  async grantAchievement(userId: string, achievementType: string): Promise<Achievement> {
    const [achievement] = await db.insert(achievements)
      .values({ userId, achievementType })
      .returning();
    return achievement;
  }
}

export const storage = new DatabaseStorage();
