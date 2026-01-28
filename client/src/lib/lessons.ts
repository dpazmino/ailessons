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
,
  {
    id: "core-9",
    week: 9,
    audience: "core",
    title: "Week 9: Reinforcement Learning",
    summary: "Learn how AI learns through trial and error, like training a pet with rewards.",
    learningGoals: [
      "Understand reinforcement learning basics",
      "See how AI learns from feedback",
      "Explore game-playing AI examples"
    ],
    videos: [
      {
        title: "Reinforcement Learning - Crash Course AI #9",
        youtubeUrl: "https://www.youtube.com/watch?v=nIgIv4IfJ6s",
        durationMinutes: 12,
        description: "Learning through rewards and feedback"
      },
      {
        title: "Q-Learning Explained - Simply Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=qhRNvCVVJaA",
        durationMinutes: 8,
        description: "Simple introduction to Q-learning"
      },
      {
        title: "How AI Learns to Play Games",
        youtubeUrl: "https://www.youtube.com/watch?v=V1eYniJ0Rnk",
        durationMinutes: 15,
        description: "From Pong to complex strategy games"
      }
    ],
    tags: ["reinforcement-learning", "games", "rewards"]
  },
  {
    id: "core-10",
    week: 10,
    audience: "core",
    title: "Week 10: Symbolic AI & Logic",
    summary: "Explore how AI can use rules and logic to solve problems, like an expert system.",
    learningGoals: [
      "Understand symbolic AI vs neural networks",
      "Learn about expert systems",
      "See logic-based AI applications"
    ],
    videos: [
      {
        title: "Symbolic AI - Crash Course AI #10",
        youtubeUrl: "https://www.youtube.com/watch?v=XQWB-eFDftM",
        durationMinutes: 10,
        description: "Using logic and rules instead of learning"
      },
      {
        title: "What is an Expert System?",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 8,
        description: "How rule-based AI systems work"
      },
      {
        title: "AI Problem Solving Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=2X1rODhPoI0",
        durationMinutes: 12,
        description: "Different approaches to AI reasoning"
      }
    ],
    tags: ["symbolic-ai", "logic", "expert-systems"]
  },
  {
    id: "core-11",
    week: 11,
    audience: "core",
    title: "Week 11: Robotics & AI",
    summary: "See how AI powers robots to move, navigate, and interact with the physical world.",
    learningGoals: [
      "Understand AI in robotics",
      "Learn about sensors and movement",
      "See real-world robot applications"
    ],
    videos: [
      {
        title: "Robotics - Crash Course AI #11",
        youtubeUrl: "https://www.youtube.com/watch?v=2tJCHfXP6NI",
        durationMinutes: 11,
        description: "How AI powers physical robots"
      },
      {
        title: "How Robots Learn - Boston Dynamics",
        youtubeUrl: "https://www.youtube.com/watch?v=fn3KWM1kuAw",
        durationMinutes: 4,
        description: "Behind the scenes of robot training"
      },
      {
        title: "Self-Driving Cars Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=aaOB-ErYq6Y",
        durationMinutes: 14,
        description: "How AI helps cars see and drive"
      }
    ],
    tags: ["robotics", "automation", "self-driving"]
  },
  {
    id: "core-12",
    week: 12,
    audience: "core",
    title: "Week 12: AI Playing Games",
    summary: "Learn how AI masters games from chess to video games, and what this teaches us.",
    learningGoals: [
      "See how AI approaches different games",
      "Understand game-playing strategies",
      "Learn what games teach us about AI"
    ],
    videos: [
      {
        title: "AI Playing Games - Crash Course AI #12",
        youtubeUrl: "https://www.youtube.com/watch?v=wdmM9mXqr_4",
        durationMinutes: 12,
        description: "From chess to video games"
      },
      {
        title: "How AlphaGo Mastered Go",
        youtubeUrl: "https://www.youtube.com/watch?v=WXuK6gekU1Y",
        durationMinutes: 9,
        description: "The story of AI beating the world champion"
      },
      {
        title: "AI in Video Games Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=1JNsKSj1vFk",
        durationMinutes: 11,
        description: "How game AI creates challenging opponents"
      }
    ],
    tags: ["games", "alphago", "strategy"]
  },
  {
    id: "core-13",
    week: 13,
    audience: "core",
    title: "Week 13: Hands-On: Build a Game AI",
    summary: "Watch how to create an AI that plays games using reinforcement learning.",
    learningGoals: [
      "See a game AI project step by step",
      "Understand the training process",
      "Learn about reward design"
    ],
    videos: [
      {
        title: "Let's Make an AI That Destroys Video Games - Crash Course AI #13",
        youtubeUrl: "https://www.youtube.com/watch?v=VhMMS9P5Wek",
        durationMinutes: 12,
        description: "Lab: Building a game-playing AI"
      },
      {
        title: "Training AI to Play Snake",
        youtubeUrl: "https://www.youtube.com/watch?v=PJl4iabBEz0",
        durationMinutes: 15,
        description: "Simple example of game AI training"
      },
      {
        title: "AI Learns to Play Flappy Bird",
        youtubeUrl: "https://www.youtube.com/watch?v=WSW-5m8lRMs",
        durationMinutes: 8,
        description: "Fun example of AI learning a game"
      }
    ],
    tags: ["hands-on", "games", "reinforcement-learning"]
  },
  {
    id: "core-14",
    week: 14,
    audience: "core",
    title: "Week 14: Humans & AI Working Together",
    summary: "Explore how humans and AI can collaborate, each bringing their strengths.",
    learningGoals: [
      "Understand human-AI collaboration",
      "Learn when AI helps vs. when humans are needed",
      "See examples of teamwork"
    ],
    videos: [
      {
        title: "Humans and AI Working Together - Crash Course AI #14",
        youtubeUrl: "https://www.youtube.com/watch?v=4fLpn3wVlLo",
        durationMinutes: 10,
        description: "Collaboration between humans and AI"
      },
      {
        title: "How AI Augments Human Creativity",
        youtubeUrl: "https://www.youtube.com/watch?v=jYpNQjMGmJk",
        durationMinutes: 12,
        description: "AI as a creative partner"
      },
      {
        title: "The Future of Work with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=fRj34o4hN4I",
        durationMinutes: 15,
        description: "How jobs are changing with AI"
      }
    ],
    tags: ["collaboration", "augmentation", "future-of-work"]
  },
  {
    id: "core-15",
    week: 15,
    audience: "core",
    title: "Week 15: How YouTube & Netflix Know What You Like",
    summary: "Discover how recommendation systems work and why they're so effective.",
    learningGoals: [
      "Understand recommendation algorithms",
      "Learn about collaborative filtering",
      "See how platforms personalize content"
    ],
    videos: [
      {
        title: "How YouTube Knows What You Should Watch - Crash Course AI #15",
        youtubeUrl: "https://www.youtube.com/watch?v=8fVCTj-bT8c",
        durationMinutes: 11,
        description: "The AI behind video recommendations"
      },
      {
        title: "How Netflix's Recommendation System Works",
        youtubeUrl: "https://www.youtube.com/watch?v=n3RKsY2H-NE",
        durationMinutes: 8,
        description: "Behind the scenes of Netflix AI"
      },
      {
        title: "The Filter Bubble Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=Zk1o2BpC79Q",
        durationMinutes: 6,
        description: "How recommendations can limit what we see"
      }
    ],
    tags: ["recommendations", "personalization", "algorithms"]
  },
  {
    id: "core-16",
    week: 16,
    audience: "core",
    title: "Week 16: Hands-On: Build a Recommender",
    summary: "See how to build a simple movie recommendation system step by step.",
    learningGoals: [
      "Understand how recommenders are built",
      "Learn about user preferences and similarities",
      "See the math behind suggestions"
    ],
    videos: [
      {
        title: "Let's Make a Movie Recommendation System - Crash Course AI #16",
        youtubeUrl: "https://www.youtube.com/watch?v=cIzBqSaTbYA",
        durationMinutes: 11,
        description: "Lab: Building a recommender from scratch"
      },
      {
        title: "Collaborative Filtering Explained - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=h9gpufJFF-0",
        durationMinutes: 15,
        description: "The core algorithm behind recommendations"
      },
      {
        title: "Content-Based vs Collaborative Filtering",
        youtubeUrl: "https://www.youtube.com/watch?v=v90un9ALRzw",
        durationMinutes: 10,
        description: "Two approaches to recommendations"
      }
    ],
    tags: ["hands-on", "recommendations", "collaborative-filtering"]
  },
  {
    id: "core-17",
    week: 17,
    audience: "core",
    title: "Week 17: How Search Engines Work",
    summary: "Learn how AI helps search engines find exactly what you're looking for.",
    learningGoals: [
      "Understand web search basics",
      "Learn about ranking and relevance",
      "See how AI improves search results"
    ],
    videos: [
      {
        title: "Web Search - Crash Course AI #17",
        youtubeUrl: "https://www.youtube.com/watch?v=R6GZ16gG7Ow",
        durationMinutes: 12,
        description: "How Google and other search engines work"
      },
      {
        title: "How Google Search Actually Works",
        youtubeUrl: "https://www.youtube.com/watch?v=0eKVizvYSUQ",
        durationMinutes: 5,
        description: "Official Google explanation"
      },
      {
        title: "PageRank Explained Simply",
        youtubeUrl: "https://www.youtube.com/watch?v=P8Kt6Abq_rM",
        durationMinutes: 9,
        description: "The algorithm that started it all"
      }
    ],
    tags: ["search", "google", "web"]
  },
  {
    id: "core-18",
    week: 18,
    audience: "core",
    title: "Week 18: AI Bias & Fairness",
    summary: "Explore how AI can be unfair and what we can do about it.",
    learningGoals: [
      "Recognize bias in AI systems",
      "Understand where bias comes from",
      "Learn about fairness in AI"
    ],
    videos: [
      {
        title: "Algorithmic Bias and Fairness - Crash Course AI #18",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 11,
        description: "Why AI can be unfair and how to fix it"
      },
      {
        title: "The Coded Gaze - TED Talk",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 9,
        description: "Joy Buolamwini on bias in facial recognition"
      },
      {
        title: "What is Algorithmic Bias?",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 6,
        description: "Simple explanation of AI fairness issues"
      }
    ],
    tags: ["ethics", "bias", "fairness"]
  },
  {
    id: "core-19",
    week: 19,
    audience: "core",
    title: "Week 19: Hands-On: Image Classification",
    summary: "See how AI learns to tell cats from dogs and other image recognition tasks.",
    learningGoals: [
      "Understand image classification",
      "See how training data affects results",
      "Learn about accuracy and errors"
    ],
    videos: [
      {
        title: "Cats vs Dogs? Let's Make an AI to Settle This - Crash Course AI #19",
        youtubeUrl: "https://www.youtube.com/watch?v=j2Q_xffZq7U",
        durationMinutes: 11,
        description: "Lab: Building an image classifier"
      },
      {
        title: "Convolutional Neural Networks Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=YRhxdVk_sIs",
        durationMinutes: 14,
        description: "How AI sees and understands images"
      },
      {
        title: "How Machines See: Computer Vision",
        youtubeUrl: "https://www.youtube.com/watch?v=-4E2-0sxVUM",
        durationMinutes: 10,
        description: "Introduction to computer vision"
      }
    ],
    tags: ["hands-on", "computer-vision", "image-classification"]
  },
  {
    id: "core-20",
    week: 20,
    audience: "core",
    title: "Week 20: The Future of AI",
    summary: "Look ahead at what's coming in AI and what it means for society.",
    learningGoals: [
      "Explore future AI possibilities",
      "Understand AGI concepts",
      "Think critically about AI's impact"
    ],
    videos: [
      {
        title: "The Future of Artificial Intelligence - Crash Course AI #20",
        youtubeUrl: "https://www.youtube.com/watch?v=aE5XxqQysLc",
        durationMinutes: 12,
        description: "What's next for AI technology"
      },
      {
        title: "What is AGI?",
        youtubeUrl: "https://www.youtube.com/watch?v=YXYcvxg_Yro",
        durationMinutes: 10,
        description: "Artificial General Intelligence explained"
      },
      {
        title: "AI Safety and the Future",
        youtubeUrl: "https://www.youtube.com/watch?v=pYXy-A4siMw",
        durationMinutes: 15,
        description: "Thinking about AI responsibly"
      }
    ],
    tags: ["future", "agi", "society"]
  },
  {
    id: "core-21",
    week: 21,
    audience: "core",
    title: "Week 21: How ChatGPT Works",
    summary: "Understand the technology behind ChatGPT and other AI chatbots.",
    learningGoals: [
      "Learn how large language models work",
      "Understand transformers at a high level",
      "See the training process behind ChatGPT"
    ],
    videos: [
      {
        title: "How ChatGPT Works - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=jV1_oY8cS4E",
        durationMinutes: 17,
        description: "Technical explanation made accessible"
      },
      {
        title: "Transformers: The Tech Behind LLMs - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=wjZofJX0v4M",
        durationMinutes: 27,
        description: "Visual guide to transformer architecture"
      },
      {
        title: "ChatGPT Explained in 5 Minutes",
        youtubeUrl: "https://www.youtube.com/watch?v=0uQqMxXoNVs",
        durationMinutes: 5,
        description: "Quick overview for beginners"
      }
    ],
    tags: ["chatgpt", "llm", "transformers"]
  },
  {
    id: "core-22",
    week: 22,
    audience: "core",
    title: "Week 22: Prompt Engineering Basics",
    summary: "Learn how to communicate effectively with AI to get better results.",
    learningGoals: [
      "Write clear and effective prompts",
      "Understand what makes prompts work",
      "Practice prompt techniques"
    ],
    videos: [
      {
        title: "Prompt Engineering 101",
        youtubeUrl: "https://www.youtube.com/watch?v=_ZvnD96BsXk",
        durationMinutes: 15,
        description: "Getting started with prompting"
      },
      {
        title: "How to Talk to AI: Prompting Tips",
        youtubeUrl: "https://www.youtube.com/watch?v=jC4v5AS4RIM",
        durationMinutes: 12,
        description: "Practical prompting strategies"
      },
      {
        title: "Common Prompting Mistakes to Avoid",
        youtubeUrl: "https://www.youtube.com/watch?v=r5-_GbKKxSo",
        durationMinutes: 10,
        description: "What not to do when prompting AI"
      }
    ],
    tags: ["prompting", "chatgpt", "skills"]
  },
  {
    id: "core-23",
    week: 23,
    audience: "core",
    title: "Week 23: AI for Writing & Research",
    summary: "Use AI responsibly as a writing and research assistant.",
    learningGoals: [
      "Use AI to brainstorm ideas",
      "Learn to fact-check AI outputs",
      "Practice ethical AI-assisted writing"
    ],
    videos: [
      {
        title: "Using AI for Writing - Best Practices",
        youtubeUrl: "https://www.youtube.com/watch?v=RPF_fHwuP2g",
        durationMinutes: 14,
        description: "Responsible AI-assisted writing"
      },
      {
        title: "How Students Should Use ChatGPT",
        youtubeUrl: "https://www.youtube.com/watch?v=oc-A8i-jPFI",
        durationMinutes: 12,
        description: "Educational guidelines for AI use"
      },
      {
        title: "Fact-Checking AI: Why It's Essential",
        youtubeUrl: "https://www.youtube.com/watch?v=P1vkxXSorJ4",
        durationMinutes: 8,
        description: "Never trust AI without verification"
      }
    ],
    tags: ["writing", "research", "ethics"]
  },
  {
    id: "core-24",
    week: 24,
    audience: "core",
    title: "Week 24: AI Image Generation",
    summary: "Learn how AI creates images from text descriptions.",
    learningGoals: [
      "Understand how image AI works",
      "Learn about diffusion models",
      "See creative possibilities"
    ],
    videos: [
      {
        title: "How AI Image Generators Work",
        youtubeUrl: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
        durationMinutes: 13,
        description: "The tech behind DALL-E and Midjourney"
      },
      {
        title: "Diffusion Models Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=HoKDTa5jHvg",
        durationMinutes: 15,
        description: "How AI learns to generate images"
      },
      {
        title: "AI Art: The Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=4eQP0FvXfL4",
        durationMinutes: 10,
        description: "Getting started with AI image creation"
      }
    ],
    tags: ["image-generation", "midjourney", "dall-e"]
  },
  {
    id: "core-25",
    week: 25,
    audience: "core",
    title: "Week 25: AI Ethics & Responsibility",
    summary: "Explore the ethical questions around AI and responsible use.",
    learningGoals: [
      "Understand AI ethical issues",
      "Learn about consent and privacy",
      "Think critically about AI impacts"
    ],
    videos: [
      {
        title: "AI Ethics Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=aGwYtUzMQUk",
        durationMinutes: 12,
        description: "Key ethical considerations in AI"
      },
      {
        title: "Privacy in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=pT19VwBAqKA",
        durationMinutes: 10,
        description: "How AI affects your privacy"
      },
      {
        title: "Responsible AI Use - Guidelines",
        youtubeUrl: "https://www.youtube.com/watch?v=0uQqMxXoNVs",
        durationMinutes: 8,
        description: "Best practices for ethical AI use"
      }
    ],
    tags: ["ethics", "privacy", "responsibility"]
  },
  {
    id: "core-26",
    week: 26,
    audience: "core",
    title: "Week 26: Deepfakes & Misinformation",
    summary: "Learn to recognize fake AI-generated content and protect yourself.",
    learningGoals: [
      "Understand what deepfakes are",
      "Learn to spot fake content",
      "Know how to verify information"
    ],
    videos: [
      {
        title: "What Are Deepfakes?",
        youtubeUrl: "https://www.youtube.com/watch?v=gLoI9hAX9dw",
        durationMinutes: 10,
        description: "Understanding AI-generated fake videos"
      },
      {
        title: "How to Spot Deepfakes",
        youtubeUrl: "https://www.youtube.com/watch?v=dMF2i3A9Lzc",
        durationMinutes: 8,
        description: "Tips for identifying fake content"
      },
      {
        title: "AI Misinformation: How to Stay Safe",
        youtubeUrl: "https://www.youtube.com/watch?v=yGJdlstB0Xo",
        durationMinutes: 12,
        description: "Protecting yourself from AI-generated lies"
      }
    ],
    tags: ["deepfakes", "misinformation", "media-literacy"]
  },
  {
    id: "core-27",
    week: 27,
    audience: "core",
    title: "Week 27: AI in Healthcare",
    summary: "See how AI is helping doctors and improving healthcare.",
    learningGoals: [
      "Learn about medical AI applications",
      "Understand AI diagnosis tools",
      "See the future of healthcare AI"
    ],
    videos: [
      {
        title: "AI in Medicine Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=HEQQ6yCXkJM",
        durationMinutes: 14,
        description: "How AI helps doctors save lives"
      },
      {
        title: "How AI Detects Cancer",
        youtubeUrl: "https://www.youtube.com/watch?v=Y2SjYNVBNlY",
        durationMinutes: 10,
        description: "AI-powered medical imaging"
      },
      {
        title: "The Future of AI Healthcare",
        youtubeUrl: "https://www.youtube.com/watch?v=0Rnq1NpHdmw",
        durationMinutes: 12,
        description: "What's coming in medical AI"
      }
    ],
    tags: ["healthcare", "medicine", "applications"]
  },
  {
    id: "core-28",
    week: 28,
    audience: "core",
    title: "Week 28: AI in Climate & Environment",
    summary: "Discover how AI is being used to fight climate change.",
    learningGoals: [
      "See AI environmental applications",
      "Learn about climate modeling",
      "Understand AI's energy impact"
    ],
    videos: [
      {
        title: "How AI is Fighting Climate Change",
        youtubeUrl: "https://www.youtube.com/watch?v=CxZWwYpEJD0",
        durationMinutes: 12,
        description: "AI solutions for environmental challenges"
      },
      {
        title: "AI for Good: Environmental Applications",
        youtubeUrl: "https://www.youtube.com/watch?v=m7bNMkzYxpQ",
        durationMinutes: 10,
        description: "Positive uses of AI technology"
      },
      {
        title: "The Environmental Cost of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=1YRIf6qLALU",
        durationMinutes: 8,
        description: "Understanding AI's carbon footprint"
      }
    ],
    tags: ["climate", "environment", "sustainability"]
  },
  {
    id: "core-29",
    week: 29,
    audience: "core",
    title: "Week 29: AI in Music & Audio",
    summary: "Explore how AI creates and enhances music and audio.",
    learningGoals: [
      "Learn about AI music generation",
      "See audio enhancement tools",
      "Understand copyright issues"
    ],
    videos: [
      {
        title: "How AI Makes Music",
        youtubeUrl: "https://www.youtube.com/watch?v=P1iUBxKCpXg",
        durationMinutes: 12,
        description: "AI composition and music creation"
      },
      {
        title: "AI Voice and Audio Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=hMh1lyeNsPc",
        durationMinutes: 10,
        description: "From voice cloning to audio enhancement"
      },
      {
        title: "Music AI: Ethics and Copyright",
        youtubeUrl: "https://www.youtube.com/watch?v=zVXZ4kNaKtQ",
        durationMinutes: 8,
        description: "Who owns AI-generated music?"
      }
    ],
    tags: ["music", "audio", "creative-ai"]
  },
  {
    id: "core-30",
    week: 30,
    audience: "core",
    title: "Week 30: Mid-Year Review: AI Fundamentals",
    summary: "Review and reinforce the key AI concepts from the first half of the year.",
    learningGoals: [
      "Revisit core AI concepts",
      "Connect ideas together",
      "Prepare for advanced topics"
    ],
    videos: [
      {
        title: "AI Fundamentals Recap",
        youtubeUrl: "https://www.youtube.com/watch?v=GvYYFloV0aA",
        durationMinutes: 12,
        description: "Review: What is AI?"
      },
      {
        title: "Machine Learning Refresher - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 7,
        description: "Quick review of ML basics"
      },
      {
        title: "Neural Networks Overview - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Review: How neural networks work"
      }
    ],
    tags: ["review", "fundamentals", "recap"]
  }
];

// Continue with weeks 31-52 as placeholders
for (let week = 31; week <= 52; week++) {
  const topics = [
    { week: 31, title: "AI for Video Creation", tags: ["video", "creative-ai"] },
    { week: 32, title: "AI Coding Assistants", tags: ["coding", "productivity"] },
    { week: 33, title: "AI Translation & Languages", tags: ["language", "translation"] },
    { week: 34, title: "Voice Assistants & Speech AI", tags: ["voice", "speech"] },
    { week: 35, title: "AI in Social Media", tags: ["social-media", "algorithms"] },
    { week: 36, title: "AI and Jobs: What's Changing", tags: ["careers", "future-of-work"] },
    { week: 37, title: "AI Creativity vs Human Creativity", tags: ["creativity", "art"] },
    { week: 38, title: "Building with AI: No-Code Tools", tags: ["no-code", "tools"] },
    { week: 39, title: "AI Safety & Alignment", tags: ["safety", "alignment"] },
    { week: 40, title: "AI Regulation & Policy", tags: ["policy", "law"] },
    { week: 41, title: "Open Source vs Closed AI", tags: ["open-source", "access"] },
    { week: 42, title: "AI Accessibility & Inclusion", tags: ["accessibility", "inclusion"] },
    { week: 43, title: "AI and Mental Health", tags: ["mental-health", "wellbeing"] },
    { week: 44, title: "AI in Education", tags: ["education", "learning"] },
    { week: 45, title: "AI Research Careers", tags: ["careers", "research"] },
    { week: 46, title: "Starting Your AI Projects", tags: ["projects", "hands-on"] },
    { week: 47, title: "AI Communities & Resources", tags: ["community", "resources"] },
    { week: 48, title: "AI Trends: What's Next", tags: ["trends", "future"] },
    { week: 49, title: "Building Your AI Portfolio", tags: ["portfolio", "careers"] },
    { week: 50, title: "AI Ethics Case Studies", tags: ["ethics", "case-studies"] },
    { week: 51, title: "Final Project Planning", tags: ["projects", "capstone"] },
    { week: 52, title: "Year in Review & Next Steps", tags: ["review", "next-steps"] }
  ];
  
  const topic = topics.find(t => t.week === week) || { title: `Core AI Foundations`, tags: ["foundations"] };
  
  coreLessons.push({
    id: `core-${week}`,
    week,
    audience: "core",
    title: `Week ${week}: ${topic.title}`,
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
    tags: topic.tags,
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
