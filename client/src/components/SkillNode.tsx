import { motion } from "framer-motion";
import { Skill } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Lock, Check, Play, Star } from "lucide-react";
import * as Icons from "lucide-react";

interface SkillNodeProps {
  skill: Skill;
  onClick?: (skill: Skill) => void;
  x?: number;
  y?: number;
}

export function SkillNode({ skill, onClick, x = 0, y = 0 }: SkillNodeProps) {
  const Icon = (Icons[skill.icon as keyof typeof Icons] || Star) as React.ElementType;

  const statusColors = {
    locked: "border-muted bg-card/50 text-muted-foreground",
    available: "border-secondary bg-card text-secondary hover:shadow-[0_0_15px_var(--color-secondary)]",
    "in-progress": "border-accent bg-card text-accent hover:shadow-[0_0_15px_var(--color-accent)] animate-pulse-slow",
    completed: "border-primary bg-primary/20 text-primary hover:shadow-[0_0_15px_var(--color-primary)]",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-2 transition-all duration-300 cursor-pointer backdrop-blur-sm",
        statusColors[skill.status]
      )}
      onClick={() => onClick?.(skill)}
    >
      {skill.status === "completed" && (
        <div className="absolute -right-2 -top-2 rounded-full bg-primary p-1 text-white shadow-lg">
          <Check className="h-4 w-4" />
        </div>
      )}
      
      {skill.status === "locked" && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/40">
          <Lock className="h-6 w-6 text-muted-foreground" />
        </div>
      )}

      <Icon className={cn("h-8 w-8 mb-2", skill.status === "locked" && "opacity-20")} />
      
      <span className="text-[10px] font-bold uppercase tracking-wider text-center px-1 leading-tight text-foreground">
        {skill.title}
      </span>
      
      {skill.status !== "locked" && (
        <div className="absolute -bottom-3 rounded-full bg-background px-2 py-0.5 text-[9px] font-mono font-bold border border-border">
          {skill.xp} XP
        </div>
      )}
    </motion.div>
  );
}
