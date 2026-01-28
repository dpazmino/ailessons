import { motion } from "framer-motion";
import { Quest } from "@/lib/mockData";
import { Clock, Trophy, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuestCard({ quest }: { quest: Quest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-card/40 p-5 backdrop-blur-md transition-all hover:bg-card/60 hover:border-white/20"
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-0.5 text-xs font-medium text-secondary mb-2">
            {quest.category === "daily" ? "Daily Quest" : "Weekly Challenge"}
          </span>
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {quest.title}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-accent font-mono text-sm font-bold">
                <Zap className="h-4 w-4" />
                {quest.xp} XP
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" /> {quest.duration}
            </div>
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
        {quest.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-muted-foreground">
            Difficulty: <span className={quest.difficulty === "Hard" ? "text-destructive" : "text-foreground"}>{quest.difficulty}</span>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 border-0">
          Accept Quest <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
