import { LucideIcon, Gamepad2, Palette, Video, Code, Box, Camera } from "lucide-react";

export type SkillStatus = "locked" | "available" | "completed" | "in-progress";

export interface Skill {
  id: string;
  title: string;
  category: "game-design" | "video" | "graphic-design";
  status: SkillStatus;
  description: string;
  xp: number;
  prerequisites: string[];
  icon: string; // Use icon name or path
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  xp: number;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: "daily" | "weekly";
}

export interface Student {
  id: string;
  name: string;
  level: number;
  currentXp: number;
  nextLevelXp: number;
  avatar: string;
  streak: number;
}

export const mockStudent: Student = {
  id: "s1",
  name: "Jordan Lee",
  level: 4,
  currentXp: 2450,
  nextLevelXp: 3000,
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
  streak: 12
};

export const skills: Skill[] = [
  // Foundation
  {
    id: "f1",
    title: "Digital Basics",
    category: "graphic-design",
    status: "completed",
    description: "Learn file formats, resolution, and basic tools.",
    xp: 100,
    prerequisites: [],
    icon: "Box"
  },
  // Graphic Design Path
  {
    id: "gd1",
    title: "Photoshop I",
    category: "graphic-design",
    status: "completed",
    description: "Layers, masking, and adjustment layers.",
    xp: 300,
    prerequisites: ["f1"],
    icon: "Palette"
  },
  {
    id: "gd2",
    title: "Illustrator I",
    category: "graphic-design",
    status: "available",
    description: "Vector paths, pen tool, and typography.",
    xp: 300,
    prerequisites: ["gd1"],
    icon: "Palette"
  },
  // Video Path
  {
    id: "v1",
    title: "Premiere Pro I",
    category: "video",
    status: "available",
    description: "Timeline editing, transitions, and export.",
    xp: 300,
    prerequisites: ["f1"],
    icon: "Video"
  },
  {
    id: "v2",
    title: "After Effects I",
    category: "video",
    status: "locked",
    description: "Keyframes, motion graphics basics.",
    xp: 500,
    prerequisites: ["v1", "gd1"],
    icon: "Camera"
  },
  // Game Design Path
  {
    id: "g1",
    title: "Unity Basics",
    category: "game-design",
    status: "in-progress",
    description: "Interface, game objects, and components.",
    xp: 400,
    prerequisites: ["f1"],
    icon: "Gamepad2"
  },
  {
    id: "g2",
    title: "C# Scripting",
    category: "game-design",
    status: "locked",
    description: "Variables, functions, and loops for games.",
    xp: 600,
    prerequisites: ["g1"],
    icon: "Code"
  }
];

export const activeQuests: Quest[] = [
  {
    id: "q1",
    title: "Neon City Concept",
    description: "Create a cyberpunk street scene using only 3 colors.",
    xp: 150,
    duration: "45m",
    difficulty: "Medium",
    category: "daily"
  },
  {
    id: "q2",
    title: "Walk Cycle",
    description: "Animate a basic 2-leg walk cycle in any software.",
    xp: 300,
    duration: "2h",
    difficulty: "Hard",
    category: "weekly"
  },
  {
    id: "q3",
    title: "Quick Sketch",
    description: "Sketch 5 thumbnails for a game character.",
    xp: 50,
    duration: "15m",
    difficulty: "Easy",
    category: "daily"
  }
];

export const leaderboard = [
  { id: 1, name: "Sarah J.", xp: 5200, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
  { id: 2, name: "Mike T.", xp: 4850, avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100" },
  { id: 3, name: "Jordan Lee", xp: 2450, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" },
  { id: 4, name: "Alex R.", xp: 2100, avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100" },
  { id: 5, name: "Kim Y.", xp: 1950, avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100" },
];
