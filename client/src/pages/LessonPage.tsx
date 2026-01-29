import { useMemo, useState, useEffect } from "react";
import { useLocation } from "wouter";
import { coreLessons, studentLessons, teacherLessons, Lesson } from "@/lib/lessons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ExternalLink, Clock, Check, Zap, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCurrentUser } from "@/lib/user";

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

function saveLocalProgress(progress: LocalProgress) {
  localStorage.setItem(getProgressKey(), JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent("progress_updated"));
}

function getLessonsForAudience(audience: "student" | "teacher") {
  return audience === "student"
    ? [...coreLessons, ...studentLessons]
    : [...coreLessons, ...teacherLessons];
}

function parseQuery(search: string) {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const audience = (params.get("audience") || "student") as "student" | "teacher";
  const week = Number(params.get("week") || "1");
  return { audience, week: Number.isFinite(week) ? week : 1 };
}

function getVideoId(youtubeUrl: string): string | null {
  try {
    const u = new URL(youtubeUrl);
    const v = u.searchParams.get("v");
    if (v) return v;
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.replace("/", "") || null;
    }
    return null;
  } catch {
    return null;
  }
}

function getThumbnailUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export default function LessonPage() {
  const [location, setLocation] = useLocation();
  const { audience, week } = useMemo(() => {
    const q = window.location.search || location.split("?")[1] || "";
    return parseQuery(q);
  }, [location]);

  const navigateToWeek = (w: number) => {
    const newUrl = `/lesson?audience=${audience}&week=${w}`;
    window.history.pushState({}, '', newUrl);
    setLocation(newUrl);
    window.location.href = newUrl;
  };

  const lessonKey = `${audience}-week-${week}`;
  
  const [completedVideos, setCompletedVideos] = useState<Set<number>>(() => {
    const progress = getLocalProgress();
    const saved = progress.completedVideos[lessonKey] || [];
    return new Set(saved);
  });
  const [xpEarned, setXpEarned] = useState(0);

  useEffect(() => {
    const progress = getLocalProgress();
    const saved = progress.completedVideos[lessonKey] || [];
    setCompletedVideos(new Set(saved));
    setXpEarned(0);
  }, [lessonKey]);

  const lessons = useMemo(() => getLessonsForAudience(audience), [audience]);
  const maxWeek = useMemo(() => Math.max(...lessons.map(l => l.week)), [lessons]);
  const lesson = useMemo<Lesson | undefined>(() => {
    // First try to find audience-specific lesson (teacher or student)
    const specificLesson = lessons.find(l => l.week === week && l.audience === audience);
    if (specificLesson) return specificLesson;
    // Fall back to core lesson
    return lessons.find(l => l.week === week && l.audience === "core");
  }, [lessons, week, audience]);

  const prevWeek = Math.max(1, week - 1);
  const nextWeek = Math.min(maxWeek, week + 1);

  const totalDuration = useMemo(() => {
    if (!lesson) return 0;
    return lesson.videos.reduce((sum, video) => sum + (video.durationMinutes || 0), 0);
  }, [lesson]);

  const handleMarkComplete = (videoIndex: number) => {
    if (completedVideos.has(videoIndex)) return;
    
    const newCompleted = new Set(completedVideos);
    newCompleted.add(videoIndex);
    setCompletedVideos(newCompleted);
    
    const videoXp = 25;
    let totalXpGained = videoXp;
    const isLessonComplete = newCompleted.size === 3;
    
    if (isLessonComplete) {
      totalXpGained += 100;
    }
    
    setXpEarned(prev => prev + totalXpGained);
    
    const progress = getLocalProgress();
    progress.completedVideos[lessonKey] = Array.from(newCompleted);
    progress.totalXp += totalXpGained;
    progress.videosCompleted += 1;
    
    if (isLessonComplete) {
      progress.lessonsCompleted += 1;
    }
    
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastActivityDate !== today) {
      if (progress.lastActivityDate) {
        const lastDate = new Date(progress.lastActivityDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          progress.currentStreak += 1;
        } else if (diffDays > 1) {
          progress.currentStreak = 1;
        }
      } else {
        progress.currentStreak = 1;
      }
      progress.longestStreak = Math.max(progress.longestStreak, progress.currentStreak);
      progress.lastActivityDate = today;
    }
    
    saveLocalProgress(progress);
  };

  const allComplete = completedVideos.size === 3;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => setLocation(audience === "teacher" ? "/teacher" : "/")}
              data-testid="button-back"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <div>
              <div className="text-sm text-muted-foreground" data-testid="text-lesson-context">
                {audience === "teacher" ? "Teacher Track" : "Student Track"} • Week {week}
              </div>
              <h1 className="text-xl font-bold text-foreground" data-testid="text-lesson-title">
                {lesson?.title || "Lesson"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {xpEarned > 0 && (
              <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-3 py-1.5 rounded-full">
                <Zap className="h-4 w-4 text-amber-500" />
                <span className="font-bold text-amber-700 dark:text-amber-400" data-testid="text-session-xp">+{xpEarned} XP</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="border-black/10"
                onClick={() => navigateToWeek(prevWeek)}
                data-testid="button-prev-week"
              >
                Prev
              </Button>
              <Button
                variant="outline"
                className="border-black/10"
                onClick={() => navigateToWeek(nextWeek)}
                data-testid="button-next-week"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 grid lg:grid-cols-[1.3fr_0.7fr] gap-8">
        <section className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground" data-testid="text-lesson-heading">
                  {lesson?.title}
                </h2>
                <p className="text-muted-foreground mt-2" data-testid="text-lesson-summary">
                  {lesson?.summary}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span data-testid="text-total-duration">
                      {totalDuration} minutes total • {lesson?.videos.length || 0} videos
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-sm text-amber-600">
                    <Zap className="h-4 w-4" />
                    <span>+175 XP possible</span>
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge className={cn("border-black/10", audience === "teacher" ? "bg-black text-white" : "bg-accent text-black")} data-testid="badge-audience">
                  {audience}
                </Badge>
                {allComplete && (
                  <Badge className="bg-green-100 text-green-700 border-green-200" data-testid="badge-complete">
                    <Check className="h-3 w-3 mr-1" /> Complete
                  </Badge>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-3">
              <div className="text-sm font-semibold text-foreground" data-testid="text-learning-goals-title">Learning goals</div>
              <ul className="list-disc pl-5 text-sm text-foreground/90 space-y-1" data-testid="list-learning-goals">
                {(lesson?.learningGoals || []).map((g, idx) => (
                  <li key={idx} data-testid={`item-learning-goal-${idx}`}>{g}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Progress indicator */}
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Progress: {completedVideos.size} / 3 videos</span>
              <div className="flex gap-2">
                {[0, 1, 2].map(idx => (
                  <div 
                    key={idx}
                    className={cn(
                      "w-8 h-2 rounded-full transition-colors",
                      completedVideos.has(idx) ? "bg-green-500" : "bg-muted"
                    )}
                    data-testid={`progress-indicator-${idx}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Video cards */}
          <div className="space-y-4" data-testid="videos-container">
            {(lesson?.videos || []).map((video, idx) => {
              const videoId = getVideoId(video.youtubeUrl);
              const thumbnailUrl = videoId ? getThumbnailUrl(videoId) : null;
              const isComplete = completedVideos.has(idx);
              return (
                <div key={idx} className={cn("glass-card rounded-2xl p-6", isComplete && "border-green-200 bg-green-50/30")} data-testid={`video-card-${idx}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn(
                          "text-xs font-semibold px-2 py-1 rounded-full",
                          isComplete ? "bg-green-100 text-green-700" : "bg-primary/10 text-primary"
                        )} data-testid={`video-number-${idx}`}>
                          {isComplete ? <><Check className="h-3 w-3 inline mr-1" /> Complete</> : `Video ${idx + 1}`}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {video.durationMinutes} min
                        </span>
                        <span className="text-xs text-amber-600 flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          +25 XP
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground" data-testid={`video-title-${idx}`}>
                        {video.title}
                      </h3>
                      {video.description && (
                        <p className="text-sm text-muted-foreground mt-1" data-testid={`video-description-${idx}`}>
                          {video.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl overflow-hidden border border-black/10 bg-black mb-4 relative group cursor-pointer"
                    data-testid={`video-thumbnail-${idx}`}
                  >
                    {thumbnailUrl ? (
                      <>
                        <img
                          src={thumbnailUrl}
                          alt={video.title}
                          className="w-full aspect-video object-cover group-hover:opacity-80 transition-opacity"
                          onError={(e) => {
                            const fallback = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                            if (e.currentTarget.src !== fallback) {
                              e.currentTarget.src = fallback;
                            }
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="h-8 w-8 text-white ml-1" fill="white" />
                          </div>
                        </div>
                        <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          Watch on YouTube
                        </div>
                      </>
                    ) : (
                      <div className="p-6 text-sm text-white flex items-center justify-center aspect-video">
                        Click to watch on YouTube
                      </div>
                    )}
                  </a>

                  <Button
                    onClick={() => handleMarkComplete(idx)}
                    disabled={isComplete}
                    className={cn(
                      "w-full",
                      isComplete 
                        ? "bg-green-100 text-green-700 hover:bg-green-100 cursor-default" 
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    )}
                    data-testid={`button-mark-complete-${idx}`}
                  >
                    {isComplete ? (
                      <><Check className="mr-2 h-4 w-4" /> Video Complete!</>
                    ) : (
                      <><Check className="mr-2 h-4 w-4" /> Mark as Complete (+25 XP)</>
                    )}
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Lesson completion celebration */}
          {allComplete && (
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-green-50 to-amber-50 border-green-200">
              <div className="text-center">
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Week {week} Complete!</h3>
                <p className="text-muted-foreground mb-4">You've earned +175 XP total for completing all 3 videos.</p>
                <Button
                  onClick={() => navigateToWeek(nextWeek)}
                  className="bg-primary text-primary-foreground"
                  data-testid="button-continue-next-week"
                >
                  Continue to Week {nextWeek}
                </Button>
              </div>
            </div>
          )}

          {/* Mobile Week Navigation */}
          <div className="lg:hidden glass-card rounded-2xl p-4 relative z-10">
            <div className="text-sm font-semibold text-foreground mb-3">Jump to Week</div>
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-2" data-testid="grid-week-picker-mobile">
              {Array.from({ length: maxWeek }, (_, i) => i + 1).map(w => (
                <button
                  key={w}
                  type="button"
                  className={cn(
                    "h-10 text-sm font-medium rounded-md border cursor-pointer relative z-20",
                    w === week 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-white text-foreground border-black/10 hover:bg-muted active:bg-muted/80"
                  )}
                  onClick={() => navigateToWeek(w)}
                  data-testid={`button-week-mobile-${w}`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        </section>

        <aside className="hidden lg:block space-y-6">
          <div className="glass-card rounded-2xl p-6 relative z-10">
            <div className="text-sm font-semibold text-foreground mb-3" data-testid="text-week-picker-title">Jump to week</div>
            <div className="grid grid-cols-4 gap-2" data-testid="grid-week-picker">
              {Array.from({ length: maxWeek }, (_, i) => i + 1).map(w => (
                <button
                  key={w}
                  type="button"
                  className={cn(
                    "h-9 text-sm font-medium rounded-md border cursor-pointer relative z-20",
                    w === week 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-white text-foreground border-black/10 hover:bg-muted active:bg-muted/80"
                  )}
                  onClick={() => navigateToWeek(w)}
                  data-testid={`button-week-${w}`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-semibold text-foreground mb-3" data-testid="text-tags-title">Tags</div>
            <div className="flex flex-wrap gap-2" data-testid="list-tags">
              {(lesson?.tags || []).map((t) => (
                <span key={t} className="text-xs rounded-full border border-black/10 bg-white px-2.5 py-1" data-testid={`tag-${t}`}>{t}</span>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-semibold text-foreground mb-3">XP Rewards</div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Per video</span>
                <span className="text-amber-600 font-medium">+25 XP</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Lesson completion bonus</span>
                <span className="text-amber-600 font-medium">+100 XP</span>
              </div>
              <Separator className="my-2" />
              <div className="flex items-center justify-between font-medium">
                <span className="text-foreground">Total per week</span>
                <span className="text-amber-600">+175 XP</span>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
