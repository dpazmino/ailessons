export type LessonAudience = "core" | "student" | "teacher";

export interface Video {
  title: string;
  youtubeUrl: string;
  durationMinutes: number;
  description?: string;
}

export interface Lesson {
  id: string;
  week: number; // 1..52
  audience: LessonAudience;
  title: string;
  summary: string;
  learningGoals: string[];
  videos: Video[]; // 3 videos per week
  tags: string[];
}

// 52 shared core lessons (Week 1..52)
// Core track: Beginner-friendly AI fundamentals using Crash Course AI, 3Blue1Brown, StatQuest, and other accessible sources
export const coreLessons: Lesson[] = [
  {
    id: "core-1",
    week: 1,
    audience: "core",
    title: "Week 1: What Is Artificial Intelligence?",
    summary: "Discover what AI is, how it works, and why it matters in everyday life. We'll explore the basics of AI through clear, visual explanations.",
    learningGoals: [
      "Define artificial intelligence in simple terms",
      "Identify AI in everyday applications",
      "Understand the difference between AI, machine learning, and deep learning"
    ],
    videos: [
      {
        title: "What Is Artificial Intelligence? - Crash Course AI #1",
        youtubeUrl: "https://www.youtube.com/watch?v=GvYYFloV0aA",
        durationMinutes: 12,
        description: "Jabril introduces AI basics and how machines learn from data"
      },
      {
        title: "But what is a neural network? - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Beautiful visual explanation of how neural networks work"
      },
      {
        title: "A Gentle Introduction to Machine Learning - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 7,
        description: "Simple intro to machine learning concepts for complete beginners"
      }
    ],
    tags: ["foundations", "introduction", "neural-networks"]
  },
  {
    id: "core-2",
    week: 2,
    audience: "core",
    title: "Week 2: How Do Machines Learn?",
    summary: "Learn how computers learn patterns from data through supervised learning and training. No programming required!",
    learningGoals: [
      "Understand supervised learning with examples",
      "Learn how machines use labeled data",
      "See real examples of training AI systems"
    ],
    videos: [
      {
        title: "Supervised Learning - Crash Course AI #2",
        youtubeUrl: "https://www.youtube.com/watch?v=4qVRBYAdLAo",
        durationMinutes: 11,
        description: "How machines learn from examples with labels"
      },
      {
        title: "Gradient Descent: How Neural Networks Learn - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
        durationMinutes: 21,
        description: "Visual explanation of how AI improves through learning"
      },
      {
        title: "Machine Learning Fundamentals: Bias and Variance - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=EuBBz3bI-aA",
        durationMinutes: 7,
        description: "Understanding the balance in machine learning models"
      }
    ],
    tags: ["supervised-learning", "training", "concepts"]
  },
  {
    id: "core-3",
    week: 3,
    audience: "core",
    title: "Week 3: Neural Networks & Deep Learning",
    summary: "Dive deeper into how neural networks process information, inspired by the human brain.",
    learningGoals: [
      "Understand the structure of neural networks",
      "Learn what \"deep learning\" means",
      "See how layers work together"
    ],
    videos: [
      {
        title: "Neural Networks and Deep Learning - Crash Course AI #3",
        youtubeUrl: "https://www.youtube.com/watch?v=oV3ZY6tJiA0",
        durationMinutes: 12,
        description: "Introduction to neural network architecture"
      },
      {
        title: "What is Backpropagation Really Doing? - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
        durationMinutes: 14,
        description: "How neural networks adjust and improve"
      },
      {
        title: "Neural Networks Pt. 1: Inside the Black Box - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=CqOfi41LfDw",
        durationMinutes: 18,
        description: "Step-by-step walkthrough of how neural networks work"
      }
    ],
    tags: ["neural-networks", "deep-learning", "architecture"]
  },
  {
    id: "core-4",
    week: 4,
    audience: "core",
    title: "Week 4: Training Neural Networks",
    summary: "Learn how AI systems improve over time and what makes training successful.",
    learningGoals: [
      "Understand the training process",
      "Learn about optimization and improvement",
      "Recognize challenges in training AI"
    ],
    videos: [
      {
        title: "Training Neural Networks - Crash Course AI #4",
        youtubeUrl: "https://www.youtube.com/watch?v=5tvmMX8r_OM",
        durationMinutes: 11,
        description: "How we teach neural networks to get better"
      },
      {
        title: "Backpropagation Calculus - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=tIeHLnjs5U8",
        durationMinutes: 10,
        description: "The math behind learning (explained visually)"
      },
      {
        title: "Gradient Descent, Step-by-Step - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=sDv4f4s2SB8",
        durationMinutes: 21,
        description: "Clear walkthrough of the optimization process"
      }
    ],
    tags: ["training", "optimization", "backpropagation"]
  },
  {
    id: "core-5",
    week: 5,
    audience: "core",
    title: "Week 5: Hands-On: Handwriting Recognition",
    summary: "See AI in action with a practical example - teaching computers to read handwritten digits.",
    learningGoals: [
      "See a complete AI project from start to finish",
      "Understand how AI recognizes patterns in images",
      "Learn about real-world applications"
    ],
    videos: [
      {
        title: "How to Make an AI Read Your Handwriting - Crash Course AI #5",
        youtubeUrl: "https://www.youtube.com/watch?v=OZU1xjzI9TM",
        durationMinutes: 12,
        description: "Lab: Building a handwriting recognition system"
      },
      {
        title: "The MNIST Database Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=JB8T_zN7ZC0",
        durationMinutes: 10,
        description: "Understanding the famous handwritten digits dataset"
      },
      {
        title: "Image Classification with Neural Networks",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "How computers learn to see and classify images"
      }
    ],
    tags: ["hands-on", "image-recognition", "practice"]
  },
  {
    id: "core-6",
    week: 6,
    audience: "core",
    title: "Week 6: Unsupervised Learning",
    summary: "Discover how AI can find patterns in data without being told what to look for.",
    learningGoals: [
      "Understand unsupervised learning",
      "Learn about clustering and pattern discovery",
      "See when unsupervised learning is useful"
    ],
    videos: [
      {
        title: "Unsupervised Learning - Crash Course AI #6",
        youtubeUrl: "https://www.youtube.com/watch?v=rHeaoaiBM6Y",
        durationMinutes: 11,
        description: "Learning without labels - discovering hidden patterns"
      },
      {
        title: "K-means Clustering - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=4b5d3muPQmA",
        durationMinutes: 9,
        description: "Simple explanation of clustering algorithms"
      },
      {
        title: "Principal Component Analysis (PCA) - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=FgakZw6K1QQ",
        durationMinutes: 20,
        description: "Finding the most important patterns in data"
      }
    ],
    tags: ["unsupervised-learning", "clustering", "patterns"]
  },
  {
    id: "core-7",
    week: 7,
    audience: "core",
    title: "Week 7: Natural Language Processing",
    summary: "Learn how AI understands and generates human language - from chatbots to translation.",
    learningGoals: [
      "Understand how AI processes text",
      "Learn about language models",
      "See applications like chatbots and translation"
    ],
    videos: [
      {
        title: "Natural Language Processing - Crash Course AI #7",
        youtubeUrl: "https://www.youtube.com/watch?v=oi0JXuL19TA",
        durationMinutes: 13,
        description: "How computers understand human language"
      },
      {
        title: "Large Language Models Explained Briefly - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
        durationMinutes: 8,
        description: "Quick intro to how ChatGPT-style AI works"
      },
      {
        title: "Word Embeddings and Word2Vec - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=viZrOnJclY0",
        durationMinutes: 21,
        description: "How AI represents words as numbers"
      }
    ],
    tags: ["nlp", "language", "text"]
  },
  {
    id: "core-8",
    week: 8,
    audience: "core",
    title: "Week 8: Hands-On: Text Generation",
    summary: "Build an understanding of how AI generates text like a YouTuber or writer.",
    learningGoals: [
      "See how text generation works",
      "Understand language patterns and prediction",
      "Explore creative AI writing"
    ],
    videos: [
      {
        title: "Make an AI Sound Like a YouTuber - Crash Course AI #8",
        youtubeUrl: "https://www.youtube.com/watch?v=7ami7-EDmI4",
        durationMinutes: 11,
        description: "Lab: Teaching AI to generate text in different styles"
      },
      {
        title: "Recurrent Neural Networks (RNN) - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=AsNTP8Kwu80",
        durationMinutes: 11,
        description: "Networks that handle sequences and text"
      },
      {
        title: "Long Short-Term Memory (LSTM) - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=YCzL96nL7j0",
        durationMinutes: 12,
        description: "How AI remembers context in text"
      }
    ],
    tags: ["hands-on", "text-generation", "nlp"]
  }
];

// Continue with weeks 9-52 as placeholders for now
for (let week = 9; week <= 52; week++) {
  coreLessons.push({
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
    videos: [
      {
        title: "Video 1 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 2 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 3 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      }
    ],
    tags: ["foundations", "ethics", "prompting"],
  });
}

// 52 student-only lessons focused on AI for art + film (Week 1..52)
export const studentLessons: Lesson[] = Array.from({ length: 52 }, (_, i) => {
  const week = i + 1;
  return {
    id: `student-${week}`,
    week,
    audience: "student",
    title: `Week ${week}: AI in Art & Film`,
    summary: "Hands-on creative workflows using AI for ideation, story, visuals, audio, and editing.",
    learningGoals: [
      "Use AI to brainstorm and iterate creatively",
      "Apply an AI workflow to a mini creative assignment",
      "Cite sources and respect rights/consent",
    ],
    videos: [
      {
        title: "Video 1 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 2 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 3 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      }
    ],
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
      "Explain AI clearly (what it is / isn't)",
      "Teach safe usage and classroom policies",
      "Design an activity + assessment rubric",
    ],
    videos: [
      {
        title: "Video 1 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 2 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      },
      {
        title: "Video 3 (To be curated)",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER",
        durationMinutes: 15,
      }
    ],
    tags: ["pedagogy", "policy", "assessment"],
  };
});
