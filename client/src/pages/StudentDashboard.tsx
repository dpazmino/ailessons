import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Crown, BookOpen, GraduationCap, Play, Clock, Sparkles, Trophy, Flame, Star, Zap, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { coreLessons, studentLessons } from "@/lib/lessons";
import { getCurrentUser, logout, AVATAR_ICONS } from "@/lib/user";

const calculateLevel = (xp: number) => Math.floor(xp / 500) + 1;
const xpToNextLevel = (xp: number) => 500 - (xp % 500);

interface LocalProgress {
  completedVideos: Record<string, number[]>;
  totalXp: number;
  lessonsCompleted: number;
  videosCompleted: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
}

function getProgressKey(): string {
  const user = getCurrentUser();
  const odssfddb = user?.id || "guest";
  return `ai_education_progress_${odssfddb}`;
}

function getLocalProgress(): LocalProgress {
  try {
    const saved = localStorage.getItem(getProgressKey());
    if (saved) return JSON.parse(saved);
  } catch {}
  return {
    completedVideos: {},
    totalXp: 0,
    lessonsCompleted: 0,
    videosCompleted: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: null,
  };
}

export default function StudentDashboard() {
  const user = getCurrentUser();
  const userIcon = AVATAR_ICONS.find(i => i.id === user?.icon)?.emoji || "✨";
  const [selectedTrack, setSelectedTrack] = useState<"core" | "student">("core");
  
  const [stats, setStats] = useState(() => {
    const progress = getLocalProgress();
    return {
      totalXp: progress.totalXp,
      level: calculateLevel(progress.totalXp),
      currentStreak: progress.currentStreak,
      longestStreak: progress.longestStreak,
      videosCompleted: progress.videosCompleted,
      lessonsCompleted: progress.lessonsCompleted,
    };
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const progress = getLocalProgress();
      setStats({
        totalXp: progress.totalXp,
        level: calculateLevel(progress.totalXp),
        currentStreak: progress.currentStreak,
        longestStreak: progress.longestStreak,
        videosCompleted: progress.videosCompleted,
        lessonsCompleted: progress.lessonsCompleted,
      });
    };
    
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("progress_updated", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("progress_updated", handleStorageChange);
    };
  }, []);
  
  const currentWeek = Math.min(52, Math.max(1, stats.lessonsCompleted + 1));
  const totalWeeks = 52;
  const progressPercent = (stats.lessonsCompleted / totalWeeks) * 100;
  
  const lessons = selectedTrack === "core" ? coreLessons : studentLessons;
  const currentLesson = lessons.find(l => l.week === currentWeek);
  const upcomingLessons = lessons.slice(currentWeek, currentWeek + 3);

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-primary bg-primary/10 flex items-center justify-center text-2xl">
                {userIcon}
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none text-foreground" data-testid="text-user-name">
                  {user?.name ? `Hi, ${user.name}!` : "AI Education Hub"}
                </h1>
                <div className="text-xs text-muted-foreground mt-1">Better Youth • Year-Long Curriculum</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-3 py-1.5 rounded-full">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span className="font-bold text-amber-700 dark:text-amber-400" data-testid="text-xp">{stats.totalXp} XP</span>
                </div>
                <div className="flex items-center gap-2 bg-orange-100 dark:bg-orange-900/30 px-3 py-1.5 rounded-full">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span className="font-bold text-orange-700 dark:text-orange-400" data-testid="text-streak">{stats.currentStreak} day streak</span>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Level {stats.level}</span>
                  <span className="font-mono text-primary">{xpToNextLevel(stats.totalXp)} XP to next</span>
                </div>
                <Progress value={(stats.totalXp % 500) / 5} className="w-32 h-2" />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { logout(); window.location.href = "/onboarding"; }}
                title="Sign out"
                data-testid="button-logout"
              >
                <LogOut className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        
        {/* Gamification Stats Bar - Mobile */}
        <div className="md:hidden grid grid-cols-3 gap-3">
          <div className="glass-card rounded-xl p-3 text-center">
            <Zap className="h-5 w-5 text-amber-500 mx-auto mb-1" />
            <div className="font-bold text-foreground" data-testid="text-xp-mobile">{stats.totalXp}</div>
            <div className="text-xs text-muted-foreground">XP</div>
          </div>
          <div className="glass-card rounded-xl p-3 text-center">
            <Star className="h-5 w-5 text-purple-500 mx-auto mb-1" />
            <div className="font-bold text-foreground" data-testid="text-level-mobile">{stats.level}</div>
            <div className="text-xs text-muted-foreground">Level</div>
          </div>
          <div className="glass-card rounded-xl p-3 text-center">
            <Flame className="h-5 w-5 text-orange-500 mx-auto mb-1" />
            <div className="font-bold text-foreground" data-testid="text-streak-mobile">{stats.currentStreak}</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
        </div>

        <section>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-4xl font-display font-bold text-foreground mb-2" data-testid="text-welcome">Welcome to Your AI Journey</h2>
            <p className="text-muted-foreground text-lg">52 weeks of beginner-friendly AI education. 3 videos per week. Let's learn together.</p>
            
            {/* Track Selector */}
            <div className="flex gap-3 mt-6" data-testid="track-selector">
              <Button
                variant={selectedTrack === "core" ? "default" : "outline"}
                onClick={() => setSelectedTrack("core")}
                className="flex items-center gap-2"
                data-testid="button-track-core"
              >
                <BookOpen className="h-4 w-4" />
                Core AI Fundamentals
              </Button>
              <Button
                variant={selectedTrack === "student" ? "default" : "outline"}
                onClick={() => setSelectedTrack("student")}
                className="flex items-center gap-2"
                data-testid="button-track-student"
              >
                <Sparkles className="h-4 w-4" />
                AI for Art & Film
              </Button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group lg:col-span-2" data-testid="card-current-lesson">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <BookOpen className="h-32 w-32" />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">This Week</span>
                <span className="text-xs text-muted-foreground">Week {currentWeek} of 52</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-current-lesson-title">
                {currentLesson?.title || "Week 1: What Is Artificial Intelligence?"}
              </h3>
              <p className="text-muted-foreground mb-4" data-testid="text-current-lesson-summary">
                {currentLesson?.summary || "Discover what AI is and why it matters."}
              </p>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Play className="h-4 w-4" />
                  <span>{currentLesson?.videos.length || 3} videos</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{currentLesson?.videos.reduce((sum, v) => sum + v.durationMinutes, 0) || 38} min total</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-amber-600">
                  <Trophy className="h-4 w-4" />
                  <span>+175 XP</span>
                </div>
              </div>
              <Link href={`/lesson?audience=${selectedTrack}&week=${currentWeek}`}>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-start-lesson">
                  <GraduationCap className="mr-2 h-4 w-4" /> Start This Week's Lessons
                </Button>
              </Link>
            </div>

            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-primary/20 to-secondary/10 border-primary/20">
              <Crown className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Are you a Teacher?</h3>
              <p className="text-muted-foreground mb-6 text-sm">Access teacher-specific AI pedagogy lessons and classroom resources.</p>
              <Link href="/teacher">
                <Button variant="secondary" className="w-full" data-testid="button-teacher-portal">Access Teacher Portal</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Progress Overview */}
        <section>
          <h3 className="text-2xl font-bold text-foreground mb-6">Your Progress</h3>
          <div className="glass-card rounded-2xl p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary" data-testid="text-lessons-completed">{stats.lessonsCompleted}</div>
                <div className="text-sm text-muted-foreground">Lessons Completed</div>
                <Progress value={progressPercent} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-500" data-testid="text-videos-completed">{stats.videosCompleted}</div>
                <div className="text-sm text-muted-foreground">Videos Watched</div>
                <Progress value={(stats.videosCompleted / 156) * 100} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500" data-testid="text-total-xp">{stats.totalXp}</div>
                <div className="text-sm text-muted-foreground">Total XP Earned</div>
                <Progress value={Math.min(100, (stats.totalXp / 9100) * 100)} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500" data-testid="text-longest-streak">{stats.longestStreak}</div>
                <div className="text-sm text-muted-foreground">Longest Streak</div>
                <Progress value={Math.min(100, (stats.longestStreak / 30) * 100)} className="mt-2 h-2" />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-foreground">Upcoming Weeks</h3>
            <Link href={`/lesson?audience=${selectedTrack}&week=1`}>
              <Button variant="outline" className="border-black/10 hover:bg-black/5 text-foreground">
                View All 52 Weeks <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingLessons.map((lesson) => (
              <Link key={lesson.id} href={`/lesson?audience=${selectedTrack}&week=${lesson.week}`}>
                <div className="glass-card rounded-xl p-5 hover:shadow-lg transition-shadow cursor-pointer" data-testid={`card-lesson-${lesson.week}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded-full">Week {lesson.week}</span>
                  </div>
                  <h4 className="font-bold text-foreground mb-2" data-testid={`text-lesson-title-${lesson.week}`}>{lesson.title.replace(`Week ${lesson.week}: `, '')}</h4>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Play className="h-3 w-3" /> {lesson.videos.length} videos
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {lesson.videos.reduce((sum, v) => sum + v.durationMinutes, 0)} min
                    </span>
                    <span className="flex items-center gap-1 text-amber-600">
                      <Zap className="h-3 w-3" /> +175 XP
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-bold text-foreground mb-6">What You'll Learn</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "AI Fundamentals", desc: "What AI is and how it works", icon: "🧠" },
              { title: "Machine Learning", desc: "How machines learn from data", icon: "📊" },
              { title: "Ethics & Safety", desc: "Responsible AI use", icon: "⚖️" },
              { title: "Practical Skills", desc: "Using AI tools effectively", icon: "🛠️" }
            ].map((topic, i) => (
              <div key={i} className="glass-card rounded-xl p-5 text-center" data-testid={`card-topic-${i}`}>
                <div className="text-4xl mb-3">{topic.icon}</div>
                <h4 className="font-bold text-foreground mb-1">{topic.title}</h4>
                <p className="text-sm text-muted-foreground">{topic.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-2xl p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">About This Curriculum</h3>
            <p className="text-muted-foreground mb-6">
              This year-long AI education program was created for Better Youth, serving foster and system-impacted youth ages 16-24. 
              Each week features 3 beginner-friendly videos (45-90 minutes total) from trusted sources like Crash Course, 3Blue1Brown, and StatQuest.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">52</div>
                <div className="text-sm text-muted-foreground">Weeks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">156</div>
                <div className="text-sm text-muted-foreground">Videos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">Tracks</div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
