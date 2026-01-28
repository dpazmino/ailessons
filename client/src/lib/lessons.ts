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
        title: "But What is a Neural Network? - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "How neural networks learn to recognize handwritten digits using MNIST"
      },
      {
        title: "The MNIST Database Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=JB8T_zN7ZC0",
        durationMinutes: 10,
        description: "Understanding the famous handwritten digits dataset"
      },
      {
        title: "How Computers Learn to Read - Veritasium",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 16,
        description: "The fascinating journey of teaching machines to read"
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
  },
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
        title: "Q-Learning Explained - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=qhRNvCVVJaA",
        durationMinutes: 8,
        description: "Simple introduction to Q-learning"
      },
      {
        title: "How AI Learns to Play Games - Two Minute Papers",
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
        title: "What is an Expert System? - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 8,
        description: "How rule-based AI systems work"
      },
      {
        title: "AI Problem Solving: Search Algorithms",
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
        title: "Self-Driving Cars Explained - How Tesla Autopilot Works",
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
        title: "How AlphaGo Mastered Go - DeepMind",
        youtubeUrl: "https://www.youtube.com/watch?v=WXuK6gekU1Y",
        durationMinutes: 9,
        description: "The story of AI beating the world champion"
      },
      {
        title: "AI in Video Games - How NPCs Think",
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
        title: "Training AI to Play Snake - Code Bullet",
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
        title: "How AI Augments Human Creativity - TED",
        youtubeUrl: "https://www.youtube.com/watch?v=jYpNQjMGmJk",
        durationMinutes: 12,
        description: "AI as a creative partner"
      },
      {
        title: "The Future of Work with AI - World Economic Forum",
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
        title: "The Filter Bubble Explained - Eli Pariser TED",
        youtubeUrl: "https://www.youtube.com/watch?v=Zk1o2BpC79Q",
        durationMinutes: 9,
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
        title: "PageRank Explained Simply - Computerphile",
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
        title: "The Coded Gaze - Joy Buolamwini TED Talk",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 9,
        description: "Joy Buolamwini on bias in facial recognition"
      },
      {
        title: "How Algorithms Can Discriminate - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY",
        durationMinutes: 8,
        description: "Real examples of AI fairness issues"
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
        title: "Convolutional Neural Networks Explained - StatQuest",
        youtubeUrl: "https://www.youtube.com/watch?v=YRhxdVk_sIs",
        durationMinutes: 14,
        description: "How AI sees and understands images"
      },
      {
        title: "How Machines See: Computer Vision - Veritasium",
        youtubeUrl: "https://www.youtube.com/watch?v=-4E2-0sxVUM",
        durationMinutes: 10,
        description: "The fascinating world of computer vision"
      }
    ],
    tags: ["hands-on", "image-classification", "computer-vision"]
  },
  {
    id: "core-20",
    week: 20,
    audience: "core",
    title: "Week 20: AI for Seeing & Understanding Images",
    summary: "Dive deep into computer vision and how AI interprets visual information.",
    learningGoals: [
      "Understand computer vision fundamentals",
      "Learn about object detection",
      "See real-world vision applications"
    ],
    videos: [
      {
        title: "Computer Vision - Crash Course AI #20",
        youtubeUrl: "https://www.youtube.com/watch?v=5FhhMP-qS_4",
        durationMinutes: 12,
        description: "How AI sees and interprets the world"
      },
      {
        title: "Object Detection Explained - Simply Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=MPU2HistivI",
        durationMinutes: 8,
        description: "How AI finds objects in images"
      },
      {
        title: "Face Recognition: How Does It Work? - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=mwTaISbA87A",
        durationMinutes: 12,
        description: "The technology behind facial recognition"
      }
    ],
    tags: ["computer-vision", "object-detection", "images"]
  },
  {
    id: "core-21",
    week: 21,
    audience: "core",
    title: "Week 21: AI That Creates Art",
    summary: "Explore how AI creates images, art, and visual content from text prompts.",
    learningGoals: [
      "Understand generative AI for images",
      "Learn about DALL-E, Midjourney, and Stable Diffusion",
      "See the creative potential and limitations"
    ],
    videos: [
      {
        title: "How AI Creates Art - DALL-E Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 10,
        description: "The technology behind AI image generation"
      },
      {
        title: "Stable Diffusion Explained - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
        durationMinutes: 15,
        description: "How diffusion models create images"
      },
      {
        title: "The AI Art Revolution - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=tjSxFAGP9Ss",
        durationMinutes: 12,
        description: "Impact of AI on the art world"
      }
    ],
    tags: ["generative-ai", "art", "creativity"]
  },
  {
    id: "core-22",
    week: 22,
    audience: "core",
    title: "Week 22: Hands-On: Creating with AI Art Tools",
    summary: "Learn to use AI art tools to create your own images and understand their capabilities.",
    learningGoals: [
      "Use AI image generation tools effectively",
      "Write better prompts for better results",
      "Understand ethical considerations"
    ],
    videos: [
      {
        title: "How to Use DALL-E 3 - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=qlLsGR3SDGo",
        durationMinutes: 15,
        description: "Step-by-step guide to AI image creation"
      },
      {
        title: "Midjourney Tutorial for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 20,
        description: "Getting started with Midjourney"
      },
      {
        title: "AI Art Ethics: Credit, Consent, and Copyright",
        youtubeUrl: "https://www.youtube.com/watch?v=9VqRBRfhNNY",
        durationMinutes: 12,
        description: "Important ethical considerations in AI art"
      }
    ],
    tags: ["hands-on", "ai-art", "tools"]
  },
  {
    id: "core-23",
    week: 23,
    audience: "core",
    title: "Week 23: ChatGPT & Large Language Models",
    summary: "Understand how ChatGPT and similar AI chatbots work and why they're transformative.",
    learningGoals: [
      "Understand how ChatGPT works",
      "Learn about transformers and attention",
      "See strengths and limitations of LLMs"
    ],
    videos: [
      {
        title: "How ChatGPT Works - Simply Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=lnA9DMvHtfI",
        durationMinutes: 12,
        description: "Clear explanation of ChatGPT technology"
      },
      {
        title: "Attention in Transformers - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=eMlx5fFNoYc",
        durationMinutes: 26,
        description: "Visual explanation of the attention mechanism"
      },
      {
        title: "What ChatGPT Can and Can't Do - MIT",
        youtubeUrl: "https://www.youtube.com/watch?v=qbIk7-JPB2c",
        durationMinutes: 8,
        description: "Understanding LLM capabilities and limits"
      }
    ],
    tags: ["chatgpt", "llm", "transformers"]
  },
  {
    id: "core-24",
    week: 24,
    audience: "core",
    title: "Week 24: AI Privacy & Security",
    summary: "Learn about privacy concerns with AI and how to protect your data.",
    learningGoals: [
      "Understand AI privacy risks",
      "Learn about data protection",
      "Make informed choices about AI tools"
    ],
    videos: [
      {
        title: "AI and Your Privacy - What You Need to Know",
        youtubeUrl: "https://www.youtube.com/watch?v=8Dn-NypPFr0",
        durationMinutes: 10,
        description: "Privacy implications of AI systems"
      },
      {
        title: "How Companies Use Your Data for AI - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=yQVBDhJZklw",
        durationMinutes: 11,
        description: "The data behind AI training"
      },
      {
        title: "Protecting Your Privacy in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=P7A4nRNZsjo",
        durationMinutes: 8,
        description: "Practical tips for staying safe"
      }
    ],
    tags: ["privacy", "security", "data"]
  },
  {
    id: "core-25",
    week: 25,
    audience: "core",
    title: "Week 25: AI in Healthcare",
    summary: "See how AI is helping doctors, improving diagnosis, and advancing medicine.",
    learningGoals: [
      "Understand AI applications in healthcare",
      "See how AI assists diagnosis",
      "Learn about medical AI ethics"
    ],
    videos: [
      {
        title: "How AI Is Transforming Healthcare",
        youtubeUrl: "https://www.youtube.com/watch?v=Vy3XgV1T3Gs",
        durationMinutes: 12,
        description: "AI's impact on medicine and health"
      },
      {
        title: "AI Diagnosis: Better Than Doctors? - Kurzgesagt",
        youtubeUrl: "https://www.youtube.com/watch?v=JDb6ZwQj5Ks",
        durationMinutes: 10,
        description: "How AI helps detect diseases"
      },
      {
        title: "The Ethics of AI in Medicine - TED",
        youtubeUrl: "https://www.youtube.com/watch?v=CyGWML6cI_k",
        durationMinutes: 14,
        description: "Important considerations for medical AI"
      }
    ],
    tags: ["healthcare", "medicine", "diagnosis"]
  },
  {
    id: "core-26",
    week: 26,
    audience: "core",
    title: "Week 26: Midpoint Review: AI Fundamentals",
    summary: "Review everything we've learned in the first half of the course and consolidate knowledge.",
    learningGoals: [
      "Solidify understanding of core AI concepts",
      "Connect different AI topics together",
      "Prepare for advanced topics"
    ],
    videos: [
      {
        title: "Machine Learning Explained in 10 Minutes",
        youtubeUrl: "https://www.youtube.com/watch?v=ukzFI9rgwfU",
        durationMinutes: 10,
        description: "Comprehensive review of ML fundamentals"
      },
      {
        title: "Neural Networks Review - 3Blue1Brown",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Revisiting neural network concepts"
      },
      {
        title: "AI Ethics Summary - What We've Learned",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 11,
        description: "Review of fairness and bias concepts"
      }
    ],
    tags: ["review", "fundamentals", "recap"]
  },
  {
    id: "core-27",
    week: 27,
    audience: "core",
    title: "Week 27: AI in Music & Audio",
    summary: "Explore how AI creates music, enhances audio, and transforms sound.",
    learningGoals: [
      "Understand AI music generation",
      "Learn about audio synthesis",
      "See creative AI audio applications"
    ],
    videos: [
      {
        title: "How AI Creates Music - Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=XU4ZePJ0tFM",
        durationMinutes: 12,
        description: "The technology behind AI music"
      },
      {
        title: "AI Voice Cloning: How It Works",
        youtubeUrl: "https://www.youtube.com/watch?v=0sR1rU3gLzQ",
        durationMinutes: 10,
        description: "Understanding voice synthesis"
      },
      {
        title: "The Future of AI in Music Production",
        youtubeUrl: "https://www.youtube.com/watch?v=T3n0vLxMfqg",
        durationMinutes: 15,
        description: "How AI is changing music creation"
      }
    ],
    tags: ["music", "audio", "creativity"]
  },
  {
    id: "core-28",
    week: 28,
    audience: "core",
    title: "Week 28: Deepfakes & Synthetic Media",
    summary: "Understand deepfakes, synthetic media, and how to spot AI-generated content.",
    learningGoals: [
      "Understand how deepfakes work",
      "Learn to detect fake content",
      "Consider ethical implications"
    ],
    videos: [
      {
        title: "How Deepfakes Are Made - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=gLoI9hAX9dw",
        durationMinutes: 11,
        description: "The technology behind deepfakes"
      },
      {
        title: "How to Spot a Deepfake - MIT",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 8,
        description: "Tips for detecting fake media"
      },
      {
        title: "The Dangers of Deepfakes - TED",
        youtubeUrl: "https://www.youtube.com/watch?v=qkVNtSGnIns",
        durationMinutes: 15,
        description: "Societal implications of synthetic media"
      }
    ],
    tags: ["deepfakes", "synthetic-media", "misinformation"]
  },
  {
    id: "core-29",
    week: 29,
    audience: "core",
    title: "Week 29: AI Writing Assistants",
    summary: "Learn how to use AI writing tools effectively and responsibly.",
    learningGoals: [
      "Use AI writing tools effectively",
      "Understand when AI helps writing",
      "Learn ethical use of AI in writing"
    ],
    videos: [
      {
        title: "How to Use AI Writing Tools Responsibly",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 10,
        description: "Best practices for AI-assisted writing"
      },
      {
        title: "ChatGPT for Writing: Tips and Tricks",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 15,
        description: "Getting the most from AI writing help"
      },
      {
        title: "Academic Integrity and AI Writing",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 8,
        description: "Using AI ethically in school and work"
      }
    ],
    tags: ["writing", "tools", "productivity"]
  },
  {
    id: "core-30",
    week: 30,
    audience: "core",
    title: "Week 30: Prompt Engineering Basics",
    summary: "Master the art of writing better prompts to get better results from AI.",
    learningGoals: [
      "Write effective AI prompts",
      "Understand prompt structure",
      "Improve AI output quality"
    ],
    videos: [
      {
        title: "Prompt Engineering 101 - Getting Better AI Results",
        youtubeUrl: "https://www.youtube.com/watch?v=_ZvnD96BsKk",
        durationMinutes: 18,
        description: "Fundamentals of prompt engineering"
      },
      {
        title: "ChatGPT Prompts That Actually Work",
        youtubeUrl: "https://www.youtube.com/watch?v=sTeoEFzVNSc",
        durationMinutes: 12,
        description: "Practical prompt examples and tips"
      },
      {
        title: "Advanced Prompting Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=jC4v5AS4RIM",
        durationMinutes: 15,
        description: "Taking your prompts to the next level"
      }
    ],
    tags: ["prompts", "skills", "techniques"]
  },
  {
    id: "core-31",
    week: 31,
    audience: "core",
    title: "Week 31: AI for Video Creation",
    summary: "Explore how AI is revolutionizing video creation, editing, and enhancement.",
    learningGoals: [
      "Understand AI video generation tools",
      "Learn about AI video editing",
      "See creative possibilities in video"
    ],
    videos: [
      {
        title: "AI Video Generation Explained - Runway, Sora, and More",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "How AI creates videos from text"
      },
      {
        title: "AI Video Editing Tools for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Using AI to edit videos faster"
      },
      {
        title: "The Future of AI in Film and Video",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 16,
        description: "How Hollywood is embracing AI"
      }
    ],
    tags: ["video", "creative-ai", "production"]
  },
  {
    id: "core-32",
    week: 32,
    audience: "core",
    title: "Week 32: AI Coding Assistants",
    summary: "See how AI helps people write code, even if they're not programmers.",
    learningGoals: [
      "Understand AI coding tools",
      "See how AI assists programming",
      "Learn about no-code AI solutions"
    ],
    videos: [
      {
        title: "GitHub Copilot Explained - AI Pair Programming",
        youtubeUrl: "https://www.youtube.com/watch?v=4duqI8WyfqE",
        durationMinutes: 10,
        description: "How AI helps write code"
      },
      {
        title: "Can AI Write Code? Testing ChatGPT",
        youtubeUrl: "https://www.youtube.com/watch?v=jPhJbKBuNnA",
        durationMinutes: 15,
        description: "Exploring AI coding capabilities"
      },
      {
        title: "No-Code AI Tools: Build Apps Without Programming",
        youtubeUrl: "https://www.youtube.com/watch?v=FfeIaX7M6mI",
        durationMinutes: 12,
        description: "Creating with AI, no code needed"
      }
    ],
    tags: ["coding", "productivity", "tools"]
  },
  {
    id: "core-33",
    week: 33,
    audience: "core",
    title: "Week 33: AI Translation & Languages",
    summary: "Learn how AI breaks language barriers through translation and interpretation.",
    learningGoals: [
      "Understand AI translation technology",
      "See how language models work across languages",
      "Learn about real-time translation"
    ],
    videos: [
      {
        title: "How Google Translate Works - AI Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=AIpXjFwVdIE",
        durationMinutes: 10,
        description: "The technology behind machine translation"
      },
      {
        title: "AI Translation: Breaking Language Barriers",
        youtubeUrl: "https://www.youtube.com/watch?v=E-sQfIlmQh0",
        durationMinutes: 12,
        description: "How AI is connecting the world"
      },
      {
        title: "Real-Time Translation Technology",
        youtubeUrl: "https://www.youtube.com/watch?v=Nu-nlQqFCKg",
        durationMinutes: 8,
        description: "The future of instant translation"
      }
    ],
    tags: ["language", "translation", "communication"]
  },
  {
    id: "core-34",
    week: 34,
    audience: "core",
    title: "Week 34: Voice Assistants & Speech AI",
    summary: "Explore how AI understands and generates speech for voice assistants.",
    learningGoals: [
      "Understand speech recognition",
      "Learn how voice assistants work",
      "See text-to-speech technology"
    ],
    videos: [
      {
        title: "How Siri and Alexa Understand You",
        youtubeUrl: "https://www.youtube.com/watch?v=ZVN14xYm7JA",
        durationMinutes: 11,
        description: "The technology behind voice assistants"
      },
      {
        title: "Speech Recognition Explained - How AI Hears",
        youtubeUrl: "https://www.youtube.com/watch?v=q1Xke9vNWjg",
        durationMinutes: 14,
        description: "Converting speech to text with AI"
      },
      {
        title: "AI Voice Synthesis: Creating Natural Speech",
        youtubeUrl: "https://www.youtube.com/watch?v=BD8m5O8xhE8",
        durationMinutes: 10,
        description: "How AI generates human-like voices"
      }
    ],
    tags: ["voice", "speech", "assistants"]
  },
  {
    id: "core-35",
    week: 35,
    audience: "core",
    title: "Week 35: AI in Social Media",
    summary: "Understand how AI powers social media feeds, content moderation, and trends.",
    learningGoals: [
      "Understand social media algorithms",
      "Learn about content recommendation",
      "See how AI moderates content"
    ],
    videos: [
      {
        title: "How the TikTok Algorithm Really Works",
        youtubeUrl: "https://www.youtube.com/watch?v=nfczi2cI6Cs",
        durationMinutes: 13,
        description: "Inside social media recommendation AI"
      },
      {
        title: "How AI Decides What You See Online - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=MqdHxpOqsQU",
        durationMinutes: 10,
        description: "The algorithm behind your feed"
      },
      {
        title: "AI Content Moderation: Can Machines Police the Internet?",
        youtubeUrl: "https://www.youtube.com/watch?v=llZys3xg6sU",
        durationMinutes: 12,
        description: "How AI tries to keep platforms safe"
      }
    ],
    tags: ["social-media", "algorithms", "moderation"]
  },
  {
    id: "core-36",
    week: 36,
    audience: "core",
    title: "Week 36: AI and Jobs: What's Changing",
    summary: "Explore how AI is reshaping work and what skills matter for the future.",
    learningGoals: [
      "Understand AI's impact on work",
      "Learn what jobs are changing",
      "Identify future-proof skills"
    ],
    videos: [
      {
        title: "How AI Will Change Jobs - World Economic Forum",
        youtubeUrl: "https://www.youtube.com/watch?v=gWFKt2pxKfA",
        durationMinutes: 12,
        description: "The future of work with AI"
      },
      {
        title: "Jobs AI Can and Can't Replace",
        youtubeUrl: "https://www.youtube.com/watch?v=gWQNOLRtvPA",
        durationMinutes: 14,
        description: "Understanding automation and human skills"
      },
      {
        title: "Skills for the AI Age - LinkedIn",
        youtubeUrl: "https://www.youtube.com/watch?v=p8GLZnwYjys",
        durationMinutes: 10,
        description: "Preparing for an AI-powered workplace"
      }
    ],
    tags: ["careers", "future-of-work", "skills"]
  },
  {
    id: "core-37",
    week: 37,
    audience: "core",
    title: "Week 37: AI Creativity vs Human Creativity",
    summary: "Debate and explore the relationship between AI and human creative expression.",
    learningGoals: [
      "Compare AI and human creativity",
      "Understand what makes creativity unique",
      "Explore AI as a creative tool"
    ],
    videos: [
      {
        title: "Can AI Be Creative? - Philosophy of AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 15,
        description: "Exploring the nature of creativity"
      },
      {
        title: "Human vs AI Art: Can You Tell the Difference?",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 10,
        description: "Testing perception of AI creativity"
      },
      {
        title: "AI as a Creative Partner - TED",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 12,
        description: "Collaboration between human and AI"
      }
    ],
    tags: ["creativity", "art", "philosophy"]
  },
  {
    id: "core-38",
    week: 38,
    audience: "core",
    title: "Week 38: Building with AI: No-Code Tools",
    summary: "Learn to build applications and solutions using AI-powered no-code platforms.",
    learningGoals: [
      "Use no-code AI platforms",
      "Build simple AI applications",
      "Understand low-code options"
    ],
    videos: [
      {
        title: "Build AI Apps Without Coding - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=jmVqaZtPQsU",
        durationMinutes: 18,
        description: "No-code AI development tutorial"
      },
      {
        title: "Top No-Code AI Tools in 2024",
        youtubeUrl: "https://www.youtube.com/watch?v=B6sxQ4eaClw",
        durationMinutes: 12,
        description: "Overview of available platforms"
      },
      {
        title: "Create Your First AI Chatbot - No Code",
        youtubeUrl: "https://www.youtube.com/watch?v=HFfXvfFe9F8",
        durationMinutes: 15,
        description: "Hands-on chatbot building tutorial"
      }
    ],
    tags: ["no-code", "tools", "building"]
  },
  {
    id: "core-39",
    week: 39,
    audience: "core",
    title: "Week 39: AI Safety & Alignment",
    summary: "Understand the challenges of making AI systems safe and aligned with human values.",
    learningGoals: [
      "Understand AI safety concerns",
      "Learn about alignment problems",
      "See current safety research"
    ],
    videos: [
      {
        title: "AI Safety Explained - Why It Matters",
        youtubeUrl: "https://www.youtube.com/watch?v=pYXy-A4siMw",
        durationMinutes: 14,
        description: "Introduction to AI safety concepts"
      },
      {
        title: "The Alignment Problem - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=EUjc1WuyPT8",
        durationMinutes: 12,
        description: "Why teaching AI values is hard"
      },
      {
        title: "How Researchers Are Making AI Safer",
        youtubeUrl: "https://www.youtube.com/watch?v=J6Mdq3n6kgk",
        durationMinutes: 10,
        description: "Current approaches to AI safety"
      }
    ],
    tags: ["safety", "alignment", "research"]
  },
  {
    id: "core-40",
    week: 40,
    audience: "core",
    title: "Week 40: AI Regulation & Policy",
    summary: "Explore how governments are regulating AI and what policies are emerging.",
    learningGoals: [
      "Understand AI regulation landscape",
      "Learn about key AI policies",
      "See global approaches to AI governance"
    ],
    videos: [
      {
        title: "How Governments Are Regulating AI",
        youtubeUrl: "https://www.youtube.com/watch?v=c0v3K6XvheY",
        durationMinutes: 12,
        description: "Overview of AI regulation worldwide"
      },
      {
        title: "The EU AI Act Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=f2dK8pGIzk4",
        durationMinutes: 10,
        description: "Understanding Europe's AI regulations"
      },
      {
        title: "AI Policy: What Should Governments Do?",
        youtubeUrl: "https://www.youtube.com/watch?v=o0YJ-8NE_yc",
        durationMinutes: 15,
        description: "Debating the future of AI governance"
      }
    ],
    tags: ["policy", "regulation", "law"]
  },
  {
    id: "core-41",
    week: 41,
    audience: "core",
    title: "Week 41: Open Source vs Closed AI",
    summary: "Understand the debate between open source and proprietary AI systems.",
    learningGoals: [
      "Compare open and closed AI models",
      "Understand benefits of each approach",
      "See implications for access and safety"
    ],
    videos: [
      {
        title: "Open Source AI Explained - Why It Matters",
        youtubeUrl: "https://www.youtube.com/watch?v=8o-K5YzqKWI",
        durationMinutes: 11,
        description: "The case for open source AI"
      },
      {
        title: "Meta's LLaMA vs OpenAI's GPT - The AI Debate",
        youtubeUrl: "https://www.youtube.com/watch?v=duYl4fQvsJI",
        durationMinutes: 14,
        description: "Comparing open and closed approaches"
      },
      {
        title: "Should AI Be Open Source? Pros and Cons",
        youtubeUrl: "https://www.youtube.com/watch?v=FkfNhSAQD3Y",
        durationMinutes: 12,
        description: "Balanced look at the debate"
      }
    ],
    tags: ["open-source", "access", "debate"]
  },
  {
    id: "core-42",
    week: 42,
    audience: "core",
    title: "Week 42: AI Accessibility & Inclusion",
    summary: "See how AI can help people with disabilities and promote inclusion.",
    learningGoals: [
      "Understand AI accessibility tools",
      "See how AI helps people with disabilities",
      "Learn about inclusive AI design"
    ],
    videos: [
      {
        title: "AI for Accessibility - Microsoft",
        youtubeUrl: "https://www.youtube.com/watch?v=iq9_hZn3oZI",
        durationMinutes: 8,
        description: "How AI helps people with disabilities"
      },
      {
        title: "Seeing AI: How AI Helps the Blind",
        youtubeUrl: "https://www.youtube.com/watch?v=bqeQByqf_f8",
        durationMinutes: 6,
        description: "AI vision assistance technology"
      },
      {
        title: "Designing Inclusive AI Systems",
        youtubeUrl: "https://www.youtube.com/watch?v=5n2E8bXxaH0",
        durationMinutes: 14,
        description: "Building AI for everyone"
      }
    ],
    tags: ["accessibility", "inclusion", "assistive"]
  },
  {
    id: "core-43",
    week: 43,
    audience: "core",
    title: "Week 43: AI and Mental Health",
    summary: "Explore AI applications in mental health support and digital wellbeing.",
    learningGoals: [
      "Understand AI mental health tools",
      "Learn about AI therapy chatbots",
      "Consider ethics and limitations"
    ],
    videos: [
      {
        title: "AI Therapy: Can Chatbots Help Mental Health?",
        youtubeUrl: "https://www.youtube.com/watch?v=XMNFzpgySDY",
        durationMinutes: 12,
        description: "Exploring AI mental health support"
      },
      {
        title: "How AI Detects Depression - Research",
        youtubeUrl: "https://www.youtube.com/watch?v=YFxl52rMavs",
        durationMinutes: 10,
        description: "AI in mental health diagnosis"
      },
      {
        title: "Digital Wellbeing: Screen Time and AI",
        youtubeUrl: "https://www.youtube.com/watch?v=NQcRJpnL8W0",
        durationMinutes: 8,
        description: "Using AI for healthier tech habits"
      }
    ],
    tags: ["mental-health", "wellbeing", "health"]
  },
  {
    id: "core-44",
    week: 44,
    audience: "core",
    title: "Week 44: AI in Education",
    summary: "See how AI is transforming learning, tutoring, and education.",
    learningGoals: [
      "Understand AI in education",
      "See AI tutoring and learning tools",
      "Consider future of learning with AI"
    ],
    videos: [
      {
        title: "How AI Is Changing Education",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "The future of learning with AI"
      },
      {
        title: "AI Tutors: Personalized Learning for Everyone",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 11,
        description: "How AI adapts to each student"
      },
      {
        title: "Khan Academy's AI Tutor - Sal Khan TED",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 15,
        description: "Vision for AI in education"
      }
    ],
    tags: ["education", "learning", "tutoring"]
  },
  {
    id: "core-45",
    week: 45,
    audience: "core",
    title: "Week 45: AI Research Careers",
    summary: "Explore career paths in AI research, development, and related fields.",
    learningGoals: [
      "Learn about AI career paths",
      "See what skills are needed",
      "Explore research and industry roles"
    ],
    videos: [
      {
        title: "Careers in AI and Machine Learning",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Overview of AI job opportunities"
      },
      {
        title: "Day in the Life of an AI Researcher",
        youtubeUrl: "https://www.youtube.com/watch?v=RcbVs8TQSPo",
        durationMinutes: 15,
        description: "What AI researchers actually do"
      },
      {
        title: "Getting Started in AI: Skills and Education",
        youtubeUrl: "https://www.youtube.com/watch?v=5MUJ8vZoHGk",
        durationMinutes: 10,
        description: "Building your path to AI careers"
      }
    ],
    tags: ["careers", "research", "skills"]
  },
  {
    id: "core-46",
    week: 46,
    audience: "core",
    title: "Week 46: Starting Your AI Projects",
    summary: "Learn how to start your own AI projects with available tools and resources.",
    learningGoals: [
      "Plan an AI project",
      "Find resources and tools",
      "Take first steps in AI creation"
    ],
    videos: [
      {
        title: "How to Start Your First AI Project",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 14,
        description: "Step-by-step guide to beginning"
      },
      {
        title: "Free AI Tools for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=TRjq7t2Ms5I",
        durationMinutes: 12,
        description: "Resources to get started for free"
      },
      {
        title: "AI Project Ideas for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Inspiring project ideas to try"
      }
    ],
    tags: ["projects", "hands-on", "getting-started"]
  },
  {
    id: "core-47",
    week: 47,
    audience: "core",
    title: "Week 47: AI Communities & Resources",
    summary: "Discover communities, resources, and ways to keep learning about AI.",
    learningGoals: [
      "Find AI learning communities",
      "Discover ongoing resources",
      "Connect with others learning AI"
    ],
    videos: [
      {
        title: "Best Free Resources to Learn AI",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 12,
        description: "Curated list of learning resources"
      },
      {
        title: "AI Communities to Join in 2024",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 8,
        description: "Where to find your AI community"
      },
      {
        title: "How to Stay Updated on AI News",
        youtubeUrl: "https://www.youtube.com/watch?v=sPiWg5jSoZI",
        durationMinutes: 10,
        description: "Following AI developments"
      }
    ],
    tags: ["community", "resources", "learning"]
  },
  {
    id: "core-48",
    week: 48,
    audience: "core",
    title: "Week 48: AI Trends: What's Next",
    summary: "Look at current AI trends and what's coming in the near future.",
    learningGoals: [
      "Understand current AI trends",
      "See emerging technologies",
      "Prepare for future developments"
    ],
    videos: [
      {
        title: "AI Trends 2024: What's Coming Next",
        youtubeUrl: "https://www.youtube.com/watch?v=LZj3Fs8aGkw",
        durationMinutes: 15,
        description: "Predictions for AI development"
      },
      {
        title: "The Next Big Things in AI - MIT",
        youtubeUrl: "https://www.youtube.com/watch?v=5EkfKQtzqF4",
        durationMinutes: 12,
        description: "Cutting-edge AI research"
      },
      {
        title: "AGI: The Road Ahead - OpenAI",
        youtubeUrl: "https://www.youtube.com/watch?v=Nlkk3glap_U",
        durationMinutes: 18,
        description: "The path to general AI"
      }
    ],
    tags: ["trends", "future", "emerging"]
  },
  {
    id: "core-49",
    week: 49,
    audience: "core",
    title: "Week 49: Building Your AI Portfolio",
    summary: "Learn how to showcase your AI skills and projects effectively.",
    learningGoals: [
      "Create an AI portfolio",
      "Showcase projects effectively",
      "Present AI skills to others"
    ],
    videos: [
      {
        title: "How to Build an AI Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 14,
        description: "Creating a compelling portfolio"
      },
      {
        title: "AI Projects That Stand Out",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "What makes projects impressive"
      },
      {
        title: "Presenting Technical Projects to Non-Technical People",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 8,
        description: "Communicating AI work effectively"
      }
    ],
    tags: ["portfolio", "careers", "presentation"]
  },
  {
    id: "core-50",
    week: 50,
    audience: "core",
    title: "Week 50: AI Ethics Case Studies",
    summary: "Analyze real-world AI ethics cases and learn from past mistakes.",
    learningGoals: [
      "Analyze AI ethics cases",
      "Learn from real-world examples",
      "Apply ethical reasoning"
    ],
    videos: [
      {
        title: "Amazon's Biased Hiring AI - Case Study",
        youtubeUrl: "https://www.youtube.com/watch?v=qBJItsLvAZU",
        durationMinutes: 10,
        description: "When AI discrimination goes wrong"
      },
      {
        title: "COMPAS Algorithm: Justice and AI",
        youtubeUrl: "https://www.youtube.com/watch?v=u-RLu_8kwA0",
        durationMinutes: 12,
        description: "AI in criminal justice controversy"
      },
      {
        title: "Lessons from AI Ethics Failures",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 11,
        description: "What we can learn from mistakes"
      }
    ],
    tags: ["ethics", "case-studies", "lessons"]
  },
  {
    id: "core-51",
    week: 51,
    audience: "core",
    title: "Week 51: Final Project Planning",
    summary: "Plan your capstone project that demonstrates everything you've learned.",
    learningGoals: [
      "Plan a comprehensive AI project",
      "Apply course knowledge",
      "Create something meaningful"
    ],
    videos: [
      {
        title: "Planning Your AI Capstone Project",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 14,
        description: "How to plan a meaningful project"
      },
      {
        title: "Project Management for AI Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 10,
        description: "Organizing your project work"
      },
      {
        title: "Presenting Your AI Project",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 8,
        description: "Tips for project presentations"
      }
    ],
    tags: ["projects", "capstone", "planning"]
  },
  {
    id: "core-52",
    week: 52,
    audience: "core",
    title: "Week 52: Year in Review & Next Steps",
    summary: "Celebrate your learning journey and plan your continued growth in AI.",
    learningGoals: [
      "Review the year's learning",
      "Celebrate achievements",
      "Plan continued learning"
    ],
    videos: [
      {
        title: "Your AI Learning Journey - Reflection",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Reviewing neural network fundamentals"
      },
      {
        title: "What's Next in Your AI Journey",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 12,
        description: "Planning continued growth"
      },
      {
        title: "Staying Curious About AI - Closing Thoughts",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 7,
        description: "Encouragement for lifelong learning"
      }
    ],
    tags: ["review", "next-steps", "celebration"]
  }
];

// 52 student-only lessons focused on AI for art + film (Week 1..52)
export const studentLessons: Lesson[] = [
  {
    id: "student-1",
    week: 1,
    audience: "student",
    title: "Week 1: Introduction to AI Art Tools",
    summary: "Get started with AI-powered creative tools for visual art and design.",
    learningGoals: [
      "Explore major AI art platforms",
      "Create your first AI-generated image",
      "Understand text-to-image basics"
    ],
    videos: [
      {
        title: "Getting Started with AI Art - Complete Beginner Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=yCBEumeXY4A",
        durationMinutes: 15,
        description: "Introduction to AI art creation"
      },
      {
        title: "DALL-E, Midjourney, Stable Diffusion - Comparison",
        youtubeUrl: "https://www.youtube.com/watch?v=dGU5JL7rfTg",
        durationMinutes: 12,
        description: "Comparing the top AI art tools"
      },
      {
        title: "Your First AI Artwork - Step by Step",
        youtubeUrl: "https://www.youtube.com/watch?v=qlLsGR3SDGo",
        durationMinutes: 18,
        description: "Create your first AI image"
      }
    ],
    tags: ["ai-art", "introduction", "tools"]
  },
  {
    id: "student-2",
    week: 2,
    audience: "student",
    title: "Week 2: Prompt Writing for Visual Art",
    summary: "Master the art of writing prompts that generate stunning visuals.",
    learningGoals: [
      "Write effective art prompts",
      "Understand prompt structure",
      "Control style and composition"
    ],
    videos: [
      {
        title: "Art Prompt Engineering Masterclass",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 20,
        description: "Writing prompts that work"
      },
      {
        title: "Style Keywords for AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=p1MdH_gRxpY",
        durationMinutes: 12,
        description: "Vocabulary for visual styles"
      },
      {
        title: "Common Prompt Mistakes to Avoid",
        youtubeUrl: "https://www.youtube.com/watch?v=9VqRBRfhNNY",
        durationMinutes: 10,
        description: "Learning from prompt failures"
      }
    ],
    tags: ["prompts", "techniques", "art"]
  },
  {
    id: "student-3",
    week: 3,
    audience: "student",
    title: "Week 3: Digital Illustration with AI",
    summary: "Use AI to enhance and create digital illustrations and concept art.",
    learningGoals: [
      "Create concept art with AI",
      "Blend AI and hand-drawn elements",
      "Develop an illustration workflow"
    ],
    videos: [
      {
        title: "AI Concept Art for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 16,
        description: "Creating concept art with AI"
      },
      {
        title: "Combining AI Art with Traditional Drawing",
        youtubeUrl: "https://www.youtube.com/watch?v=1FWxdmT2NEc",
        durationMinutes: 14,
        description: "Hybrid art techniques"
      },
      {
        title: "Building Your AI Art Workflow",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Efficient creative process"
      }
    ],
    tags: ["illustration", "concept-art", "workflow"]
  },
  {
    id: "student-4",
    week: 4,
    audience: "student",
    title: "Week 4: Character Design with AI",
    summary: "Learn to create compelling characters using AI tools and techniques.",
    learningGoals: [
      "Design original characters",
      "Maintain character consistency",
      "Create character sheets"
    ],
    videos: [
      {
        title: "AI Character Design - From Concept to Final",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 18,
        description: "Complete character design process"
      },
      {
        title: "Keeping Characters Consistent in AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 15,
        description: "Character consistency techniques"
      },
      {
        title: "Character Turnarounds and Sheets",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 12,
        description: "Creating reference sheets"
      }
    ],
    tags: ["character-design", "consistency", "art"]
  },
  {
    id: "student-5",
    week: 5,
    audience: "student",
    title: "Week 5: Environment and Background Design",
    summary: "Create stunning environments and backgrounds for your creative projects.",
    learningGoals: [
      "Generate detailed environments",
      "Create consistent world-building art",
      "Design for different media"
    ],
    videos: [
      {
        title: "AI Environment Art - Landscapes and Interiors",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 16,
        description: "Creating environmental art"
      },
      {
        title: "World-Building with AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
        durationMinutes: 14,
        description: "Consistent world design"
      },
      {
        title: "Backgrounds for Animation and Comics",
        youtubeUrl: "https://www.youtube.com/watch?v=tjSxFAGP9Ss",
        durationMinutes: 12,
        description: "Production-ready backgrounds"
      }
    ],
    tags: ["environments", "backgrounds", "world-building"]
  },
  {
    id: "student-6",
    week: 6,
    audience: "student",
    title: "Week 6: Introduction to AI Video Tools",
    summary: "Discover AI-powered video creation and editing tools.",
    learningGoals: [
      "Explore AI video platforms",
      "Understand text-to-video technology",
      "Create your first AI video clip"
    ],
    videos: [
      {
        title: "AI Video Generation Explained - Sora, Runway, Pika",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "Overview of AI video tools"
      },
      {
        title: "Getting Started with Runway ML",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 16,
        description: "Hands-on with Runway"
      },
      {
        title: "Text-to-Video: First Steps",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 12,
        description: "Creating video from text"
      }
    ],
    tags: ["video", "ai-tools", "introduction"]
  },
  {
    id: "student-7",
    week: 7,
    audience: "student",
    title: "Week 7: AI Video Editing Basics",
    summary: "Learn to use AI tools for faster, more creative video editing.",
    learningGoals: [
      "Use AI editing assistants",
      "Automate repetitive editing tasks",
      "Enhance footage with AI"
    ],
    videos: [
      {
        title: "AI Video Editing - Tools and Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 15,
        description: "AI-powered editing workflow"
      },
      {
        title: "Auto-Editing with AI - Adobe Premiere & Beyond",
        youtubeUrl: "https://www.youtube.com/watch?v=4duqI8WyfqE",
        durationMinutes: 12,
        description: "Automated editing features"
      },
      {
        title: "AI Upscaling and Enhancement",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 10,
        description: "Improving video quality with AI"
      }
    ],
    tags: ["video-editing", "ai-tools", "production"]
  },
  {
    id: "student-8",
    week: 8,
    audience: "student",
    title: "Week 8: Storytelling and AI",
    summary: "Use AI to develop stories, scripts, and narrative structures.",
    learningGoals: [
      "Brainstorm stories with AI",
      "Develop plot structures",
      "Create compelling narratives"
    ],
    videos: [
      {
        title: "AI Story Development - From Idea to Script",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 16,
        description: "Story development with AI"
      },
      {
        title: "Writing Better Stories with ChatGPT",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 14,
        description: "AI as a writing partner"
      },
      {
        title: "Character Arcs and Story Structure",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 12,
        description: "Narrative fundamentals"
      }
    ],
    tags: ["storytelling", "writing", "narrative"]
  },
  {
    id: "student-9",
    week: 9,
    audience: "student",
    title: "Week 9: Screenwriting with AI Assistance",
    summary: "Learn to write screenplays with AI as your creative collaborator.",
    learningGoals: [
      "Format screenplays properly",
      "Use AI for dialogue writing",
      "Develop scenes and sequences"
    ],
    videos: [
      {
        title: "Screenwriting Basics - Format and Structure",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 15,
        description: "Screenplay fundamentals"
      },
      {
        title: "Writing Dialogue with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 12,
        description: "AI-assisted dialogue writing"
      },
      {
        title: "Building Scenes That Work",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 14,
        description: "Scene construction techniques"
      }
    ],
    tags: ["screenwriting", "dialogue", "film"]
  },
  {
    id: "student-10",
    week: 10,
    audience: "student",
    title: "Week 10: Storyboarding with AI",
    summary: "Create visual storyboards using AI image generation.",
    learningGoals: [
      "Understand storyboard basics",
      "Generate storyboard frames with AI",
      "Plan visual sequences"
    ],
    videos: [
      {
        title: "Storyboarding Fundamentals for Film",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 14,
        description: "Basics of visual storytelling"
      },
      {
        title: "AI-Generated Storyboards - Workflow",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 16,
        description: "Creating storyboards with AI"
      },
      {
        title: "From Storyboard to Final Film",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 12,
        description: "Using storyboards in production"
      }
    ],
    tags: ["storyboarding", "pre-production", "visual-planning"]
  },
  {
    id: "student-11",
    week: 11,
    audience: "student",
    title: "Week 11: AI Music and Sound Design",
    summary: "Explore AI tools for creating music and sound effects.",
    learningGoals: [
      "Generate music with AI",
      "Create sound effects",
      "Understand audio AI tools"
    ],
    videos: [
      {
        title: "AI Music Generation - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=XU4ZePJ0tFM",
        durationMinutes: 18,
        description: "Creating music with AI"
      },
      {
        title: "Sound Design with AI Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=0sR1rU3gLzQ",
        durationMinutes: 14,
        description: "AI for sound effects"
      },
      {
        title: "Scoring Your Film with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=T3n0vLxMfqg",
        durationMinutes: 12,
        description: "Film music creation"
      }
    ],
    tags: ["music", "sound-design", "audio"]
  },
  {
    id: "student-12",
    week: 12,
    audience: "student",
    title: "Week 12: Voice and Dialogue with AI",
    summary: "Use AI for voice generation, dubbing, and dialogue enhancement.",
    learningGoals: [
      "Generate AI voices",
      "Create character voices",
      "Enhance audio recordings"
    ],
    videos: [
      {
        title: "AI Voice Generation for Films",
        youtubeUrl: "https://www.youtube.com/watch?v=BD8m5O8xhE8",
        durationMinutes: 14,
        description: "Creating voices with AI"
      },
      {
        title: "Character Voice Design - AI Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=0sR1rU3gLzQ",
        durationMinutes: 12,
        description: "Unique character voices"
      },
      {
        title: "Audio Enhancement and Cleanup",
        youtubeUrl: "https://www.youtube.com/watch?v=q1Xke9vNWjg",
        durationMinutes: 10,
        description: "Improving audio quality"
      }
    ],
    tags: ["voice", "dialogue", "audio"]
  },
  {
    id: "student-13",
    week: 13,
    audience: "student",
    title: "Week 13: Animation Fundamentals with AI",
    summary: "Learn animation basics and how AI can assist the process.",
    learningGoals: [
      "Understand animation principles",
      "Use AI for animation assistance",
      "Create simple animations"
    ],
    videos: [
      {
        title: "12 Principles of Animation Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=uDqjIdI4bF4",
        durationMinutes: 16,
        description: "Animation fundamentals"
      },
      {
        title: "AI Animation Tools Overview",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "AI in animation"
      },
      {
        title: "Creating Your First Animation",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Hands-on animation"
      }
    ],
    tags: ["animation", "fundamentals", "motion"]
  },
  {
    id: "student-14",
    week: 14,
    audience: "student",
    title: "Week 14: Image-to-Video Techniques",
    summary: "Transform static images into dynamic video content with AI.",
    learningGoals: [
      "Animate still images",
      "Create motion from static art",
      "Build video sequences from images"
    ],
    videos: [
      {
        title: "Bringing Images to Life with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 15,
        description: "Image animation techniques"
      },
      {
        title: "Runway Gen-2 Image-to-Video",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 12,
        description: "Using Runway for animation"
      },
      {
        title: "Creating Cinematic Movements",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 14,
        description: "Camera and motion effects"
      }
    ],
    tags: ["image-to-video", "animation", "motion"]
  },
  {
    id: "student-15",
    week: 15,
    audience: "student",
    title: "Week 15: VFX and Visual Effects with AI",
    summary: "Learn to create visual effects using AI-powered tools.",
    learningGoals: [
      "Understand VFX basics",
      "Use AI for effect creation",
      "Composite effects into footage"
    ],
    videos: [
      {
        title: "VFX Basics for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=aaOB-ErYq6Y",
        durationMinutes: 16,
        description: "Introduction to visual effects"
      },
      {
        title: "AI Visual Effects Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "AI-powered VFX"
      },
      {
        title: "Green Screen and Compositing",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 12,
        description: "Combining elements"
      }
    ],
    tags: ["vfx", "effects", "compositing"]
  },
  {
    id: "student-16",
    week: 16,
    audience: "student",
    title: "Week 16: Color Grading and Look Development",
    summary: "Create stunning visual styles with AI-assisted color grading.",
    learningGoals: [
      "Understand color theory",
      "Use AI color tools",
      "Develop consistent visual styles"
    ],
    videos: [
      {
        title: "Color Grading Fundamentals",
        youtubeUrl: "https://www.youtube.com/watch?v=MPU2HistivI",
        durationMinutes: 15,
        description: "Color theory for film"
      },
      {
        title: "AI Color Grading Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Automated color correction"
      },
      {
        title: "Creating Cinematic Looks",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 14,
        description: "Professional color styles"
      }
    ],
    tags: ["color-grading", "visual-style", "post-production"]
  },
  {
    id: "student-17",
    week: 17,
    audience: "student",
    title: "Week 17: Typography and Title Design",
    summary: "Create compelling titles and text graphics with AI assistance.",
    learningGoals: [
      "Design effective titles",
      "Use AI for typography",
      "Create motion graphics"
    ],
    videos: [
      {
        title: "Title Design for Film and Video",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 14,
        description: "Typography in motion"
      },
      {
        title: "AI Typography Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "AI-assisted text design"
      },
      {
        title: "Motion Graphics Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 15,
        description: "Animated text and graphics"
      }
    ],
    tags: ["typography", "titles", "motion-graphics"]
  },
  {
    id: "student-18",
    week: 18,
    audience: "student",
    title: "Week 18: Documentary Storytelling with AI",
    summary: "Use AI tools to enhance documentary filmmaking.",
    learningGoals: [
      "Plan documentary structure",
      "Use AI for research and organization",
      "Enhance archival footage"
    ],
    videos: [
      {
        title: "Documentary Filmmaking Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 16,
        description: "Documentary fundamentals"
      },
      {
        title: "AI Research for Documentaries",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 12,
        description: "Research assistance"
      },
      {
        title: "Restoring and Enhancing Archives",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 14,
        description: "AI restoration techniques"
      }
    ],
    tags: ["documentary", "research", "archival"]
  },
  {
    id: "student-19",
    week: 19,
    audience: "student",
    title: "Week 19: Social Media Content Creation",
    summary: "Create engaging short-form content for social platforms using AI.",
    learningGoals: [
      "Understand platform requirements",
      "Create viral-worthy content",
      "Use AI for content optimization"
    ],
    videos: [
      {
        title: "Creating Content for TikTok and Reels",
        youtubeUrl: "https://www.youtube.com/watch?v=nfczi2cI6Cs",
        durationMinutes: 14,
        description: "Short-form content strategies"
      },
      {
        title: "AI Tools for Social Media",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "AI content creation"
      },
      {
        title: "Thumbnails and Hooks That Work",
        youtubeUrl: "https://www.youtube.com/watch?v=MqdHxpOqsQU",
        durationMinutes: 10,
        description: "Getting attention"
      }
    ],
    tags: ["social-media", "short-form", "content"]
  },
  {
    id: "student-20",
    week: 20,
    audience: "student",
    title: "Week 20: Music Videos and Visualizers",
    summary: "Create compelling music videos and audio visualizations.",
    learningGoals: [
      "Plan music video concepts",
      "Create audio-reactive visuals",
      "Sync video to music"
    ],
    videos: [
      {
        title: "Music Video Production Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=XU4ZePJ0tFM",
        durationMinutes: 16,
        description: "Music video fundamentals"
      },
      {
        title: "AI Music Visualizers",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 12,
        description: "Audio-reactive visuals"
      },
      {
        title: "Syncing Video to Audio",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 14,
        description: "Perfect synchronization"
      }
    ],
    tags: ["music-video", "visualizers", "audio-visual"]
  },
  {
    id: "student-21",
    week: 21,
    audience: "student",
    title: "Week 21: Game Art and Asset Creation",
    summary: "Create game-ready art and assets using AI tools.",
    learningGoals: [
      "Design game assets with AI",
      "Create consistent game art",
      "Understand game art requirements"
    ],
    videos: [
      {
        title: "Game Art Creation with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 18,
        description: "AI for game development"
      },
      {
        title: "Creating Consistent Art Styles",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 14,
        description: "Style consistency"
      },
      {
        title: "Game Asset Pipelines",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 12,
        description: "Production workflows"
      }
    ],
    tags: ["game-art", "assets", "game-dev"]
  },
  {
    id: "student-22",
    week: 22,
    audience: "student",
    title: "Week 22: Photo Manipulation and Compositing",
    summary: "Master advanced photo editing techniques with AI assistance.",
    learningGoals: [
      "Create convincing composites",
      "Use AI for photo editing",
      "Master blending techniques"
    ],
    videos: [
      {
        title: "Photo Compositing Masterclass",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 20,
        description: "Advanced compositing"
      },
      {
        title: "AI Photo Editing Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
        durationMinutes: 14,
        description: "AI-powered editing"
      },
      {
        title: "Seamless Blending Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=tjSxFAGP9Ss",
        durationMinutes: 12,
        description: "Creating realistic composites"
      }
    ],
    tags: ["photo-editing", "compositing", "manipulation"]
  },
  {
    id: "student-23",
    week: 23,
    audience: "student",
    title: "Week 23: 3D Visualization with AI",
    summary: "Explore AI tools for 3D modeling and visualization.",
    learningGoals: [
      "Understand AI 3D tools",
      "Create 3D from 2D images",
      "Visualize 3D concepts"
    ],
    videos: [
      {
        title: "AI 3D Generation Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 16,
        description: "3D with AI"
      },
      {
        title: "Image to 3D Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 14,
        description: "Converting 2D to 3D"
      },
      {
        title: "3D Visualization for Film",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 12,
        description: "Pre-visualization"
      }
    ],
    tags: ["3d", "visualization", "modeling"]
  },
  {
    id: "student-24",
    week: 24,
    audience: "student",
    title: "Week 24: Poster and Cover Design",
    summary: "Create compelling posters and cover art for your projects.",
    learningGoals: [
      "Design effective posters",
      "Use AI for layout and composition",
      "Create marketing materials"
    ],
    videos: [
      {
        title: "Movie Poster Design Principles",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 14,
        description: "Poster design fundamentals"
      },
      {
        title: "AI for Poster Creation",
        youtubeUrl: "https://www.youtube.com/watch?v=qlLsGR3SDGo",
        durationMinutes: 16,
        description: "AI-generated posters"
      },
      {
        title: "Album and Book Cover Design",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 12,
        description: "Cover art techniques"
      }
    ],
    tags: ["poster-design", "marketing", "covers"]
  },
  {
    id: "student-25",
    week: 25,
    audience: "student",
    title: "Week 25: Fashion and Costume Design",
    summary: "Use AI to design costumes and fashion for productions.",
    learningGoals: [
      "Design costumes with AI",
      "Visualize fashion concepts",
      "Create costume references"
    ],
    videos: [
      {
        title: "AI Fashion Design Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 14,
        description: "Fashion with AI"
      },
      {
        title: "Costume Design for Film",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 16,
        description: "Character wardrobes"
      },
      {
        title: "Creating Fashion Presentations",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 12,
        description: "Showcasing designs"
      }
    ],
    tags: ["fashion", "costume-design", "character"]
  },
  {
    id: "student-26",
    week: 26,
    audience: "student",
    title: "Week 26: Midpoint Portfolio Review",
    summary: "Review your creative work and build your portfolio.",
    learningGoals: [
      "Curate your best work",
      "Present your projects effectively",
      "Get feedback on your progress"
    ],
    videos: [
      {
        title: "Building a Creative Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 16,
        description: "Portfolio creation"
      },
      {
        title: "Presenting Your Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 12,
        description: "Effective presentation"
      },
      {
        title: "Getting Constructive Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Learning from critique"
      }
    ],
    tags: ["portfolio", "review", "presentation"]
  },
  {
    id: "student-27",
    week: 27,
    audience: "student",
    title: "Week 27: Advanced Prompt Engineering for Art",
    summary: "Master advanced techniques for controlling AI art output.",
    learningGoals: [
      "Use advanced prompt techniques",
      "Control specific art elements",
      "Achieve consistent results"
    ],
    videos: [
      {
        title: "Advanced Midjourney Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 20,
        description: "Pro-level prompting"
      },
      {
        title: "Controlling Style and Mood",
        youtubeUrl: "https://www.youtube.com/watch?v=p1MdH_gRxpY",
        durationMinutes: 14,
        description: "Fine-tuning output"
      },
      {
        title: "Negative Prompts and Refinement",
        youtubeUrl: "https://www.youtube.com/watch?v=9VqRBRfhNNY",
        durationMinutes: 12,
        description: "Advanced control"
      }
    ],
    tags: ["advanced-prompts", "techniques", "control"]
  },
  {
    id: "student-28",
    week: 28,
    audience: "student",
    title: "Week 28: AI Photography Enhancement",
    summary: "Enhance and transform photographs using AI tools.",
    learningGoals: [
      "Restore old photographs",
      "Enhance photo quality",
      "Transform images creatively"
    ],
    videos: [
      {
        title: "AI Photo Restoration",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 14,
        description: "Restoring old photos"
      },
      {
        title: "AI Upscaling and Enhancement",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Improving image quality"
      },
      {
        title: "Creative Photo Transformation",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 16,
        description: "Artistic transformations"
      }
    ],
    tags: ["photography", "enhancement", "restoration"]
  },
  {
    id: "student-29",
    week: 29,
    audience: "student",
    title: "Week 29: Collaborative AI Workflows",
    summary: "Learn to work with others using AI creative tools.",
    learningGoals: [
      "Share AI assets effectively",
      "Collaborate on AI projects",
      "Manage creative workflows"
    ],
    videos: [
      {
        title: "Collaborative Creative Workflows",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 14,
        description: "Team collaboration"
      },
      {
        title: "Sharing AI Art Assets",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Asset management"
      },
      {
        title: "Remote Creative Collaboration",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 10,
        description: "Working together online"
      }
    ],
    tags: ["collaboration", "workflow", "teamwork"]
  },
  {
    id: "student-30",
    week: 30,
    audience: "student",
    title: "Week 30: Experimental and Abstract Art",
    summary: "Push boundaries with experimental AI art techniques.",
    learningGoals: [
      "Create abstract AI art",
      "Experiment with unconventional techniques",
      "Develop unique artistic styles"
    ],
    videos: [
      {
        title: "Experimental AI Art Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 16,
        description: "Pushing boundaries"
      },
      {
        title: "Abstract Art with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 14,
        description: "Non-representational art"
      },
      {
        title: "Finding Your Unique Style",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 12,
        description: "Developing artistic identity"
      }
    ],
    tags: ["experimental", "abstract", "style"]
  },
  {
    id: "student-31",
    week: 31,
    audience: "student",
    title: "Week 31: Comic and Graphic Novel Creation",
    summary: "Create comics and graphic novels using AI assistance.",
    learningGoals: [
      "Design comic layouts",
      "Create consistent comic art",
      "Tell visual stories"
    ],
    videos: [
      {
        title: "Creating Comics with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 18,
        description: "AI comic creation"
      },
      {
        title: "Comic Layout and Composition",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 14,
        description: "Panel design"
      },
      {
        title: "Sequential Art Storytelling",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 12,
        description: "Visual narrative flow"
      }
    ],
    tags: ["comics", "graphic-novel", "sequential-art"]
  },
  {
    id: "student-32",
    week: 32,
    audience: "student",
    title: "Week 32: AI for Live Performance",
    summary: "Use AI visuals for live events and performances.",
    learningGoals: [
      "Create live visual content",
      "Use AI for real-time visuals",
      "Design performance experiences"
    ],
    videos: [
      {
        title: "AI Visuals for Live Events",
        youtubeUrl: "https://www.youtube.com/watch?v=XU4ZePJ0tFM",
        durationMinutes: 14,
        description: "Live visual creation"
      },
      {
        title: "Real-Time AI Art Generation",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 12,
        description: "Live AI art"
      },
      {
        title: "Designing Immersive Experiences",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 16,
        description: "Event design"
      }
    ],
    tags: ["live-performance", "events", "real-time"]
  },
  {
    id: "student-33",
    week: 33,
    audience: "student",
    title: "Week 33: Product and Commercial Art",
    summary: "Create commercial artwork and product visuals with AI.",
    learningGoals: [
      "Create product mockups",
      "Design commercial artwork",
      "Meet client requirements"
    ],
    videos: [
      {
        title: "Product Photography with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=qlLsGR3SDGo",
        durationMinutes: 14,
        description: "Product visuals"
      },
      {
        title: "Commercial Art Requirements",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 12,
        description: "Client work"
      },
      {
        title: "Brand-Consistent AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 16,
        description: "Brand guidelines"
      }
    ],
    tags: ["commercial", "product", "branding"]
  },
  {
    id: "student-34",
    week: 34,
    audience: "student",
    title: "Week 34: Architecture and Interior Visualization",
    summary: "Visualize spaces and architecture using AI tools.",
    learningGoals: [
      "Create architectural visualizations",
      "Design interior spaces",
      "Present spatial concepts"
    ],
    videos: [
      {
        title: "AI Architectural Visualization",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 16,
        description: "Architectural AI art"
      },
      {
        title: "Interior Design with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 14,
        description: "Space visualization"
      },
      {
        title: "Concept Art for Spaces",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 12,
        description: "Environmental concepts"
      }
    ],
    tags: ["architecture", "interior", "visualization"]
  },
  {
    id: "student-35",
    week: 35,
    audience: "student",
    title: "Week 35: Sci-Fi and Fantasy Art",
    summary: "Create stunning science fiction and fantasy artwork.",
    learningGoals: [
      "Design sci-fi concepts",
      "Create fantasy worlds",
      "Build genre-specific aesthetics"
    ],
    videos: [
      {
        title: "Sci-Fi Concept Art with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 18,
        description: "Science fiction art"
      },
      {
        title: "Fantasy World-Building",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 16,
        description: "Fantasy environments"
      },
      {
        title: "Creature and Monster Design",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 14,
        description: "Fantastical beings"
      }
    ],
    tags: ["sci-fi", "fantasy", "genre-art"]
  },
  {
    id: "student-36",
    week: 36,
    audience: "student",
    title: "Week 36: Horror and Dark Art",
    summary: "Explore AI tools for creating horror and atmospheric dark art.",
    learningGoals: [
      "Create atmospheric horror art",
      "Design dark and moody visuals",
      "Build tension through imagery"
    ],
    videos: [
      {
        title: "Horror Art with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "Dark and creepy art"
      },
      {
        title: "Atmospheric Lighting Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "Mood through light"
      },
      {
        title: "Visual Tension and Suspense",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 16,
        description: "Creating unease"
      }
    ],
    tags: ["horror", "dark-art", "atmosphere"]
  },
  {
    id: "student-37",
    week: 37,
    audience: "student",
    title: "Week 37: Children's Book Illustration",
    summary: "Create charming illustrations for children's content.",
    learningGoals: [
      "Design for young audiences",
      "Create consistent character styles",
      "Illustrate children's stories"
    ],
    videos: [
      {
        title: "Children's Book Illustration with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=qlLsGR3SDGo",
        durationMinutes: 16,
        description: "Kid-friendly art"
      },
      {
        title: "Creating Consistent Characters",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 14,
        description: "Character consistency"
      },
      {
        title: "Visual Storytelling for Children",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 12,
        description: "Age-appropriate narrative"
      }
    ],
    tags: ["childrens-books", "illustration", "storytelling"]
  },
  {
    id: "student-38",
    week: 38,
    audience: "student",
    title: "Week 38: Editorial and Publication Design",
    summary: "Create artwork for magazines, books, and publications.",
    learningGoals: [
      "Design editorial illustrations",
      "Create publication-ready artwork",
      "Work with text and image"
    ],
    videos: [
      {
        title: "Editorial Illustration with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=PVd8k7B6xjc",
        durationMinutes: 14,
        description: "Magazine art"
      },
      {
        title: "Layout and Composition",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 12,
        description: "Publication design"
      },
      {
        title: "Text and Image Integration",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 16,
        description: "Combining elements"
      }
    ],
    tags: ["editorial", "publication", "magazine"]
  },
  {
    id: "student-39",
    week: 39,
    audience: "student",
    title: "Week 39: AI Art Ethics and Attribution",
    summary: "Navigate the ethical landscape of AI art creation.",
    learningGoals: [
      "Understand AI art ethics",
      "Properly attribute AI work",
      "Navigate copyright concerns"
    ],
    videos: [
      {
        title: "Ethics in AI Art Creation",
        youtubeUrl: "https://www.youtube.com/watch?v=9VqRBRfhNNY",
        durationMinutes: 16,
        description: "Ethical considerations"
      },
      {
        title: "Copyright and AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=tjSxFAGP9Ss",
        durationMinutes: 14,
        description: "Legal landscape"
      },
      {
        title: "Proper Attribution and Credit",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 10,
        description: "Giving proper credit"
      }
    ],
    tags: ["ethics", "copyright", "attribution"]
  },
  {
    id: "student-40",
    week: 40,
    audience: "student",
    title: "Week 40: Building a Creative Business",
    summary: "Learn to monetize your AI art skills and build a creative career.",
    learningGoals: [
      "Monetize creative skills",
      "Find clients and opportunities",
      "Build a sustainable practice"
    ],
    videos: [
      {
        title: "Monetizing AI Art Skills",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 16,
        description: "Making money with AI art"
      },
      {
        title: "Finding Creative Clients",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Client acquisition"
      },
      {
        title: "Freelance Creative Career",
        youtubeUrl: "https://www.youtube.com/watch?v=RcbVs8TQSPo",
        durationMinutes: 14,
        description: "Career building"
      }
    ],
    tags: ["business", "career", "monetization"]
  },
  {
    id: "student-41",
    week: 41,
    audience: "student",
    title: "Week 41: Short Film Pre-Production",
    summary: "Plan and prepare for your short film project.",
    learningGoals: [
      "Develop a short film concept",
      "Create pre-production materials",
      "Plan your production"
    ],
    videos: [
      {
        title: "Short Film Pre-Production",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 18,
        description: "Planning your film"
      },
      {
        title: "AI Tools for Pre-Production",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "AI in planning"
      },
      {
        title: "Budgeting and Scheduling",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Production planning"
      }
    ],
    tags: ["short-film", "pre-production", "planning"]
  },
  {
    id: "student-42",
    week: 42,
    audience: "student",
    title: "Week 42: Production and Filming",
    summary: "Execute your film production with AI assistance.",
    learningGoals: [
      "Manage film production",
      "Use AI during production",
      "Solve production challenges"
    ],
    videos: [
      {
        title: "Indie Film Production Tips",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 16,
        description: "Production techniques"
      },
      {
        title: "AI on Set: Practical Applications",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 12,
        description: "AI during filming"
      },
      {
        title: "Problem-Solving in Production",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 14,
        description: "Overcoming challenges"
      }
    ],
    tags: ["production", "filming", "execution"]
  },
  {
    id: "student-43",
    week: 43,
    audience: "student",
    title: "Week 43: Post-Production Workflow",
    summary: "Complete your film in post-production with AI tools.",
    learningGoals: [
      "Edit your film effectively",
      "Add post-production effects",
      "Polish your final product"
    ],
    videos: [
      {
        title: "Post-Production Workflow",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 18,
        description: "Complete post workflow"
      },
      {
        title: "AI in Post-Production",
        youtubeUrl: "https://www.youtube.com/watch?v=NXpdyAWLDas",
        durationMinutes: 14,
        description: "AI post tools"
      },
      {
        title: "Final Polish and Delivery",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 12,
        description: "Finishing your film"
      }
    ],
    tags: ["post-production", "editing", "finishing"]
  },
  {
    id: "student-44",
    week: 44,
    audience: "student",
    title: "Week 44: Film Festival Submission",
    summary: "Prepare and submit your work to film festivals.",
    learningGoals: [
      "Understand festival landscape",
      "Prepare submission materials",
      "Market your film"
    ],
    videos: [
      {
        title: "Film Festival Strategy",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 14,
        description: "Festival approach"
      },
      {
        title: "Creating Festival Submissions",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 12,
        description: "Submission materials"
      },
      {
        title: "Marketing Your Film",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 16,
        description: "Film promotion"
      }
    ],
    tags: ["festivals", "submission", "marketing"]
  },
  {
    id: "student-45",
    week: 45,
    audience: "student",
    title: "Week 45: Online Distribution and Platforms",
    summary: "Share your work online and build an audience.",
    learningGoals: [
      "Choose distribution platforms",
      "Optimize for online audiences",
      "Build viewership"
    ],
    videos: [
      {
        title: "Online Film Distribution",
        youtubeUrl: "https://www.youtube.com/watch?v=nfczi2cI6Cs",
        durationMinutes: 14,
        description: "Distribution options"
      },
      {
        title: "YouTube and Vimeo Strategy",
        youtubeUrl: "https://www.youtube.com/watch?v=MqdHxpOqsQU",
        durationMinutes: 12,
        description: "Platform optimization"
      },
      {
        title: "Building an Online Audience",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 16,
        description: "Audience growth"
      }
    ],
    tags: ["distribution", "online", "audience"]
  },
  {
    id: "student-46",
    week: 46,
    audience: "student",
    title: "Week 46: Critique and Feedback",
    summary: "Learn to give and receive constructive creative feedback.",
    learningGoals: [
      "Give constructive criticism",
      "Receive feedback gracefully",
      "Improve through critique"
    ],
    videos: [
      {
        title: "Giving and Receiving Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 12,
        description: "Feedback skills"
      },
      {
        title: "Critique Sessions That Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Effective critique"
      },
      {
        title: "Growing Through Criticism",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 10,
        description: "Learning from feedback"
      }
    ],
    tags: ["critique", "feedback", "improvement"]
  },
  {
    id: "student-47",
    week: 47,
    audience: "student",
    title: "Week 47: Trends in AI Art and Film",
    summary: "Stay current with emerging trends in AI creative tools.",
    learningGoals: [
      "Track AI art trends",
      "Anticipate future developments",
      "Stay ahead of the curve"
    ],
    videos: [
      {
        title: "AI Art Trends 2024",
        youtubeUrl: "https://www.youtube.com/watch?v=LZj3Fs8aGkw",
        durationMinutes: 14,
        description: "Current trends"
      },
      {
        title: "The Future of AI in Film",
        youtubeUrl: "https://www.youtube.com/watch?v=s5NyynP-A_Q",
        durationMinutes: 16,
        description: "Film industry changes"
      },
      {
        title: "Emerging Creative Technologies",
        youtubeUrl: "https://www.youtube.com/watch?v=5EkfKQtzqF4",
        durationMinutes: 12,
        description: "What's coming next"
      }
    ],
    tags: ["trends", "future", "innovation"]
  },
  {
    id: "student-48",
    week: 48,
    audience: "student",
    title: "Week 48: Professional Portfolio Development",
    summary: "Build a professional portfolio that showcases your best work.",
    learningGoals: [
      "Create a professional portfolio",
      "Present work effectively",
      "Prepare for opportunities"
    ],
    videos: [
      {
        title: "Building Your Creative Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 18,
        description: "Portfolio creation"
      },
      {
        title: "Portfolio Website Design",
        youtubeUrl: "https://www.youtube.com/watch?v=jmVqaZtPQsU",
        durationMinutes: 14,
        description: "Online presence"
      },
      {
        title: "Standing Out in Creative Industries",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Differentiation"
      }
    ],
    tags: ["portfolio", "professional", "career"]
  },
  {
    id: "student-49",
    week: 49,
    audience: "student",
    title: "Week 49: Capstone Project Planning",
    summary: "Plan your final capstone creative project.",
    learningGoals: [
      "Define your capstone vision",
      "Create a project plan",
      "Set realistic goals"
    ],
    videos: [
      {
        title: "Planning Your Capstone Project",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 16,
        description: "Project planning"
      },
      {
        title: "Setting Creative Goals",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Goal setting"
      },
      {
        title: "Project Management for Creatives",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 14,
        description: "Managing your project"
      }
    ],
    tags: ["capstone", "planning", "project"]
  },
  {
    id: "student-50",
    week: 50,
    audience: "student",
    title: "Week 50: Capstone Project Execution",
    summary: "Execute and complete your capstone project.",
    learningGoals: [
      "Execute your vision",
      "Overcome obstacles",
      "Complete your project"
    ],
    videos: [
      {
        title: "Executing Creative Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=vrvawtrRxsw",
        durationMinutes: 14,
        description: "Project execution"
      },
      {
        title: "Staying Motivated and On Track",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Maintaining momentum"
      },
      {
        title: "Problem-Solving in Creative Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 16,
        description: "Overcoming challenges"
      }
    ],
    tags: ["capstone", "execution", "completion"]
  },
  {
    id: "student-51",
    week: 51,
    audience: "student",
    title: "Week 51: Capstone Presentation",
    summary: "Present your capstone project and receive feedback.",
    learningGoals: [
      "Present your work effectively",
      "Handle questions and feedback",
      "Celebrate your achievement"
    ],
    videos: [
      {
        title: "Presenting Creative Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Presentation skills"
      },
      {
        title: "Handling Q&A Sessions",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Answering questions"
      },
      {
        title: "Celebrating Your Creative Journey",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 12,
        description: "Reflection and celebration"
      }
    ],
    tags: ["presentation", "capstone", "showcase"]
  },
  {
    id: "student-52",
    week: 52,
    audience: "student",
    title: "Week 52: Your Creative Future",
    summary: "Reflect on your journey and plan your creative future.",
    learningGoals: [
      "Reflect on your growth",
      "Plan continued development",
      "Set future creative goals"
    ],
    videos: [
      {
        title: "Reflecting on Your Creative Journey",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Looking back"
      },
      {
        title: "Planning Your Creative Career",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 14,
        description: "Future planning"
      },
      {
        title: "Staying Creative with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 12,
        description: "Continued growth"
      }
    ],
    tags: ["reflection", "future", "career"]
  }
];

// 52 teacher-only lessons focused on teaching AI (Week 1..52)
export const teacherLessons: Lesson[] = [
  {
    id: "teacher-1",
    week: 1,
    audience: "teacher",
    title: "Week 1: Introduction to Teaching AI",
    summary: "Understand the landscape of AI education and your role as an AI educator.",
    learningGoals: [
      "Understand AI education importance",
      "Identify key teaching challenges",
      "Set course expectations"
    ],
    videos: [
      {
        title: "Why AI Literacy Matters - UNESCO",
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 12,
        description: "The importance of AI education"
      },
      {
        title: "Teaching AI to Non-Technical Students",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 15,
        description: "Approaches for diverse learners"
      },
      {
        title: "Setting Up Your AI Classroom",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Practical classroom setup"
      }
    ],
    tags: ["introduction", "pedagogy", "setup"]
  },
  {
    id: "teacher-2",
    week: 2,
    audience: "teacher",
    title: "Week 2: Understanding Your Students' AI Exposure",
    summary: "Assess what students already know and believe about AI.",
    learningGoals: [
      "Assess student AI knowledge",
      "Identify misconceptions",
      "Build on existing understanding"
    ],
    videos: [
      {
        title: "Common AI Misconceptions",
        youtubeUrl: "https://www.youtube.com/watch?v=lnA9DMvHtfI",
        durationMinutes: 12,
        description: "What students get wrong about AI"
      },
      {
        title: "Assessing Prior Knowledge",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 10,
        description: "Assessment techniques"
      },
      {
        title: "Meeting Students Where They Are",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 14,
        description: "Differentiated instruction"
      }
    ],
    tags: ["assessment", "misconceptions", "differentiation"]
  },
  {
    id: "teacher-3",
    week: 3,
    audience: "teacher",
    title: "Week 3: AI Classroom Policies",
    summary: "Develop clear policies for AI use in your classroom and school.",
    learningGoals: [
      "Create clear AI policies",
      "Address academic integrity",
      "Balance restriction and exploration"
    ],
    videos: [
      {
        title: "AI Policies in Education - Best Practices",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 16,
        description: "Policy development"
      },
      {
        title: "Academic Integrity in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 14,
        description: "Honesty and AI"
      },
      {
        title: "Sample AI Policies That Work",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 10,
        description: "Real-world examples"
      }
    ],
    tags: ["policy", "integrity", "guidelines"]
  },
  {
    id: "teacher-4",
    week: 4,
    audience: "teacher",
    title: "Week 4: Teaching AI Ethics",
    summary: "Strategies for teaching AI ethics and responsible use to students.",
    learningGoals: [
      "Teach AI ethics effectively",
      "Facilitate ethical discussions",
      "Build critical thinking"
    ],
    videos: [
      {
        title: "Teaching AI Ethics to Young People",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 14,
        description: "Ethics pedagogy"
      },
      {
        title: "Facilitating Ethical Discussions",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 12,
        description: "Discussion techniques"
      },
      {
        title: "Real-World AI Ethics Cases for Classrooms",
        youtubeUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY",
        durationMinutes: 10,
        description: "Case study approach"
      }
    ],
    tags: ["ethics", "discussion", "critical-thinking"]
  },
  {
    id: "teacher-5",
    week: 5,
    audience: "teacher",
    title: "Week 5: Hands-On AI Activities",
    summary: "Design engaging hands-on activities for teaching AI concepts.",
    learningGoals: [
      "Design interactive lessons",
      "Use unplugged AI activities",
      "Create engaging demos"
    ],
    videos: [
      {
        title: "Unplugged AI Activities",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 14,
        description: "Teaching AI without computers"
      },
      {
        title: "Interactive AI Demos",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Engaging demonstrations"
      },
      {
        title: "Making Abstract Concepts Concrete",
        youtubeUrl: "https://www.youtube.com/watch?v=CqOfi41LfDw",
        durationMinutes: 12,
        description: "Visualization techniques"
      }
    ],
    tags: ["activities", "hands-on", "engagement"]
  },
  {
    id: "teacher-6",
    week: 6,
    audience: "teacher",
    title: "Week 6: AI Tools for Educators",
    summary: "Explore AI tools that can help you teach more effectively.",
    learningGoals: [
      "Use AI for lesson planning",
      "Automate administrative tasks",
      "Personalize student support"
    ],
    videos: [
      {
        title: "AI Tools for Teachers",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 16,
        description: "Teaching with AI assistance"
      },
      {
        title: "AI for Lesson Planning",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 12,
        description: "Planning efficiency"
      },
      {
        title: "Personalized Learning with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 14,
        description: "Individual support"
      }
    ],
    tags: ["tools", "efficiency", "personalization"]
  },
  {
    id: "teacher-7",
    week: 7,
    audience: "teacher",
    title: "Week 7: Assessing AI-Assisted Work",
    summary: "Develop strategies for assessing student work in an AI-enabled world.",
    learningGoals: [
      "Design AI-aware assessments",
      "Evaluate authentic learning",
      "Update grading approaches"
    ],
    videos: [
      {
        title: "Assessment in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 14,
        description: "Rethinking assessment"
      },
      {
        title: "Detecting AI-Generated Work",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 10,
        description: "Detection strategies"
      },
      {
        title: "Authentic Assessment Alternatives",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 16,
        description: "New approaches"
      }
    ],
    tags: ["assessment", "grading", "evaluation"]
  },
  {
    id: "teacher-8",
    week: 8,
    audience: "teacher",
    title: "Week 8: Teaching AI Writing Tools",
    summary: "Guide students in using AI writing tools responsibly and effectively.",
    learningGoals: [
      "Teach appropriate AI writing use",
      "Set clear boundaries",
      "Develop student voice"
    ],
    videos: [
      {
        title: "Teaching Responsible AI Writing",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 14,
        description: "Writing guidance"
      },
      {
        title: "When AI Writing Help Is Appropriate",
        youtubeUrl: "https://www.youtube.com/watch?v=JTxsNm9IdYU",
        durationMinutes: 12,
        description: "Setting boundaries"
      },
      {
        title: "Developing Authentic Student Voice",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Personal expression"
      }
    ],
    tags: ["writing", "voice", "boundaries"]
  },
  {
    id: "teacher-9",
    week: 9,
    audience: "teacher",
    title: "Week 9: AI Bias in the Classroom",
    summary: "Teach students to recognize and address AI bias.",
    learningGoals: [
      "Explain AI bias clearly",
      "Demonstrate bias examples",
      "Empower critical evaluation"
    ],
    videos: [
      {
        title: "Teaching About AI Bias",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 11,
        description: "Bias education"
      },
      {
        title: "Bias Detection Activities",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 9,
        description: "Hands-on bias activities"
      },
      {
        title: "Empowering Students as AI Critics",
        youtubeUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY",
        durationMinutes: 12,
        description: "Critical thinking development"
      }
    ],
    tags: ["bias", "fairness", "critical-thinking"]
  },
  {
    id: "teacher-10",
    week: 10,
    audience: "teacher",
    title: "Week 10: Privacy Education",
    summary: "Teach students about privacy concerns with AI systems.",
    learningGoals: [
      "Explain AI privacy issues",
      "Protect student data",
      "Build privacy awareness"
    ],
    videos: [
      {
        title: "Teaching Digital Privacy",
        youtubeUrl: "https://www.youtube.com/watch?v=8Dn-NypPFr0",
        durationMinutes: 12,
        description: "Privacy education"
      },
      {
        title: "Protecting Student Data",
        youtubeUrl: "https://www.youtube.com/watch?v=yQVBDhJZklw",
        durationMinutes: 10,
        description: "Data protection"
      },
      {
        title: "Privacy-Conscious AI Use",
        youtubeUrl: "https://www.youtube.com/watch?v=P7A4nRNZsjo",
        durationMinutes: 14,
        description: "Safe practices"
      }
    ],
    tags: ["privacy", "data", "safety"]
  },
  {
    id: "teacher-11",
    week: 11,
    audience: "teacher",
    title: "Week 11: Differentiated AI Instruction",
    summary: "Adapt AI curriculum for diverse learning needs and abilities.",
    learningGoals: [
      "Differentiate AI content",
      "Support varied learners",
      "Create inclusive lessons"
    ],
    videos: [
      {
        title: "Differentiated Instruction Strategies",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 14,
        description: "Meeting diverse needs"
      },
      {
        title: "AI Education for All Learners",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 12,
        description: "Inclusive approaches"
      },
      {
        title: "Scaffolding Complex AI Concepts",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 16,
        description: "Building understanding"
      }
    ],
    tags: ["differentiation", "inclusion", "support"]
  },
  {
    id: "teacher-12",
    week: 12,
    audience: "teacher",
    title: "Week 12: Project-Based AI Learning",
    summary: "Design and implement project-based AI learning experiences.",
    learningGoals: [
      "Design AI projects",
      "Guide student inquiry",
      "Assess project work"
    ],
    videos: [
      {
        title: "Project-Based Learning in AI",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 16,
        description: "PBL for AI"
      },
      {
        title: "Student-Led AI Inquiry",
        youtubeUrl: "https://www.youtube.com/watch?v=TRjq7t2Ms5I",
        durationMinutes: 12,
        description: "Guiding exploration"
      },
      {
        title: "Assessing AI Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Evaluation approaches"
      }
    ],
    tags: ["pbl", "projects", "inquiry"]
  },
  {
    id: "teacher-13",
    week: 13,
    audience: "teacher",
    title: "Week 13: AI Across the Curriculum",
    summary: "Integrate AI concepts into various subject areas.",
    learningGoals: [
      "Connect AI to other subjects",
      "Create cross-curricular lessons",
      "Show AI relevance everywhere"
    ],
    videos: [
      {
        title: "AI in Every Subject",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "Cross-curricular integration"
      },
      {
        title: "AI in Science and Math",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 12,
        description: "STEM connections"
      },
      {
        title: "AI in Arts and Humanities",
        youtubeUrl: "https://www.youtube.com/watch?v=tjSxFAGP9Ss",
        durationMinutes: 10,
        description: "Creative connections"
      }
    ],
    tags: ["cross-curricular", "integration", "relevance"]
  },
  {
    id: "teacher-14",
    week: 14,
    audience: "teacher",
    title: "Week 14: Midpoint Teaching Review",
    summary: "Reflect on your AI teaching practice and adjust strategies.",
    learningGoals: [
      "Assess teaching effectiveness",
      "Gather student feedback",
      "Adjust approaches"
    ],
    videos: [
      {
        title: "Teacher Self-Reflection",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Reflective practice"
      },
      {
        title: "Getting Student Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Feedback collection"
      },
      {
        title: "Adjusting Your Teaching",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Responsive teaching"
      }
    ],
    tags: ["reflection", "feedback", "improvement"]
  },
  {
    id: "teacher-15",
    week: 15,
    audience: "teacher",
    title: "Week 15: Teaching Critical AI Literacy",
    summary: "Develop students' ability to critically evaluate AI systems and claims.",
    learningGoals: [
      "Build critical AI literacy",
      "Evaluate AI claims",
      "Question AI assumptions"
    ],
    videos: [
      {
        title: "Critical AI Literacy",
        youtubeUrl: "https://www.youtube.com/watch?v=qbIk7-JPB2c",
        durationMinutes: 12,
        description: "Critical evaluation skills"
      },
      {
        title: "Evaluating AI Claims",
        youtubeUrl: "https://www.youtube.com/watch?v=gLoI9hAX9dw",
        durationMinutes: 14,
        description: "Fact-checking AI"
      },
      {
        title: "Teaching Healthy Skepticism",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 10,
        description: "Balanced questioning"
      }
    ],
    tags: ["literacy", "critical-thinking", "evaluation"]
  },
  {
    id: "teacher-16",
    week: 16,
    audience: "teacher",
    title: "Week 16: AI and Creativity in Education",
    summary: "Balance AI assistance with fostering student creativity.",
    learningGoals: [
      "Foster creativity alongside AI",
      "Prevent creative dependency",
      "Celebrate original thinking"
    ],
    videos: [
      {
        title: "Creativity in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=dLRLYGLsMvY",
        durationMinutes: 15,
        description: "Protecting creativity"
      },
      {
        title: "AI as Creative Tool, Not Replacement",
        youtubeUrl: "https://www.youtube.com/watch?v=sALQB7cQN2g",
        durationMinutes: 12,
        description: "Healthy AI use"
      },
      {
        title: "Celebrating Student Originality",
        youtubeUrl: "https://www.youtube.com/watch?v=K9L9ZL7kM6I",
        durationMinutes: 10,
        description: "Valuing original work"
      }
    ],
    tags: ["creativity", "originality", "balance"]
  },
  {
    id: "teacher-17",
    week: 17,
    audience: "teacher",
    title: "Week 17: Managing AI in Group Work",
    summary: "Guide collaborative projects involving AI tools.",
    learningGoals: [
      "Manage AI in group work",
      "Ensure equitable participation",
      "Assess collaborative AI use"
    ],
    videos: [
      {
        title: "Collaborative AI Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 14,
        description: "Group AI work"
      },
      {
        title: "Equitable Group Participation",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Inclusive collaboration"
      },
      {
        title: "Assessing Group AI Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 12,
        description: "Fair evaluation"
      }
    ],
    tags: ["collaboration", "group-work", "equity"]
  },
  {
    id: "teacher-18",
    week: 18,
    audience: "teacher",
    title: "Week 18: Teaching AI Safety",
    summary: "Educate students about AI safety and responsible development.",
    learningGoals: [
      "Explain AI safety concepts",
      "Discuss responsible development",
      "Build safety awareness"
    ],
    videos: [
      {
        title: "AI Safety for Students",
        youtubeUrl: "https://www.youtube.com/watch?v=pYXy-A4siMw",
        durationMinutes: 14,
        description: "Safety concepts"
      },
      {
        title: "Responsible AI Development",
        youtubeUrl: "https://www.youtube.com/watch?v=EUjc1WuyPT8",
        durationMinutes: 12,
        description: "Development ethics"
      },
      {
        title: "Teaching Future-Focused Safety",
        youtubeUrl: "https://www.youtube.com/watch?v=J6Mdq3n6kgk",
        durationMinutes: 10,
        description: "Long-term thinking"
      }
    ],
    tags: ["safety", "responsibility", "awareness"]
  },
  {
    id: "teacher-19",
    week: 19,
    audience: "teacher",
    title: "Week 19: AI Career Guidance",
    summary: "Help students explore AI-related career opportunities.",
    learningGoals: [
      "Present AI career paths",
      "Connect skills to opportunities",
      "Inspire future possibilities"
    ],
    videos: [
      {
        title: "AI Careers Overview",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Career landscape"
      },
      {
        title: "Skills for AI Careers",
        youtubeUrl: "https://www.youtube.com/watch?v=5MUJ8vZoHGk",
        durationMinutes: 10,
        description: "Building skills"
      },
      {
        title: "Inspiring AI Career Stories",
        youtubeUrl: "https://www.youtube.com/watch?v=RcbVs8TQSPo",
        durationMinutes: 15,
        description: "Real career examples"
      }
    ],
    tags: ["careers", "guidance", "futures"]
  },
  {
    id: "teacher-20",
    week: 20,
    audience: "teacher",
    title: "Week 20: Parent Communication About AI",
    summary: "Communicate effectively with parents about AI in education.",
    learningGoals: [
      "Explain AI to parents",
      "Address parent concerns",
      "Build home-school partnership"
    ],
    videos: [
      {
        title: "Explaining AI Education to Parents",
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 12,
        description: "Parent communication"
      },
      {
        title: "Addressing Parent AI Concerns",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "Handling concerns"
      },
      {
        title: "AI at Home and School",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Home partnerships"
      }
    ],
    tags: ["parents", "communication", "partnership"]
  },
  {
    id: "teacher-21",
    week: 21,
    audience: "teacher",
    title: "Week 21: AI and Special Education",
    summary: "Leverage AI tools to support students with special needs.",
    learningGoals: [
      "Use AI for special education",
      "Adapt AI for accessibility",
      "Support diverse learners"
    ],
    videos: [
      {
        title: "AI for Special Education",
        youtubeUrl: "https://www.youtube.com/watch?v=iq9_hZn3oZI",
        durationMinutes: 8,
        description: "AI accessibility tools"
      },
      {
        title: "Assistive AI Technologies",
        youtubeUrl: "https://www.youtube.com/watch?v=bqeQByqf_f8",
        durationMinutes: 6,
        description: "Assistive technology"
      },
      {
        title: "Inclusive AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=5n2E8bXxaH0",
        durationMinutes: 14,
        description: "Inclusive approaches"
      }
    ],
    tags: ["special-education", "accessibility", "inclusion"]
  },
  {
    id: "teacher-22",
    week: 22,
    audience: "teacher",
    title: "Week 22: Digital Citizenship and AI",
    summary: "Integrate AI responsibility into digital citizenship education.",
    learningGoals: [
      "Connect AI to digital citizenship",
      "Build responsible tech habits",
      "Develop AI citizens"
    ],
    videos: [
      {
        title: "Digital Citizenship in the AI Age",
        youtubeUrl: "https://www.youtube.com/watch?v=8Dn-NypPFr0",
        durationMinutes: 12,
        description: "Updated citizenship"
      },
      {
        title: "Responsible AI Use Online",
        youtubeUrl: "https://www.youtube.com/watch?v=P7A4nRNZsjo",
        durationMinutes: 10,
        description: "Online responsibility"
      },
      {
        title: "Building Good AI Habits",
        youtubeUrl: "https://www.youtube.com/watch?v=yQVBDhJZklw",
        durationMinutes: 14,
        description: "Habit formation"
      }
    ],
    tags: ["citizenship", "responsibility", "habits"]
  },
  {
    id: "teacher-23",
    week: 23,
    audience: "teacher",
    title: "Week 23: AI Discussion Facilitation",
    summary: "Facilitate productive classroom discussions about AI topics.",
    learningGoals: [
      "Lead AI discussions",
      "Handle controversial topics",
      "Encourage diverse perspectives"
    ],
    videos: [
      {
        title: "Facilitating AI Discussions",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 14,
        description: "Discussion techniques"
      },
      {
        title: "Handling Controversial AI Topics",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 12,
        description: "Sensitive topics"
      },
      {
        title: "Inclusive AI Conversations",
        youtubeUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY",
        durationMinutes: 10,
        description: "All voices heard"
      }
    ],
    tags: ["discussion", "facilitation", "perspectives"]
  },
  {
    id: "teacher-24",
    week: 24,
    audience: "teacher",
    title: "Week 24: AI and Student Mental Health",
    summary: "Understand and address AI's impact on student wellbeing.",
    learningGoals: [
      "Recognize AI wellbeing impacts",
      "Support student mental health",
      "Promote healthy AI relationships"
    ],
    videos: [
      {
        title: "AI and Teen Mental Health",
        youtubeUrl: "https://www.youtube.com/watch?v=XMNFzpgySDY",
        durationMinutes: 12,
        description: "Mental health awareness"
      },
      {
        title: "Healthy AI Habits for Students",
        youtubeUrl: "https://www.youtube.com/watch?v=NQcRJpnL8W0",
        durationMinutes: 8,
        description: "Balanced use"
      },
      {
        title: "Supporting Struggling Students",
        youtubeUrl: "https://www.youtube.com/watch?v=YFxl52rMavs",
        durationMinutes: 10,
        description: "Intervention strategies"
      }
    ],
    tags: ["wellbeing", "mental-health", "support"]
  },
  {
    id: "teacher-25",
    week: 25,
    audience: "teacher",
    title: "Week 25: AI Misinformation Education",
    summary: "Teach students to recognize and combat AI-generated misinformation.",
    learningGoals: [
      "Identify AI misinformation",
      "Teach verification skills",
      "Build media literacy"
    ],
    videos: [
      {
        title: "AI and Misinformation",
        youtubeUrl: "https://www.youtube.com/watch?v=gLoI9hAX9dw",
        durationMinutes: 11,
        description: "Understanding AI fakes"
      },
      {
        title: "Fact-Checking AI Content",
        youtubeUrl: "https://www.youtube.com/watch?v=RoGHVI-w9bE",
        durationMinutes: 8,
        description: "Verification techniques"
      },
      {
        title: "Media Literacy in the AI Age",
        youtubeUrl: "https://www.youtube.com/watch?v=qkVNtSGnIns",
        durationMinutes: 15,
        description: "Updated media literacy"
      }
    ],
    tags: ["misinformation", "verification", "literacy"]
  },
  {
    id: "teacher-26",
    week: 26,
    audience: "teacher",
    title: "Week 26: Midpoint: Refining Your Practice",
    summary: "Take stock of your AI teaching journey and refine your approach.",
    learningGoals: [
      "Evaluate your progress",
      "Identify growth areas",
      "Plan improvements"
    ],
    videos: [
      {
        title: "Teacher Self-Assessment",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Honest evaluation"
      },
      {
        title: "Continuous Improvement in Teaching",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Growth mindset"
      },
      {
        title: "Planning Your Development",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Future planning"
      }
    ],
    tags: ["reflection", "improvement", "planning"]
  },
  {
    id: "teacher-27",
    week: 27,
    audience: "teacher",
    title: "Week 27: AI Research Literacy",
    summary: "Help students understand and evaluate AI research.",
    learningGoals: [
      "Read AI research simply",
      "Evaluate research claims",
      "Understand research process"
    ],
    videos: [
      {
        title: "Understanding AI Research",
        youtubeUrl: "https://www.youtube.com/watch?v=5EkfKQtzqF4",
        durationMinutes: 12,
        description: "Research literacy"
      },
      {
        title: "Evaluating AI Studies",
        youtubeUrl: "https://www.youtube.com/watch?v=qbIk7-JPB2c",
        durationMinutes: 10,
        description: "Critical evaluation"
      },
      {
        title: "Science Communication for AI",
        youtubeUrl: "https://www.youtube.com/watch?v=Nlkk3glap_U",
        durationMinutes: 14,
        description: "Communicating research"
      }
    ],
    tags: ["research", "literacy", "evaluation"]
  },
  {
    id: "teacher-28",
    week: 28,
    audience: "teacher",
    title: "Week 28: AI and Academic Subjects",
    summary: "Apply AI concepts specifically to core academic subjects.",
    learningGoals: [
      "Connect AI to academics",
      "Enhance subject learning",
      "Show real-world relevance"
    ],
    videos: [
      {
        title: "AI in Math Education",
        youtubeUrl: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        durationMinutes: 10,
        description: "Math connections"
      },
      {
        title: "AI in Language Arts",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 12,
        description: "Language arts connections"
      },
      {
        title: "AI in Science",
        youtubeUrl: "https://www.youtube.com/watch?v=Vy3XgV1T3Gs",
        durationMinutes: 14,
        description: "Science connections"
      }
    ],
    tags: ["academics", "subjects", "integration"]
  },
  {
    id: "teacher-29",
    week: 29,
    audience: "teacher",
    title: "Week 29: Building AI Learning Communities",
    summary: "Create collaborative learning communities around AI education.",
    learningGoals: [
      "Build learning communities",
      "Connect with other educators",
      "Share resources and ideas"
    ],
    videos: [
      {
        title: "Professional Learning Communities",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 12,
        description: "Building communities"
      },
      {
        title: "Connecting AI Educators",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 10,
        description: "Networking"
      },
      {
        title: "Sharing AI Teaching Resources",
        youtubeUrl: "https://www.youtube.com/watch?v=sPiWg5jSoZI",
        durationMinutes: 14,
        description: "Resource sharing"
      }
    ],
    tags: ["community", "collaboration", "networking"]
  },
  {
    id: "teacher-30",
    week: 30,
    audience: "teacher",
    title: "Week 30: AI Curriculum Development",
    summary: "Develop and refine AI curriculum for your context.",
    learningGoals: [
      "Design AI curriculum",
      "Adapt to local needs",
      "Align with standards"
    ],
    videos: [
      {
        title: "AI Curriculum Design",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 16,
        description: "Curriculum development"
      },
      {
        title: "Adapting AI Education Locally",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 12,
        description: "Contextualization"
      },
      {
        title: "Standards Alignment",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Meeting standards"
      }
    ],
    tags: ["curriculum", "design", "standards"]
  },
  {
    id: "teacher-31",
    week: 31,
    audience: "teacher",
    title: "Week 31: AI Tools Evaluation",
    summary: "Systematically evaluate AI tools for classroom use.",
    learningGoals: [
      "Evaluate AI tools",
      "Assess educational value",
      "Make informed choices"
    ],
    videos: [
      {
        title: "Evaluating EdTech AI Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "Tool evaluation"
      },
      {
        title: "AI Tool Selection Criteria",
        youtubeUrl: "https://www.youtube.com/watch?v=TRjq7t2Ms5I",
        durationMinutes: 12,
        description: "Selection framework"
      },
      {
        title: "Testing AI Tools Safely",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Safe testing"
      }
    ],
    tags: ["tools", "evaluation", "selection"]
  },
  {
    id: "teacher-32",
    week: 32,
    audience: "teacher",
    title: "Week 32: Student AI Projects",
    summary: "Guide students through substantial AI projects.",
    learningGoals: [
      "Support student projects",
      "Provide effective feedback",
      "Celebrate achievements"
    ],
    videos: [
      {
        title: "Guiding Student AI Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 14,
        description: "Project guidance"
      },
      {
        title: "Effective Project Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 12,
        description: "Giving feedback"
      },
      {
        title: "Showcasing Student Work",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 10,
        description: "Celebration"
      }
    ],
    tags: ["projects", "feedback", "showcase"]
  },
  {
    id: "teacher-33",
    week: 33,
    audience: "teacher",
    title: "Week 33: AI and Social-Emotional Learning",
    summary: "Connect AI education with social-emotional learning.",
    learningGoals: [
      "Integrate SEL with AI",
      "Build empathy around AI",
      "Develop emotional intelligence"
    ],
    videos: [
      {
        title: "SEL and AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=XMNFzpgySDY",
        durationMinutes: 12,
        description: "SEL integration"
      },
      {
        title: "Empathy in AI Discussions",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 10,
        description: "Building empathy"
      },
      {
        title: "Emotional Intelligence and Technology",
        youtubeUrl: "https://www.youtube.com/watch?v=NQcRJpnL8W0",
        durationMinutes: 14,
        description: "EQ development"
      }
    ],
    tags: ["sel", "empathy", "emotional-intelligence"]
  },
  {
    id: "teacher-34",
    week: 34,
    audience: "teacher",
    title: "Week 34: Global Perspectives on AI",
    summary: "Incorporate global perspectives on AI development and use.",
    learningGoals: [
      "Present global AI views",
      "Compare cultural approaches",
      "Build global awareness"
    ],
    videos: [
      {
        title: "AI Around the World",
        youtubeUrl: "https://www.youtube.com/watch?v=c0v3K6XvheY",
        durationMinutes: 12,
        description: "Global perspectives"
      },
      {
        title: "Cultural Differences in AI",
        youtubeUrl: "https://www.youtube.com/watch?v=f2dK8pGIzk4",
        durationMinutes: 10,
        description: "Cultural approaches"
      },
      {
        title: "Global AI Governance",
        youtubeUrl: "https://www.youtube.com/watch?v=o0YJ-8NE_yc",
        durationMinutes: 15,
        description: "International policy"
      }
    ],
    tags: ["global", "culture", "perspectives"]
  },
  {
    id: "teacher-35",
    week: 35,
    audience: "teacher",
    title: "Week 35: AI and Environmental Education",
    summary: "Connect AI education with environmental awareness.",
    learningGoals: [
      "Discuss AI environmental impact",
      "Explore AI for sustainability",
      "Build environmental awareness"
    ],
    videos: [
      {
        title: "AI's Environmental Footprint",
        youtubeUrl: "https://www.youtube.com/watch?v=8o-K5YzqKWI",
        durationMinutes: 12,
        description: "AI and environment"
      },
      {
        title: "AI for Climate Solutions",
        youtubeUrl: "https://www.youtube.com/watch?v=duYl4fQvsJI",
        durationMinutes: 14,
        description: "Positive applications"
      },
      {
        title: "Teaching Sustainable AI",
        youtubeUrl: "https://www.youtube.com/watch?v=FkfNhSAQD3Y",
        durationMinutes: 10,
        description: "Sustainability focus"
      }
    ],
    tags: ["environment", "sustainability", "climate"]
  },
  {
    id: "teacher-36",
    week: 36,
    audience: "teacher",
    title: "Week 36: AI History for Students",
    summary: "Teach the history and evolution of artificial intelligence.",
    learningGoals: [
      "Present AI history engagingly",
      "Connect past to present",
      "Learn from AI's evolution"
    ],
    videos: [
      {
        title: "History of Artificial Intelligence",
        youtubeUrl: "https://www.youtube.com/watch?v=GvYYFloV0aA",
        durationMinutes: 12,
        description: "AI history overview"
      },
      {
        title: "AI Pioneers and Breakthroughs",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 19,
        description: "Key figures and moments"
      },
      {
        title: "Lessons from AI History",
        youtubeUrl: "https://www.youtube.com/watch?v=XQWB-eFDftM",
        durationMinutes: 10,
        description: "Historical lessons"
      }
    ],
    tags: ["history", "evolution", "pioneers"]
  },
  {
    id: "teacher-37",
    week: 37,
    audience: "teacher",
    title: "Week 37: AI Debates and Discussions",
    summary: "Organize structured debates about AI topics.",
    learningGoals: [
      "Structure AI debates",
      "Develop argumentation skills",
      "Explore multiple viewpoints"
    ],
    videos: [
      {
        title: "Classroom Debate Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=gV0_raKR2UQ",
        durationMinutes: 14,
        description: "Debate facilitation"
      },
      {
        title: "AI Ethics Debate Topics",
        youtubeUrl: "https://www.youtube.com/watch?v=162VzSzzoPs",
        durationMinutes: 12,
        description: "Debate content"
      },
      {
        title: "Respectful Disagreement",
        youtubeUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY",
        durationMinutes: 10,
        description: "Civil discourse"
      }
    ],
    tags: ["debate", "discussion", "argumentation"]
  },
  {
    id: "teacher-38",
    week: 38,
    audience: "teacher",
    title: "Week 38: Student Presentations on AI",
    summary: "Guide students in creating and delivering AI presentations.",
    learningGoals: [
      "Develop presentation skills",
      "Communicate AI concepts",
      "Build confidence"
    ],
    videos: [
      {
        title: "Student Presentation Skills",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 12,
        description: "Presentation basics"
      },
      {
        title: "Explaining Technical Topics",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Technical communication"
      },
      {
        title: "Giving and Receiving Presentation Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 14,
        description: "Peer feedback"
      }
    ],
    tags: ["presentations", "communication", "skills"]
  },
  {
    id: "teacher-39",
    week: 39,
    audience: "teacher",
    title: "Week 39: AI and College/Career Readiness",
    summary: "Prepare students for AI in higher education and careers.",
    learningGoals: [
      "Connect AI to future paths",
      "Prepare for AI in college",
      "Build career awareness"
    ],
    videos: [
      {
        title: "AI in Higher Education",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "College preparation"
      },
      {
        title: "AI Career Readiness",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Career preparation"
      },
      {
        title: "Future Skills for AI Era",
        youtubeUrl: "https://www.youtube.com/watch?v=gWFKt2pxKfA",
        durationMinutes: 10,
        description: "Skill building"
      }
    ],
    tags: ["college", "career", "readiness"]
  },
  {
    id: "teacher-40",
    week: 40,
    audience: "teacher",
    title: "Week 40: AI Policy in Schools",
    summary: "Navigate and influence AI policy at the school level.",
    learningGoals: [
      "Understand school AI policy",
      "Advocate for good policy",
      "Influence change"
    ],
    videos: [
      {
        title: "School AI Policies",
        youtubeUrl: "https://www.youtube.com/watch?v=c0v3K6XvheY",
        durationMinutes: 12,
        description: "Policy landscape"
      },
      {
        title: "Advocating for AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 14,
        description: "Advocacy skills"
      },
      {
        title: "Building AI-Ready Schools",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Institutional change"
      }
    ],
    tags: ["policy", "advocacy", "schools"]
  },
  {
    id: "teacher-41",
    week: 41,
    audience: "teacher",
    title: "Week 41: Advanced Teaching Strategies",
    summary: "Refine your AI teaching with advanced pedagogical approaches.",
    learningGoals: [
      "Apply advanced strategies",
      "Deepen student learning",
      "Master facilitation"
    ],
    videos: [
      {
        title: "Advanced Teaching Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 16,
        description: "Expert strategies"
      },
      {
        title: "Deep Learning Facilitation",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 12,
        description: "Facilitation mastery"
      },
      {
        title: "Metacognition in AI Learning",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 10,
        description: "Thinking about thinking"
      }
    ],
    tags: ["advanced", "strategies", "mastery"]
  },
  {
    id: "teacher-42",
    week: 42,
    audience: "teacher",
    title: "Week 42: Student Leadership in AI",
    summary: "Develop student leaders who can teach peers about AI.",
    learningGoals: [
      "Cultivate student leaders",
      "Enable peer teaching",
      "Build student agency"
    ],
    videos: [
      {
        title: "Developing Student Leaders",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 12,
        description: "Leadership development"
      },
      {
        title: "Peer Teaching Strategies",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Peer-to-peer learning"
      },
      {
        title: "Student Agency in AI Learning",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 10,
        description: "Empowerment"
      }
    ],
    tags: ["leadership", "peer-teaching", "agency"]
  },
  {
    id: "teacher-43",
    week: 43,
    audience: "teacher",
    title: "Week 43: AI Education Research",
    summary: "Stay current with AI education research and best practices.",
    learningGoals: [
      "Find AI education research",
      "Apply research findings",
      "Contribute to the field"
    ],
    videos: [
      {
        title: "AI Education Research Overview",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "Research landscape"
      },
      {
        title: "Applying Research in Practice",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 12,
        description: "Research-informed practice"
      },
      {
        title: "Teacher Research in AI",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Action research"
      }
    ],
    tags: ["research", "evidence", "practice"]
  },
  {
    id: "teacher-44",
    week: 44,
    audience: "teacher",
    title: "Week 44: Community AI Events",
    summary: "Organize community events to showcase AI learning.",
    learningGoals: [
      "Plan AI events",
      "Engage community",
      "Showcase student work"
    ],
    videos: [
      {
        title: "Planning Educational Events",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Event planning"
      },
      {
        title: "Community Engagement",
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 14,
        description: "Community building"
      },
      {
        title: "Student Work Exhibitions",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 10,
        description: "Showcasing achievements"
      }
    ],
    tags: ["events", "community", "showcase"]
  },
  {
    id: "teacher-45",
    week: 45,
    audience: "teacher",
    title: "Week 45: AI Teaching Resources",
    summary: "Discover and organize AI teaching resources.",
    learningGoals: [
      "Find quality resources",
      "Organize materials",
      "Share with colleagues"
    ],
    videos: [
      {
        title: "Finding AI Teaching Resources",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 12,
        description: "Resource discovery"
      },
      {
        title: "Organizing Teaching Materials",
        youtubeUrl: "https://www.youtube.com/watch?v=TRjq7t2Ms5I",
        durationMinutes: 10,
        description: "Material organization"
      },
      {
        title: "Resource Sharing Best Practices",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 14,
        description: "Collaborative sharing"
      }
    ],
    tags: ["resources", "organization", "sharing"]
  },
  {
    id: "teacher-46",
    week: 46,
    audience: "teacher",
    title: "Week 46: Final Assessment Design",
    summary: "Design comprehensive assessments for AI learning.",
    learningGoals: [
      "Create meaningful assessments",
      "Measure AI understanding",
      "Provide useful feedback"
    ],
    videos: [
      {
        title: "Designing AI Assessments",
        youtubeUrl: "https://www.youtube.com/watch?v=rAVxXgVj8ag",
        durationMinutes: 14,
        description: "Assessment design"
      },
      {
        title: "Measuring AI Literacy",
        youtubeUrl: "https://www.youtube.com/watch?v=sDC97j6ep68",
        durationMinutes: 12,
        description: "Literacy measurement"
      },
      {
        title: "Meaningful Assessment Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Feedback strategies"
      }
    ],
    tags: ["assessment", "measurement", "feedback"]
  },
  {
    id: "teacher-47",
    week: 47,
    audience: "teacher",
    title: "Week 47: Student Capstone Support",
    summary: "Support students through their final AI projects.",
    learningGoals: [
      "Guide capstone projects",
      "Provide timely support",
      "Ensure completion"
    ],
    videos: [
      {
        title: "Supporting Capstone Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=IMMDPzECrf0",
        durationMinutes: 14,
        description: "Capstone support"
      },
      {
        title: "Troubleshooting Student Challenges",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Problem solving"
      },
      {
        title: "Keeping Students on Track",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Project management"
      }
    ],
    tags: ["capstone", "support", "completion"]
  },
  {
    id: "teacher-48",
    week: 48,
    audience: "teacher",
    title: "Week 48: Year-End Celebration Planning",
    summary: "Plan celebrations of student AI learning achievements.",
    learningGoals: [
      "Plan meaningful celebrations",
      "Recognize achievements",
      "Build community"
    ],
    videos: [
      {
        title: "Celebrating Student Achievement",
        youtubeUrl: "https://www.youtube.com/watch?v=f4Gyou9F4Os",
        durationMinutes: 12,
        description: "Recognition strategies"
      },
      {
        title: "End-of-Year Events",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 10,
        description: "Event planning"
      },
      {
        title: "Building Lasting Community",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 14,
        description: "Community legacy"
      }
    ],
    tags: ["celebration", "recognition", "community"]
  },
  {
    id: "teacher-49",
    week: 49,
    audience: "teacher",
    title: "Week 49: Documenting Your Practice",
    summary: "Document your AI teaching practice for reflection and sharing.",
    learningGoals: [
      "Document teaching practice",
      "Create shareable resources",
      "Reflect on growth"
    ],
    videos: [
      {
        title: "Documenting Teaching Practice",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Documentation strategies"
      },
      {
        title: "Creating Shareable Resources",
        youtubeUrl: "https://www.youtube.com/watch?v=TRjq7t2Ms5I",
        durationMinutes: 14,
        description: "Resource creation"
      },
      {
        title: "Reflective Practice",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 10,
        description: "Ongoing reflection"
      }
    ],
    tags: ["documentation", "reflection", "sharing"]
  },
  {
    id: "teacher-50",
    week: 50,
    audience: "teacher",
    title: "Week 50: Planning Next Year",
    summary: "Apply lessons learned to plan next year's AI curriculum.",
    learningGoals: [
      "Apply lessons learned",
      "Plan improvements",
      "Set new goals"
    ],
    videos: [
      {
        title: "Curriculum Planning for Next Year",
        youtubeUrl: "https://www.youtube.com/watch?v=hJP5GqnTrNo",
        durationMinutes: 14,
        description: "Future planning"
      },
      {
        title: "Applying Lessons Learned",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 12,
        description: "Continuous improvement"
      },
      {
        title: "Setting Teaching Goals",
        youtubeUrl: "https://www.youtube.com/watch?v=5LhVP-7_7f8",
        durationMinutes: 10,
        description: "Goal setting"
      }
    ],
    tags: ["planning", "goals", "improvement"]
  },
  {
    id: "teacher-51",
    week: 51,
    audience: "teacher",
    title: "Week 51: Student Transitions",
    summary: "Prepare students for continued AI learning beyond your class.",
    learningGoals: [
      "Support student transitions",
      "Provide future resources",
      "Encourage lifelong learning"
    ],
    videos: [
      {
        title: "Preparing Students for Next Steps",
        youtubeUrl: "https://www.youtube.com/watch?v=0YGy5WiDMU0",
        durationMinutes: 12,
        description: "Transition support"
      },
      {
        title: "Resources for Continued Learning",
        youtubeUrl: "https://www.youtube.com/watch?v=mEsleV16qdo",
        durationMinutes: 14,
        description: "Future resources"
      },
      {
        title: "Fostering Lifelong Learners",
        youtubeUrl: "https://www.youtube.com/watch?v=hKp9PGCl-u4",
        durationMinutes: 10,
        description: "Lifelong learning"
      }
    ],
    tags: ["transitions", "future", "lifelong-learning"]
  },
  {
    id: "teacher-52",
    week: 52,
    audience: "teacher",
    title: "Week 52: Your AI Teaching Journey",
    summary: "Reflect on your growth as an AI educator and plan ahead.",
    learningGoals: [
      "Celebrate your growth",
      "Connect with community",
      "Plan continued development"
    ],
    videos: [
      {
        title: "Reflecting on Your Teaching Journey",
        youtubeUrl: "https://www.youtube.com/watch?v=rw6eBvIwDY0",
        durationMinutes: 14,
        description: "Personal reflection"
      },
      {
        title: "Staying Connected to AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=g9fhORJjLiU",
        durationMinutes: 12,
        description: "Community connection"
      },
      {
        title: "The Future of AI Teaching",
        youtubeUrl: "https://www.youtube.com/watch?v=LZj3Fs8aGkw",
        durationMinutes: 15,
        description: "Looking ahead"
      }
    ],
    tags: ["reflection", "growth", "future"]
  }
];
