import { motion } from "framer-motion";
import { SkillNode } from "@/components/SkillNode";
import { skills } from "@/lib/mockData";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ZoomIn, ZoomOut } from "lucide-react";

export default function SkillTreePage() {
  // Simple manual layout for the prototype
  // In a real app, use a graph layout library (react-flow or dagre)
  
  // Grouping by category manually for visual spread
  const graphicDesign = skills.filter(s => s.category === "graphic-design");
  const video = skills.filter(s => s.category === "video");
  const game = skills.filter(s => s.category === "game-design");

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background Grid - already in body but reinforcing z-index */}
      <div className="absolute inset-0 bg-[url('/src/assets/bg-paper.jpg')] opacity-70 pointer-events-none z-0" />
      
      {/* HUD Overlay */}
      <div className="absolute top-0 left-0 right-0 p-6 z-50 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
            <Link href="/">
                <Button variant="outline" className="backdrop-blur-md bg-white/70 border-black/10 text-foreground">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Dashboard
                </Button>
            </Link>
        </div>
        
        <div className="glass-card rounded-lg p-2 flex gap-2 pointer-events-auto">
            <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomIn className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomOut className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex items-center justify-center p-20 z-10">
        <div className="relative min-w-[1000px] min-h-[800px] flex items-center justify-center">
            
            {/* Connecting Lines (SVG Layer) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-0 text-black/50">
                <defs>
                    <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.8" />
                    </linearGradient>
                </defs>
                {/* Example connection paths - hardcoded for this prototype layout */}
                {/* Center to Top (Graphic Design) */}
                <path d="M500 400 L500 250" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
                <path d="M500 250 L350 150" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
                
                {/* Center to Right (Video) */}
                <path d="M500 400 L650 400" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
                <path d="M650 400 L800 400" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />

                {/* Center to Bottom (Game) */}
                <path d="M500 400 L500 550" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
                <path d="M500 550 L500 700" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
            </svg>

            {/* Nodes */}
            
            {/* Foundation (Center) */}
            <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[0]} />
            </div>

            {/* Graphic Design Branch (Top Left) */}
            <div className="absolute left-[50%] top-[30%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[1]} />
            </div>
            <div className="absolute left-[35%] top-[18%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[2]} />
            </div>

            {/* Video Branch (Right) */}
            <div className="absolute left-[65%] top-[50%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[3]} />
            </div>
            <div className="absolute left-[80%] top-[50%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[4]} />
            </div>

             {/* Game Design Branch (Bottom) */}
             <div className="absolute left-[50%] top-[70%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[5]} />
            </div>
            <div className="absolute left-[50%] top-[88%] -translate-x-1/2 -translate-y-1/2">
                <SkillNode skill={skills[6]} />
            </div>

            {/* Path Labels */}
            <div className="absolute top-[20%] left-[25%] text-accent font-display text-2xl font-bold opacity-30 -rotate-12">GRAPHIC DESIGN</div>
            <div className="absolute top-[45%] right-[10%] text-secondary font-display text-2xl font-bold opacity-30">VIDEO PROD</div>
            <div className="absolute bottom-[20%] left-[60%] text-primary font-display text-2xl font-bold opacity-30 rotate-12">GAME DEV</div>

        </div>
      </div>
    </div>
  );
}
