export type LessonAudience = "core" | "student" | "teacher";

export interface Lesson {
  id: string;
  week: number; // 1..52
  audience: LessonAudience;
  title: string;
  summary: string;
  learningGoals: string[];
  youtubeUrl: string; // can be placeholder until you paste real links
  durationMinutes?: number;
  tags: string[];
}

// 52 shared core lessons (Week 1..52)
export const coreLessons: Lesson[] = Array.from({ length: 52 }, (_, i) => {
  const week = i + 1;
  return {
    id: `core-${week}`,
    week,
    audience: "core",
    title: `Week ${week}: Core AI Foundations`,
    summary: "A weekly lesson covering AI fundamentals, responsible use, and practical workflows.",
    learningGoals: [
      "Understand a key AI concept",
      "Practice a safe, responsible AI workflow",
      "Reflect on real-world use cases",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
    tags: ["foundations", "ethics", "prompting"],
  };
});

// 52 student-only lessons focused on AI for art + film (Week 1..52)
export const studentLessons: Lesson[] = Array.from({ length: 52 }, (_, i) => {
  const week = i + 1;
  return {
    id: `student-${week}`,
    week,
    audience: "student",
    title: `Week ${week}: AI in Art & Film`,
    summary: "Hands-on creative workflows using AI for ideation, story, visuals, audio, and editing."
      + " (Prototype content until links are added.)",
    learningGoals: [
      "Use AI to brainstorm and iterate creatively",
      "Apply an AI workflow to a mini creative assignment",
      "Cite sources and respect rights/consent",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
    tags: ["creative", "film", "art"],
  };
});

// 52 teacher-only lessons focused on teaching AI (Week 1..52)
export const teacherLessons: Lesson[] = Array.from({ length: 52 }, (_, i) => {
  const week = i + 1;
  return {
    id: `teacher-${week}`,
    week,
    audience: "teacher",
    title: `Week ${week}: Teaching AI`,
    summary: "How to teach AI concepts, set classroom norms, evaluate work, and guide responsible use.",
    learningGoals: [
      "Explain AI clearly (what it is / isn’t)",
      "Teach safe usage and classroom policies",
      "Design an activity + assessment rubric",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
    tags: ["pedagogy", "policy", "assessment"],
  };
});
