import { useMemo } from "react";
import { useLocation } from "wouter";
import { coreLessons, studentLessons, teacherLessons, Lesson, Video } from "@/lib/lessons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ExternalLink, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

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

function getEmbedUrl(youtubeUrl: string): string | null {
  try {
    const u = new URL(youtubeUrl);
    const v = u.searchParams.get("v");
    if (v) return `https://www.youtube.com/embed/${v}`;
    // youtu.be/<id>
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

export default function LessonPage() {
  const [location, setLocation] = useLocation();
  const { audience, week } = useMemo(() => {
    const q = location.split("?")[1] || "";
    return parseQuery(q);
  }, [location]);

  const lessons = useMemo(() => getLessonsForAudience(audience), [audience]);
  const lesson = useMemo<Lesson | undefined>(() => lessons.find(l => l.week === week && (l.audience === "core" || l.audience === audience)), [lessons, week, audience]);

  const prevWeek = Math.max(1, week - 1);
  const nextWeek = Math.min(52, week + 1);

  const totalDuration = useMemo(() => {
    if (!lesson) return 0;
    return lesson.videos.reduce((sum, video) => sum + (video.durationMinutes || 0), 0);
  }, [lesson]);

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

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-black/10"
              onClick={() => setLocation(`/lesson?audience=${audience}&week=${prevWeek}`)}
              data-testid="button-prev-week"
            >
              Prev
            </Button>
            <Button
              variant="outline"
              className="border-black/10"
              onClick={() => setLocation(`/lesson?audience=${audience}&week=${nextWeek}`)}
              data-testid="button-next-week"
            >
              Next
            </Button>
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
                <div className="flex items-center gap-2 mt-3">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground" data-testid="text-total-duration">
                    {totalDuration} minutes total • {lesson?.videos.length || 0} videos
                  </span>
                </div>
              </div>
              <Badge className={cn("border-black/10", audience === "teacher" ? "bg-black text-white" : "bg-accent text-black")} data-testid="badge-audience">
                {audience}
              </Badge>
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

          {/* Video cards */}
          <div className="space-y-4" data-testid="videos-container">
            {(lesson?.videos || []).map((video, idx) => {
              const embedUrl = getEmbedUrl(video.youtubeUrl);
              return (
                <div key={idx} className="glass-card rounded-2xl p-6" data-testid={`video-card-${idx}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full" data-testid={`video-number-${idx}`}>
                          Video {idx + 1}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {video.durationMinutes} min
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
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm underline text-foreground/80 hover:text-foreground whitespace-nowrap"
                      data-testid={`link-youtube-${idx}`}
                    >
                      Open <ExternalLink className="inline h-3 w-3 ml-1" />
                    </a>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-black/10 bg-white" data-testid={`video-embed-${idx}`}>
                    {embedUrl ? (
                      <iframe
                        className="w-full aspect-video"
                        src={embedUrl}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="p-6 text-sm text-muted-foreground">
                        Video embed unavailable. Click "Open" to watch on YouTube.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <div className="text-sm font-semibold text-foreground mb-3" data-testid="text-week-picker-title">Jump to week</div>
            <div className="grid grid-cols-4 gap-2" data-testid="grid-week-picker">
              {Array.from({ length: 52 }, (_, i) => i + 1).map(w => (
                <Button
                  key={w}
                  variant={w === week ? "default" : "outline"}
                  className={cn("h-9", w === week ? "bg-primary text-primary-foreground" : "border-black/10")}
                  onClick={() => setLocation(`/lesson?audience=${audience}&week=${w}`)}
                  data-testid={`button-week-${w}`}
                >
                  {w}
                </Button>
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
        </aside>
      </main>
    </div>
  );
}
