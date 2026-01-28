import { useState } from "react";
import { motion } from "framer-motion";
import { SkillNode } from "@/components/SkillNode";
import { QuestCard } from "@/components/QuestCard";
import { mockStudent, activeQuests, skills, leaderboard } from "@/lib/mockData";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { ChevronRight, Crown, Flame, BookOpen, GraduationCap, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Stats Bar */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-primary">
                    <img src={mockStudent.avatar} alt="Avatar" className="h-full w-full object-cover" />
                </div>
                <div>
                    <h1 className="text-lg font-bold leading-none text-foreground">{mockStudent.name}</h1>
                    <div className="text-xs text-muted-foreground mt-1">Level {mockStudent.level} Creative</div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:block">
                    <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">XP Progress</span>
                        <span className="font-mono text-primary">{mockStudent.currentXp} / {mockStudent.nextLevelXp}</span>
                    </div>
                    <Progress value={(mockStudent.currentXp / mockStudent.nextLevelXp) * 100} className="w-40 h-2" />
                </div>
                
                <div className="flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-2 border border-orange-500/20">
                    <Flame className="h-5 w-5 text-orange-500 fill-orange-500" />
                    <span className="font-bold text-orange-500 font-mono">{mockStudent.streak} Day Streak</span>
                </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        
        {/* Welcome Section */}
        <section>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h2 className="text-4xl font-display font-bold text-foreground mb-2">Ready to Level Up?</h2>
                <p className="text-muted-foreground text-lg">Your creative journey continues. Choose your path for today.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="glass-card rounded-2xl p-6 relative overflow-hidden group" data-testid="card-resume-learning">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <BookOpen className="h-32 w-32" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">Resume Learning</h3>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-16 w-16 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/50 text-accent">
                            <GraduationCap className="h-8 w-8" />
                        </div>
                        <div>
                            <div className="text-sm text-accent font-bold uppercase tracking-wider mb-1">In Progress</div>
                            <div className="font-bold text-foreground">Unity Basics: Physics</div>
                        </div>
                    </div>
                    <Link href="/lesson?audience=student&week=1">
                        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-continue-lesson">Continue Lesson</Button>
                    </Link>
                </div>

                <div className="glass-card rounded-2xl p-6 col-span-1 md:col-span-1 lg:col-span-2">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-foreground">Active Quests</h3>
                        <Button variant="ghost" className="text-muted-foreground hover:text-foreground">View All</Button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {activeQuests.slice(0, 2).map(quest => (
                            <QuestCard key={quest.id} quest={quest} />
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Skill Tree Preview */}
        <section>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-foreground">Your Skill Tree</h3>
                <Link href="/skill-tree">
                    <Button variant="outline" className="border-black/10 hover:bg-black/5 text-foreground">
                        Full Map <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
            
            <div className="glass-card rounded-2xl p-8 flex items-center justify-center gap-8 md:gap-16 overflow-hidden relative min-h-[300px]">
                 {/* Connection Lines (Fake for preview) */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                    <line x1="50%" y1="50%" x2="30%" y2="50%" stroke="currentColor" strokeWidth="2" className="text-black/30" />
                    <line x1="50%" y1="50%" x2="70%" y2="30%" stroke="currentColor" strokeWidth="2" className="text-black/30" />
                    <line x1="50%" y1="50%" x2="70%" y2="70%" stroke="currentColor" strokeWidth="2" className="text-black/30" />
                 </svg>

                 {/* Just showing a few nodes for preview */}
                 <div className="hidden md:block">
                    <SkillNode skill={skills[0]} />
                 </div>
                 <div className="scale-125 z-10">
                    <SkillNode skill={skills[5]} />
                 </div>
                 <div className="hidden md:block">
                    <SkillNode skill={skills[6]} />
                 </div>
            </div>
        </section>

        {/* Leaderboard */}
        <section className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 glass-card rounded-2xl p-6">
                 <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Trophy className="text-yellow-500" /> Leaderboard
                 </h3>
                 <div className="space-y-4">
                    {leaderboard.map((user, index) => (
                        <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-black/5 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "flex items-center justify-center w-8 h-8 font-bold rounded-full",
                                    index === 0 ? "bg-yellow-500 text-black" : 
                                    index === 1 ? "bg-gray-300 text-black" :
                                    index === 2 ? "bg-orange-700 text-white" : "text-muted-foreground"
                                )}>
                                    {index + 1}
                                </div>
                                <img src={user.avatar} className="w-10 h-10 rounded-full border border-black/10" />
                                <span className="font-bold text-foreground">{user.name}</span>
                            </div>
                            <div className="font-mono text-primary font-bold">{user.xp} XP</div>
                        </div>
                    ))}
                 </div>
            </div>
            
            {/* CTA for Teachers */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-primary/20 to-secondary/10 border-primary/20">
                <Crown className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Are you a Mentor?</h3>
                <p className="text-muted-foreground mb-6 text-sm">Add new quests and manage curriculum for your students.</p>
                <Link href="/teacher">
                    <Button variant="secondary" className="w-full">Access Teacher Portal</Button>
                </Link>
            </div>
        </section>

      </main>
    </div>
  );
}
