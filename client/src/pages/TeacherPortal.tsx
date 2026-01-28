import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, BookOpen, Users, GraduationCap, Play, Clock, Search, Crown, Zap, TrendingUp, LogOut } from "lucide-react";
import { Link } from "wouter";
import { coreLessons, teacherLessons } from "@/lib/lessons";
import { getCurrentUser, logout, AVATAR_ICONS } from "@/lib/user";

export default function TeacherPortal() {
  const user = getCurrentUser();
  const userIcon = AVATAR_ICONS.find(i => i.id === user?.icon)?.emoji || "📚";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<"core" | "teacher">("teacher");
  
  const lessons = selectedTrack === "core" ? coreLessons : teacherLessons;
  const filteredLessons = lessons.filter(lesson => 
    lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Mock class progress data
  const classStats = {
    totalStudents: 24,
    activeStudents: 18,
    averageProgress: 35,
    topPerformer: "Jordan M.",
    weeklyActiveRate: 75,
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="border-b border-black/10 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-xl border-2 border-primary">
              {userIcon}
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" data-testid="text-teacher-name">
                {user?.name ? `Hi, ${user.name}!` : "Teacher Portal"}
              </h1>
              <div className="text-xs text-muted-foreground">AI Education Hub • Better Youth</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">Teacher Mode</span>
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
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-secondary/5"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-teacher-welcome">Welcome, Educator</h2>
              <p className="text-muted-foreground max-w-xl">
                Access teacher-specific AI pedagogy lessons, classroom policy resources, and track your students' progress through the year-long curriculum.
              </p>
            </div>
            <Crown className="h-12 w-12 text-primary opacity-50" />
          </div>
        </motion.div>

        {/* Class Progress Overview */}
        <section>
          <h3 className="text-xl font-bold text-foreground mb-4">Class Overview</h3>
          <div className="grid md:grid-cols-5 gap-4">
            <div className="glass-card rounded-xl p-4 text-center" data-testid="stat-total-students">
              <Users className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{classStats.totalStudents}</div>
              <div className="text-xs text-muted-foreground">Total Students</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center" data-testid="stat-active-students">
              <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{classStats.activeStudents}</div>
              <div className="text-xs text-muted-foreground">Active This Week</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center" data-testid="stat-average-progress">
              <GraduationCap className="h-6 w-6 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{classStats.averageProgress}%</div>
              <div className="text-xs text-muted-foreground">Average Progress</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center" data-testid="stat-weekly-rate">
              <Zap className="h-6 w-6 text-amber-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{classStats.weeklyActiveRate}%</div>
              <div className="text-xs text-muted-foreground">Weekly Active Rate</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center" data-testid="stat-top-performer">
              <Crown className="h-6 w-6 text-purple-500 mx-auto mb-2" />
              <div className="text-lg font-bold text-foreground">{classStats.topPerformer}</div>
              <div className="text-xs text-muted-foreground">Top Performer</div>
            </div>
          </div>
        </section>

        {/* Student Progress Lookup */}
        <section className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Student Progress Lookup</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Use the REST API to query student progress: <code className="bg-muted px-2 py-1 rounded text-xs">GET /api/students/:id/progress</code>
          </p>
          <div className="flex gap-2">
            <Input 
              placeholder="Enter student ID..." 
              className="max-w-xs"
              data-testid="input-student-id"
            />
            <Button variant="outline" data-testid="button-lookup-student">
              <Search className="h-4 w-4 mr-2" /> Lookup
            </Button>
          </div>
        </section>

        {/* Track Selector */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-foreground">Your Curriculum</h3>
            <div className="flex gap-2">
              <Button 
                variant={selectedTrack === "teacher" ? "default" : "outline"}
                onClick={() => setSelectedTrack("teacher")}
                className={selectedTrack === "teacher" ? "bg-primary" : ""}
                data-testid="button-teacher-track"
              >
                <BookOpen className="h-4 w-4 mr-2" /> Teacher Track
              </Button>
              <Button 
                variant={selectedTrack === "core" ? "default" : "outline"}
                onClick={() => setSelectedTrack("core")}
                className={selectedTrack === "core" ? "bg-primary" : ""}
                data-testid="button-core-track"
              >
                <GraduationCap className="h-4 w-4 mr-2" /> Core Track
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-lessons"
            />
          </div>

          {/* Lessons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLessons.slice(0, 12).map((lesson) => (
              <Link key={lesson.id} href={`/lesson?audience=teacher&week=${lesson.week}`}>
                <div className="glass-card rounded-xl p-5 hover:shadow-lg transition-shadow cursor-pointer h-full" data-testid={`card-lesson-${lesson.week}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                      Week {lesson.week}
                    </span>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {lesson.audience === "core" ? "Core" : "Teacher"}
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground mb-2 line-clamp-2" data-testid={`text-lesson-title-${lesson.week}`}>
                    {lesson.title.replace(`Week ${lesson.week}: `, '')}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{lesson.summary}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Play className="h-3 w-3" /> {lesson.videos.length} videos
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {lesson.videos.reduce((sum, v) => sum + v.durationMinutes, 0)} min
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredLessons.length > 12 && (
            <div className="text-center mt-6">
              <Button variant="outline" data-testid="button-show-more">
                View All {filteredLessons.length} Lessons
              </Button>
            </div>
          )}
        </section>

        {/* Teacher Resources */}
        <section>
          <h3 className="text-xl font-bold text-foreground mb-4">Teacher Resources</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-5" data-testid="card-resource-pedagogy">
              <div className="text-3xl mb-3">📚</div>
              <h4 className="font-bold text-foreground mb-2">AI Pedagogy</h4>
              <p className="text-sm text-muted-foreground">Learn effective methods for teaching AI concepts to young learners.</p>
            </div>
            <div className="glass-card rounded-xl p-5" data-testid="card-resource-policy">
              <div className="text-3xl mb-3">📋</div>
              <h4 className="font-bold text-foreground mb-2">Classroom Policies</h4>
              <p className="text-sm text-muted-foreground">Guidelines for AI tool usage, academic integrity, and safety.</p>
            </div>
            <div className="glass-card rounded-xl p-5" data-testid="card-resource-activities">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-bold text-foreground mb-2">Discussion Activities</h4>
              <p className="text-sm text-muted-foreground">Engaging activities and discussion prompts for each lesson.</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="glass-card rounded-2xl p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">About the Teacher Track</h3>
            <p className="text-muted-foreground mb-6">
              The 52-week teacher track focuses on AI pedagogy and classroom policy. Learn how to effectively teach AI concepts, 
              address ethical questions, and create inclusive learning environments for foster and system-impacted youth.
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
                <div className="text-3xl font-bold text-primary">2</div>
                <div className="text-sm text-muted-foreground">Tracks</div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
