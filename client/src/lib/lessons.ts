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
      "Understand the difference between AI and machine learning"
    ],
    videos: [
      {
        title: "What Is Artificial Intelligence? - Crash Course AI #1",
        youtubeUrl: "https://www.youtube.com/watch?v=GvYYFloV0aA",
        durationMinutes: 12,
        description: "Jabril introduces AI basics and how machines learn from data"
      },
      {
        title: "How Does AI Actually Work? - BBC Ideas",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 5,
        description: "Simple explanation of how AI learns and makes decisions"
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
        youtubeUrl: "https://www.youtube.com/watch?v=uawLjkSI7Mo",
        durationMinutes: 11,
        description: "How machines learn from examples with labels"
      },
      {
        title: "How Machines Learn - CGP Grey",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 10,
        description: "Simple visual explanation of how AI improves through learning"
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
    title: "Week 3: How AI Recognizes Patterns",
    summary: "Discover how AI finds patterns in data, from images to text to sounds.",
    learningGoals: [
      "Understand pattern recognition in AI",
      "See how AI categorizes and classifies things",
      "Learn about real-world pattern recognition examples"
    ],
    videos: [
      {
        title: "How AI Learns to Recognize Objects - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=O5xeyoRL95U",
        durationMinutes: 10,
        description: "How computers learn to identify things in images"
      },
      {
        title: "How Does Facial Recognition Work? - BBC",
        youtubeUrl: "https://www.youtube.com/watch?v=mwTaISbA87A",
        durationMinutes: 6,
        description: "Understanding face detection technology"
      },
      {
        title: "How Spotify's AI Knows Your Music Taste - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=5MgBikgcWnY",
        durationMinutes: 12,
        description: "Real example of AI pattern matching in everyday life"
      }
    ],
    tags: ["pattern-recognition", "classification", "real-world"]
  },
  {
    id: "core-4",
    week: 4,
    audience: "core",
    title: "Week 4: Teaching AI with Data",
    summary: "Learn how we train AI systems using examples and data to make them smarter.",
    learningGoals: [
      "Understand how AI learns from examples",
      "Learn what training data is and why it matters",
      "Recognize challenges in teaching AI"
    ],
    videos: [
      {
        title: "How AI Learns - Crash Course AI #2",
        youtubeUrl: "https://www.youtube.com/watch?v=bNb2fEVKeEo",
        durationMinutes: 11,
        description: "How we teach AI using labeled examples"
      },
      {
        title: "The Problem with AI Training Data - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=OhCzX0iLnOc",
        durationMinutes: 8,
        description: "Why the data we use to train AI matters so much"
      },
      {
        title: "How AI Is Trained - IBM Technology",
        youtubeUrl: "https://www.youtube.com/watch?v=c0m6yaGlZh4",
        durationMinutes: 7,
        description: "Simple overview of the AI training process"
      }
    ],
    tags: ["training", "data", "learning"]
  },
  {
    id: "core-5",
    week: 5,
    audience: "core",
    title: "Week 5: AI in Everyday Life",
    summary: "Discover how AI is already part of your daily life - from your phone to your favorite apps.",
    learningGoals: [
      "Recognize AI in everyday technology",
      "Understand how common apps use AI",
      "See real-world AI applications you use daily"
    ],
    videos: [
      {
        title: "AI Is Everywhere - WIRED",
        youtubeUrl: "https://www.youtube.com/watch?v=mJeNghZXtMo",
        durationMinutes: 10,
        description: "How AI powers the technology around us"
      },
      {
        title: "How TikTok's Algorithm Works - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=nfczi2cI6Cs",
        durationMinutes: 8,
        description: "Understanding the AI behind viral content"
      },
      {
        title: "How Google Maps Uses AI - Google",
        youtubeUrl: "https://www.youtube.com/watch?v=RzkD_rTEBYs",
        durationMinutes: 6,
        description: "AI helping you navigate the world every day"
      }
    ],
    tags: ["everyday", "applications", "real-world"]
  },
  {
    id: "core-6",
    week: 6,
    audience: "core",
    title: "Week 6: Natural Language Processing",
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
      }
    ],
    tags: ["nlp", "language", "text"]
  },
  {
    id: "core-7",
    week: 7,
    audience: "core",
    title: "Week 7: Symbolic AI & Logic",
    summary: "Explore how AI can use rules and logic to solve problems, like an expert system.",
    learningGoals: [
      "Understand symbolic AI vs learning-based AI",
      "Learn about expert systems",
      "See logic-based AI applications"
    ],
    videos: [
      {
        title: "Symbolic AI - Crash Course AI #10",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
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
        youtubeUrl: "https://www.youtube.com/watch?v=CMdHDHEuOUE",
        durationMinutes: 12,
        description: "Different approaches to AI reasoning"
      }
    ],
    tags: ["symbolic-ai", "logic", "expert-systems"]
  },
  {
    id: "core-8",
    week: 8,
    audience: "core",
    title: "Week 8: Robotics & AI",
    summary: "See how AI powers robots to move, navigate, and interact with the physical world.",
    learningGoals: [
      "Understand AI in robotics",
      "Learn about sensors and movement",
      "See real-world robot applications"
    ],
    videos: [
      {
        title: "How Robots Learn - Boston Dynamics",
        youtubeUrl: "https://www.youtube.com/watch?v=fn3KWM1kuAw",
        durationMinutes: 4,
        description: "Behind the scenes of robot training"
      }
    ],
    tags: ["robotics", "automation", "self-driving"]
  },
  {
    id: "core-9",
    week: 9,
    audience: "core",
    title: "Week 9: AI Playing Games",
    summary: "Learn how AI masters games from chess to video games, and what this teaches us.",
    learningGoals: [
      "See how AI approaches different games",
      "Understand game-playing strategies",
      "Learn what games teach us about AI"
    ],
    videos: [
      {
        title: "AI Playing Games - Crash Course AI #12",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 12,
        description: "From chess to video games"
      },
      {
        title: "AI in Video Games - How NPCs Think",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 11,
        description: "How game AI creates challenging opponents"
      }
    ],
    tags: ["games", "alphago", "strategy"]
  },
  {
    id: "core-10",
    week: 10,
    audience: "core",
    title: "Week 10: Hands-On: Build a Game AI",
    summary: "Watch how to create an AI that plays games using reinforcement learning.",
    learningGoals: [
      "See a game AI project step by step",
      "Understand the training process",
      "Learn about reward design"
    ],
    videos: [
      {
        title: "Let's Make an AI That Destroys Video Games - Crash Course AI #13",
        youtubeUrl: "https://www.youtube.com/watch?v=tJQSyzBUAew",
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
    id: "core-11",
    week: 11,
    audience: "core",
    title: "Week 11: Humans & AI Working Together",
    summary: "Explore how humans and AI can collaborate, each bringing their strengths.",
    learningGoals: [
      "Understand human-AI collaboration",
      "Learn when AI helps vs. when humans are needed",
      "See examples of teamwork"
    ],
    videos: [
      {
        title: "Humans and AI Working Together - Crash Course AI #14",
        youtubeUrl: "https://www.youtube.com/watch?v=X3paOmcrTjQ",
        durationMinutes: 10,
        description: "Collaboration between humans and AI"
      },
      {
        title: "How AI Augments Human Creativity - TED",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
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
    id: "core-12",
    week: 12,
    audience: "core",
    title: "Week 12: How YouTube & Netflix Know What You Like",
    summary: "Discover how recommendation systems work and why they're so effective.",
    learningGoals: [
      "Understand recommendation algorithms",
      "Learn about collaborative filtering",
      "See how platforms personalize content"
    ],
    videos: [
      {
        title: "How YouTube Knows What You Should Watch - Crash Course AI #15",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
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
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 9,
        description: "How recommendations can limit what we see"
      }
    ],
    tags: ["recommendations", "personalization", "algorithms"]
  },
  {
    id: "core-13",
    week: 13,
    audience: "core",
    title: "Week 13: How Search Engines Work",
    summary: "Learn how AI helps search engines find exactly what you're looking for.",
    learningGoals: [
      "Understand web search basics",
      "Learn about ranking and relevance",
      "See how AI improves search results"
    ],
    videos: [
      {
        title: "Web Search - Crash Course AI #17",
        youtubeUrl: "https://www.youtube.com/watch?v=wvWpdrfoEv0",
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
    id: "core-14",
    week: 14,
    audience: "core",
    title: "Week 14: AI Bias & Fairness",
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
    id: "core-15",
    week: 15,
    audience: "core",
    title: "Week 15: Hands-On: Image Classification",
    summary: "See how AI learns to tell cats from dogs and other image recognition tasks.",
    learningGoals: [
      "Understand image classification",
      "See how training data affects results",
      "Learn about accuracy and errors"
    ],
    videos: [
      {
        title: "Cats vs Dogs? Let's Make an AI to Settle This - Crash Course AI #19",
        youtubeUrl: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
        durationMinutes: 11,
        description: "Lab: Building an image classifier"
      },
      {
        title: "How AI Sees Images - Computerphile",
        youtubeUrl: "https://www.youtube.com/watch?v=py5byOOHZM8",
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
    id: "core-16",
    week: 16,
    audience: "core",
    title: "Week 16: AI for Seeing & Understanding Images",
    summary: "Dive deep into computer vision and how AI interprets visual information.",
    learningGoals: [
      "Understand computer vision fundamentals",
      "Learn about object detection",
      "See real-world vision applications"
    ],
    videos: [
      {
        title: "Computer Vision - Crash Course AI #20",
        youtubeUrl: "https://www.youtube.com/watch?v=ydWLkyMRfaU",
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
        youtubeUrl: "https://www.youtube.com/watch?v=zIkBYwdkuTk",
        durationMinutes: 12,
        description: "The technology behind facial recognition"
      }
    ],
    tags: ["computer-vision", "object-detection", "images"]
  },
  {
    id: "core-17",
    week: 17,
    audience: "core",
    title: "Week 17: AI That Creates Art",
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
    id: "core-18",
    week: 18,
    audience: "core",
    title: "Week 18: Hands-On: Creating with AI Art Tools",
    summary: "Learn to use AI art tools to create your own images and understand their capabilities.",
    learningGoals: [
      "Use AI image generation tools effectively",
      "Write better prompts for better results",
      "Understand ethical considerations"
    ],
    videos: [
      {
        title: "How to Use DALL-E 3 - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=trWrEWfhTVg",
        durationMinutes: 15,
        description: "Step-by-step guide to AI image creation"
      },
      {
        title: "Midjourney Tutorial for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 20,
        description: "Getting started with Midjourney"
      },
      {
        title: "AI Art Ethics: Credit, Consent, and Copyright",
        youtubeUrl: "https://www.youtube.com/watch?v=9WVZbitXbck",
        durationMinutes: 12,
        description: "Important ethical considerations in AI art"
      }
    ],
    tags: ["hands-on", "ai-art", "tools"]
  },
  {
    id: "core-19",
    week: 19,
    audience: "core",
    title: "Week 19: ChatGPT & Large Language Models",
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
    id: "core-20",
    week: 20,
    audience: "core",
    title: "Week 20: AI Privacy & Security",
    summary: "Learn about privacy concerns with AI and how to protect your data.",
    learningGoals: [
      "Understand AI privacy risks",
      "Learn about data protection",
      "Make informed choices about AI tools"
    ],
    videos: [
      {
        title: "AI and Your Privacy - What You Need to Know",
        youtubeUrl: "https://www.youtube.com/watch?v=hFZFjoX2cGg",
        durationMinutes: 10,
        description: "Privacy implications of AI systems"
      },
      {
        title: "How Companies Use Your Data for AI - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=VNqNnUJVcVs",
        durationMinutes: 11,
        description: "The data behind AI training"
      },
      {
        title: "Protecting Your Privacy in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
        durationMinutes: 8,
        description: "Practical tips for staying safe"
      }
    ],
    tags: ["privacy", "security", "data"]
  },
  {
    id: "core-21",
    week: 21,
    audience: "core",
    title: "Week 21: Midpoint Review: AI Fundamentals",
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
        title: "AI Fundamentals Review - TED-Ed",
        youtubeUrl: "https://www.youtube.com/watch?v=a0_lo_GDcFw",
        durationMinutes: 10,
        description: "Revisiting core AI concepts"
      },
      {
        title: "AI Ethics Summary - What We've Learned",
        youtubeUrl: "https://www.youtube.com/watch?v=WFR3lOm_xhE",
        durationMinutes: 11,
        description: "Review of fairness and bias concepts"
      }
    ],
    tags: ["review", "fundamentals", "recap"]
  },
  {
    id: "core-22",
    week: 22,
    audience: "core",
    title: "Week 22: AI in Music & Audio",
    summary: "Explore how AI creates music, enhances audio, and transforms sound.",
    learningGoals: [
      "Understand AI music generation",
      "Learn about audio synthesis",
      "See creative AI audio applications"
    ],
    videos: [
      {
        title: "AI Voice Cloning: How It Works",
        youtubeUrl: "https://www.youtube.com/watch?v=0sR1rU3gLzQ",
        durationMinutes: 10,
        description: "Understanding voice synthesis"
      },
      {
        title: "The Future of AI in Music Production",
        youtubeUrl: "https://www.youtube.com/watch?v=SqQgDwA0BNU",
        durationMinutes: 15,
        description: "How AI is changing music creation"
      }
    ],
    tags: ["music", "audio", "creativity"]
  },
  {
    id: "core-23",
    week: 23,
    audience: "core",
    title: "Week 23: Deepfakes & Synthetic Media",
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
        youtubeUrl: "https://www.youtube.com/watch?v=dNorFNlDbX0",
        durationMinutes: 8,
        description: "Tips for detecting fake media"
      }],
    tags: ["deepfakes", "synthetic-media", "misinformation"]
  },
  {
    id: "core-24",
    week: 24,
    audience: "core",
    title: "Week 24: AI Writing Assistants",
    summary: "Learn how to use AI writing tools effectively and responsibly.",
    learningGoals: [
      "Use AI writing tools effectively",
      "Understand when AI helps writing",
      "Learn ethical use of AI in writing"
    ],
    videos: [
      {
        title: "How to Use AI Writing Tools Responsibly",
        youtubeUrl: "https://www.youtube.com/watch?v=wjZofJX0v4M",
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
        youtubeUrl: "https://www.youtube.com/watch?v=TjZBTDzGeGg",
        durationMinutes: 8,
        description: "Using AI ethically in school and work"
      }
    ],
    tags: ["writing", "tools", "productivity"]
  },
  {
    id: "core-25",
    week: 25,
    audience: "core",
    title: "Week 25: Prompt Engineering Basics",
    summary: "Master the art of writing better prompts to get better results from AI.",
    learningGoals: [
      "Write effective AI prompts",
      "Understand prompt structure",
      "Improve AI output quality"
    ],
    videos: [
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
    id: "core-26",
    week: 26,
    audience: "core",
    title: "Week 26: AI for Video Creation",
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
        youtubeUrl: "https://www.youtube.com/watch?v=iDulhoQ2pro",
        durationMinutes: 16,
        description: "How Hollywood is embracing AI"
      }
    ],
    tags: ["video", "creative-ai", "production"]
  },
  {
    id: "core-27",
    week: 27,
    audience: "core",
    title: "Week 27: AI Coding Assistants",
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
        youtubeUrl: "https://www.youtube.com/watch?v=JN3KPFbWCy8",
        durationMinutes: 12,
        description: "Creating with AI, no code needed"
      }
    ],
    tags: ["coding", "productivity", "tools"]
  },
  {
    id: "core-28",
    week: 28,
    audience: "core",
    title: "Week 28: AI Translation & Languages",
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
        youtubeUrl: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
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
    id: "core-29",
    week: 29,
    audience: "core",
    title: "Week 29: Voice Assistants & Speech AI",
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
        youtubeUrl: "https://www.youtube.com/watch?v=KsZI5oXBC0k",
        durationMinutes: 14,
        description: "Converting speech to text with AI"
      },
      {
        title: "AI Voice Synthesis: Creating Natural Speech",
        youtubeUrl: "https://www.youtube.com/watch?v=bfmFfD2RIcg",
        durationMinutes: 10,
        description: "How AI generates human-like voices"
      }
    ],
    tags: ["voice", "speech", "assistants"]
  },
  {
    id: "core-30",
    week: 30,
    audience: "core",
    title: "Week 30: AI in Social Media",
    summary: "Understand how AI powers social media feeds, content moderation, and trends.",
    learningGoals: [
      "Understand social media algorithms",
      "Learn about content recommendation",
      "See how AI moderates content"
    ],
    videos: [
      {
        title: "How the TikTok Algorithm Really Works",
        youtubeUrl: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
        durationMinutes: 13,
        description: "Inside social media recommendation AI"
      },
      {
        title: "How AI Decides What You See Online - Vox",
        youtubeUrl: "https://www.youtube.com/watch?v=9iqn1HhFJ6c",
        durationMinutes: 10,
        description: "The algorithm behind your feed"
      },
      {
        title: "AI Content Moderation: Can Machines Police the Internet?",
        youtubeUrl: "https://www.youtube.com/watch?v=i94OvYb6noo",
        durationMinutes: 12,
        description: "How AI tries to keep platforms safe"
      }
    ],
    tags: ["social-media", "algorithms", "moderation"]
  },
  {
    id: "core-31",
    week: 31,
    audience: "core",
    title: "Week 31: AI and Jobs: What's Changing",
    summary: "Explore how AI is reshaping work and what skills matter for the future.",
    learningGoals: [
      "Understand AI's impact on work",
      "Learn what jobs are changing",
      "Identify future-proof skills"
    ],
    videos: [
      {
        title: "Skills for the AI Age - LinkedIn",
        youtubeUrl: "https://www.youtube.com/watch?v=Ok5sKLXqynQ",
        durationMinutes: 10,
        description: "Preparing for an AI-powered workplace"
      }
    ],
    tags: ["careers", "future-of-work", "skills"]
  },
  {
    id: "core-32",
    week: 32,
    audience: "core",
    title: "Week 32: AI Creativity vs Human Creativity",
    summary: "Debate and explore the relationship between AI and human creative expression.",
    learningGoals: [
      "Compare AI and human creativity",
      "Understand what makes creativity unique",
      "Explore AI as a creative tool"
    ],
    videos: [
      {
        title: "Can AI Be Creative? - Philosophy of AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=HeQX2HjkcNo",
        durationMinutes: 15,
        description: "Exploring the nature of creativity"
      }
    ],
    tags: ["creativity", "art", "philosophy"]
  },
  {
    id: "core-33",
    week: 33,
    audience: "core",
    title: "Week 33: Building with AI: No-Code Tools",
    summary: "Learn to build applications and solutions using AI-powered no-code platforms.",
    learningGoals: [
      "Use no-code AI platforms",
      "Build simple AI applications",
      "Understand low-code options"
    ],
    videos: [
      {
        title: "Build AI Apps Without Coding - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=0ALKGR0I5MA",
        durationMinutes: 18,
        description: "No-code AI development tutorial"
      },
      {
        title: "Top No-Code AI Tools in 2024",
        youtubeUrl: "https://www.youtube.com/watch?v=Z1Yd7upQsXY",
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
    id: "core-34",
    week: 34,
    audience: "core",
    title: "Week 34: AI Safety & Alignment",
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
    id: "core-35",
    week: 35,
    audience: "core",
    title: "Week 35: AI Regulation & Policy",
    summary: "Explore how governments are regulating AI and what policies are emerging.",
    learningGoals: [
      "Understand AI regulation landscape",
      "Learn about key AI policies",
      "See global approaches to AI governance"
    ],
    videos: [
      {
        title: "AI Policy: What Should Governments Do?",
        youtubeUrl: "https://www.youtube.com/watch?v=o5MutYFWsM8",
        durationMinutes: 15,
        description: "Debating the future of AI governance"
      }
    ],
    tags: ["policy", "regulation", "law"]
  },
  {
    id: "core-36",
    week: 36,
    audience: "core",
    title: "Week 36: Open Source vs Closed AI",
    summary: "Understand the debate between open source and proprietary AI systems.",
    learningGoals: [
      "Compare open and closed AI models",
      "Understand benefits of each approach",
      "See implications for access and safety"
    ],
    videos: [
      {
        title: "Meta's LLaMA vs OpenAI's GPT - The AI Debate",
        youtubeUrl: "https://www.youtube.com/watch?v=oI_X2cMHNe0",
        durationMinutes: 14,
        description: "Comparing open and closed approaches"
      }],
    tags: ["open-source", "access", "debate"]
  },
  {
    id: "core-37",
    week: 37,
    audience: "core",
    title: "Week 37: AI Accessibility & Inclusion",
    summary: "See how AI can help people with disabilities and promote inclusion.",
    learningGoals: [
      "Understand AI accessibility tools",
      "See how AI helps people with disabilities",
      "Learn about inclusive AI design"
    ],
    videos: [
      {
        title: "Seeing AI: How AI Helps the Blind",
        youtubeUrl: "https://www.youtube.com/watch?v=bqeQByqf_f8",
        durationMinutes: 6,
        description: "AI vision assistance technology"
      }],
    tags: ["accessibility", "inclusion", "assistive"]
  },
  {
    id: "core-38",
    week: 38,
    audience: "core",
    title: "Week 38: AI in Education",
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
        youtubeUrl: "https://www.youtube.com/watch?v=JMUxmLyrhSk",
        durationMinutes: 11,
        description: "How AI adapts to each student"
      }],
    tags: ["education", "learning", "tutoring"]
  },
  {
    id: "core-39",
    week: 39,
    audience: "core",
    title: "Week 39: Starting Your AI Projects",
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
      }
    ],
    tags: ["projects", "hands-on", "getting-started"]
  },
  {
    id: "core-40",
    week: 40,
    audience: "core",
    title: "Week 40: AI Communities & Resources",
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
      }
    ],
    tags: ["community", "resources", "learning"]
  },
  {
    id: "core-41",
    week: 41,
    audience: "core",
    title: "Week 41: AI Trends: What's Next",
    summary: "Look at current AI trends and what's coming in the near future.",
    learningGoals: [
      "Understand current AI trends",
      "See emerging technologies",
      "Prepare for future developments"
    ],
    videos: [
      {
        title: "AI Trends 2024: What's Coming Next",
        youtubeUrl: "https://www.youtube.com/watch?v=aQDOU3hPci0",
        durationMinutes: 15,
        description: "Predictions for AI development"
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
    id: "core-42",
    week: 42,
    audience: "core",
    title: "Week 42: Final Project Planning",
    summary: "Plan your capstone project that demonstrates everything you've learned.",
    learningGoals: [
      "Plan a comprehensive AI project",
      "Apply course knowledge",
      "Create something meaningful"
    ],
    videos: [
      
    ],
    tags: ["projects", "capstone", "planning"]
  },
  {
    id: "core-43",
    week: 43,
    audience: "core",
    title: "Week 43: Year in Review & Next Steps",
    summary: "Celebrate your learning journey and plan your continued growth in AI.",
    learningGoals: [
      "Review the year's learning",
      "Celebrate achievements",
      "Plan continued learning"
    ],
    videos: [
      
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
      }
    ],
    tags: ["ai-art", "introduction", "tools"]
  },
  {
    id: "student-2",
    week: 2,
    audience: "student",
    title: "Week 2: Digital Illustration with AI",
    summary: "Use AI to enhance and create digital illustrations and concept art.",
    learningGoals: [
      "Create concept art with AI",
      "Blend AI and hand-drawn elements",
      "Develop an illustration workflow"
    ],
    videos: [
      {
        title: "Digital Art Fundamentals for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=iwRa5qTnr8o",
        durationMinutes: 15,
        description: "Hybrid art techniques"
      }],
    tags: ["illustration", "concept-art", "workflow"]
  },
  {
    id: "student-3",
    week: 3,
    audience: "student",
    title: "Week 3: Character Design with AI",
    summary: "Learn to create compelling characters using AI tools and techniques.",
    learningGoals: [
      "Design original characters",
      "Maintain character consistency",
      "Create character sheets"
    ],
    videos: [
      {
        title: "Character Design Basics Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=gI62rHNtg2w",
        durationMinutes: 15,
        description: "Complete character design process"
      }],
    tags: ["character-design", "consistency", "art"]
  },
  {
    id: "student-4",
    week: 4,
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
        title: "AI Video Generation Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=HK6y8DAPN_0",
        durationMinutes: 10,
        description: "Creating video from text"
      }
    ],
    tags: ["video", "ai-tools", "introduction"]
  },
  {
    id: "student-5",
    week: 4,
    audience: "student",
    title: "Week 6: AI Video Editing Basics",
    summary: "Learn to use AI tools for faster, more creative video editing.",
    learningGoals: [
      "Use AI editing assistants",
      "Automate repetitive editing tasks",
      "Enhance footage with AI"
    ],
    videos: [
      {
        title: "Video Editing for Beginners - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=w0Of5xjRWjI",
        durationMinutes: 20,
        description: "Learn video editing fundamentals"
      }
    ],
    tags: ["video-editing", "ai-tools", "production"]
  },
  {
    id: "student-6",
    week: 5,
    audience: "student",
    title: "Week 7: Storytelling and AI",
    summary: "Use AI to develop stories, scripts, and narrative structures.",
    learningGoals: [
      "Brainstorm stories with AI",
      "Develop plot structures",
      "Create compelling narratives"
    ],
    videos: [
      {
        title: "AI Story Development - From Idea to Script",
        youtubeUrl: "https://www.youtube.com/watch?v=viZrOnJclY0",
        durationMinutes: 16,
        description: "Story development with AI"
      }],
    tags: ["storytelling", "writing", "narrative"]
  },
  {
    id: "student-7",
    week: 5,
    audience: "student",
    title: "Week 7: Screenwriting with AI Assistance",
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
        youtubeUrl: "https://www.youtube.com/watch?v=8nt3edWLgIg",
        durationMinutes: 12,
        description: "AI-assisted dialogue writing"
      }],
    tags: ["screenwriting", "dialogue", "film"]
  },
  {
    id: "student-8",
    week: 5,
    audience: "student",
    title: "Week 7: Storyboarding with AI",
    summary: "Create visual storyboards using AI image generation.",
    learningGoals: [
      "Understand storyboard basics",
      "Generate storyboard frames with AI",
      "Plan visual sequences"
    ],
    videos: [
      {
        title: "How to Storyboard for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=RQsvhq28sOI",
        durationMinutes: 12,
        description: "Storyboarding basics explained"
      }
    ],
    tags: ["storyboarding", "pre-production", "visual-planning"]
  },
  {
    id: "student-9",
    week: 6,
    audience: "student",
    title: "Week 8: AI Music and Sound Design",
    summary: "Explore AI tools for creating music and sound effects.",
    learningGoals: [
      "Generate music with AI",
      "Create sound effects",
      "Understand audio AI tools"
    ],
    videos: [
      {
        title: "AI Music Generation Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=SGUCcjHTmGY",
        durationMinutes: 15,
        description: "How AI creates music"
      }
    ],
    tags: ["music", "sound-design", "audio"]
  },
  {
    id: "student-10",
    week: 7,
    audience: "student",
    title: "Week 9: Voice and Dialogue with AI",
    summary: "Use AI for voice generation, dubbing, and dialogue enhancement.",
    learningGoals: [
      "Generate AI voices",
      "Create character voices",
      "Enhance audio recordings"
    ],
    videos: [
      {
        title: "AI Voice Generation - Complete Tutorial",
        youtubeUrl: "https://www.youtube.com/watch?v=0sR1rU3gLzQ",
        durationMinutes: 18,
        description: "Create AI voices for your projects"
      }
    ],
    tags: ["voice", "dialogue", "audio"]
  },
  {
    id: "student-11",
    week: 8,
    audience: "student",
    title: "Week 10: Animation Fundamentals with AI",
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
      }],
    tags: ["animation", "fundamentals", "motion"]
  },
  {
    id: "student-12",
    week: 9,
    audience: "student",
    title: "Week 11: Image-to-Video Techniques",
    summary: "Transform static images into dynamic video content with AI.",
    learningGoals: [
      "Animate still images",
      "Create motion from static art",
      "Build video sequences from images"
    ],
    videos: [
      {
        title: "Animate Your Art with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=8NfZsHzF-9c",
        durationMinutes: 14,
        description: "Turn images into video"
      }
    ],
    tags: ["image-to-video", "animation", "motion"]
  },
  {
    id: "student-13",
    week: 10,
    audience: "student",
    title: "Week 12: VFX and Visual Effects with AI",
    summary: "Learn to create visual effects using AI-powered tools.",
    learningGoals: [
      "Understand VFX basics",
      "Use AI for effect creation",
      "Composite effects into footage"
    ],
    videos: [
      {
        title: "VFX Basics for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=tq_KOmXyVDo",
        durationMinutes: 16,
        description: "Visual effects fundamentals"
      }
    ],
    tags: ["vfx", "effects", "compositing"]
  },
  {
    id: "student-14",
    week: 11,
    audience: "student",
    title: "Week 13: Color Grading and Look Development",
    summary: "Create stunning visual styles with AI-assisted color grading.",
    learningGoals: [
      "Understand color theory",
      "Use AI color tools",
      "Develop consistent visual styles"
    ],
    videos: [
      {
        title: "Color Grading for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=mCV0n4jYfOI",
        durationMinutes: 15,
        description: "Understand color grading basics"
      }
    ],
    tags: ["color-grading", "visual-style", "post-production"]
  },
  {
    id: "student-15",
    week: 11,
    audience: "student",
    title: "Week 13: Typography and Title Design",
    summary: "Create compelling titles and text graphics with AI assistance.",
    learningGoals: [
      "Design effective titles",
      "Use AI for typography",
      "Create motion graphics"
    ],
    videos: [
      {
        title: "Typography Design Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=QrNi9FmdlxY",
        durationMinutes: 12,
        description: "Typography fundamentals for film"
      }
    ],
    tags: ["typography", "titles", "motion-graphics"]
  },
  {
    id: "student-16",
    week: 12,
    audience: "student",
    title: "Week 14: Documentary Storytelling with AI",
    summary: "Use AI tools to enhance documentary filmmaking.",
    learningGoals: [
      "Plan documentary structure",
      "Use AI for research and organization",
      "Enhance archival footage"
    ],
    videos: [
      {
        title: "Documentary Filmmaking for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=fkn28qjSgLU",
        durationMinutes: 18,
        description: "Documentary storytelling techniques"
      }
    ],
    tags: ["documentary", "research", "archival"]
  },
  {
    id: "student-17",
    week: 13,
    audience: "student",
    title: "Week 15: Social Media Content Creation",
    summary: "Create engaging short-form content for social platforms using AI.",
    learningGoals: [
      "Understand platform requirements",
      "Create viral-worthy content",
      "Use AI for content optimization"
    ],
    videos: [
      {
        title: "Creating Content for Social Media",
        youtubeUrl: "https://www.youtube.com/watch?v=bfAzi6D5FpM",
        durationMinutes: 14,
        description: "Short-form video creation"
      }
    ],
    tags: ["social-media", "short-form", "content"]
  },
  {
    id: "student-18",
    week: 14,
    audience: "student",
    title: "Week 16: Music Videos and Visualizers",
    summary: "Create compelling music videos and audio visualizations.",
    learningGoals: [
      "Plan music video concepts",
      "Create audio-reactive visuals",
      "Sync video to music"
    ],
    videos: [
      {
        title: "How to Make a Music Video",
        youtubeUrl: "https://www.youtube.com/watch?v=NRfsbmqg4lM",
        durationMinutes: 15,
        description: "Music video production basics"
      }
    ],
    tags: ["music-video", "visualizers", "audio-visual"]
  },
  {
    id: "student-19",
    week: 15,
    audience: "student",
    title: "Week 17: Game Art and Asset Creation",
    summary: "Create game-ready art and assets using AI tools.",
    learningGoals: [
      "Design game assets with AI",
      "Create consistent game art",
      "Understand game art requirements"
    ],
    videos: [
      {
        title: "Game Art Design for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=S6WDaLb3AeE",
        durationMinutes: 16,
        description: "Creating game art assets"
      }
    ],
    tags: ["game-art", "assets", "game-dev"]
  },
  {
    id: "student-20",
    week: 16,
    audience: "student",
    title: "Week 18: Photo Manipulation and Compositing",
    summary: "Master advanced photo editing techniques with AI assistance.",
    learningGoals: [
      "Create convincing composites",
      "Use AI for photo editing",
      "Master blending techniques"
    ],
    videos: [
      {
        title: "Photo Compositing Tutorial",
        youtubeUrl: "https://www.youtube.com/watch?v=0yHF-PH1N4Y",
        durationMinutes: 18,
        description: "Combining images creatively"
      }
    ],
    tags: ["photo-editing", "compositing", "manipulation"]
  },
  {
    id: "student-21",
    week: 17,
    audience: "student",
    title: "Week 19: 3D Visualization with AI",
    summary: "Explore AI tools for 3D modeling and visualization.",
    learningGoals: [
      "Understand AI 3D tools",
      "Create 3D from 2D images",
      "Visualize 3D concepts"
    ],
    videos: [
      {
        title: "3D Design for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=TPrnSACiTJ4",
        durationMinutes: 20,
        description: "Introduction to 3D visualization"
      }
    ],
    tags: ["3d", "visualization", "modeling"]
  },
  {
    id: "student-22",
    week: 18,
    audience: "student",
    title: "Week 20: Poster and Cover Design",
    summary: "Create compelling posters and cover art for your projects.",
    learningGoals: [
      "Design effective posters",
      "Use AI for layout and composition",
      "Create marketing materials"
    ],
    videos: [
      {
        title: "Poster Design Tutorial",
        youtubeUrl: "https://www.youtube.com/watch?v=LMtF-LXCE_g",
        durationMinutes: 14,
        description: "Creating compelling posters"
      }
    ],
    tags: ["poster-design", "marketing", "covers"]
  },
  {
    id: "student-23",
    week: 19,
    audience: "student",
    title: "Week 21: Fashion and Costume Design",
    summary: "Use AI to design costumes and fashion for productions.",
    learningGoals: [
      "Design costumes with AI",
      "Visualize fashion concepts",
      "Create costume references"
    ],
    videos: [
      {
        title: "Costume Design Fundamentals",
        youtubeUrl: "https://www.youtube.com/watch?v=I6N7W2DdWPk",
        durationMinutes: 15,
        description: "Designing costumes for film"
      }
    ],
    tags: ["fashion", "costume-design", "character"]
  },
  {
    id: "student-24",
    week: 19,
    audience: "student",
    title: "Week 21: Midpoint Portfolio Review",
    summary: "Review your creative work and build your portfolio.",
    learningGoals: [
      "Curate your best work",
      "Present your projects effectively",
      "Get feedback on your progress"
    ],
    videos: [
      {
        title: "Building a Creative Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=1Z6VFi26g-c",
        durationMinutes: 12,
        description: "Portfolio best practices"
      }
    ],
    tags: ["portfolio", "review", "presentation"]
  },
  {
    id: "student-25",
    week: 20,
    audience: "student",
    title: "Week 22: Advanced Prompt Engineering for Art",
    summary: "Master advanced techniques for controlling AI art output.",
    learningGoals: [
      "Use advanced prompt techniques",
      "Control specific art elements",
      "Achieve consistent results"
    ],
    videos: [
      {
        title: "Advanced Prompt Engineering",
        youtubeUrl: "https://www.youtube.com/watch?v=T9aRN5JkmL8",
        durationMinutes: 18,
        description: "Master AI art prompts"
      }
    ],
    tags: ["advanced-prompts", "techniques", "control"]
  },
  {
    id: "student-26",
    week: 21,
    audience: "student",
    title: "Week 23: AI Photography Enhancement",
    summary: "Enhance and transform photographs using AI tools.",
    learningGoals: [
      "Restore old photographs",
      "Enhance photo quality",
      "Transform images creatively"
    ],
    videos: [
      {
        title: "AI Photo Enhancement Tutorial",
        youtubeUrl: "https://www.youtube.com/watch?v=d4EgbgTm0Bg",
        durationMinutes: 14,
        description: "Enhance photos with AI"
      }
    ],
    tags: ["photography", "enhancement", "restoration"]
  },
  {
    id: "student-27",
    week: 22,
    audience: "student",
    title: "Week 24: Collaborative AI Workflows",
    summary: "Learn to work with others using AI creative tools.",
    learningGoals: [
      "Share AI assets effectively",
      "Collaborate on AI projects",
      "Manage creative workflows"
    ],
    videos: [
      {
        title: "Creative Collaboration Tips",
        youtubeUrl: "https://www.youtube.com/watch?v=GJyLwwNR8bo",
        durationMinutes: 12,
        description: "Working with creative teams"
      }
    ],
    tags: ["collaboration", "workflow", "teamwork"]
  },
  {
    id: "student-28",
    week: 23,
    audience: "student",
    title: "Week 25: Experimental and Abstract Art",
    summary: "Push boundaries with experimental AI art techniques.",
    learningGoals: [
      "Create abstract AI art",
      "Experiment with unconventional techniques",
      "Develop unique artistic styles"
    ],
    videos: [
      {
        title: "Abstract Art for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=7bNheU2TaPM",
        durationMinutes: 12,
        description: "Creating abstract artwork"
      }
    ],
    tags: ["experimental", "abstract", "style"]
  },
  {
    id: "student-29",
    week: 24,
    audience: "student",
    title: "Week 26: Comic and Graphic Novel Creation",
    summary: "Create comics and graphic novels using AI assistance.",
    learningGoals: [
      "Design comic layouts",
      "Create consistent comic art",
      "Tell visual stories"
    ],
    videos: [
      {
        title: "Comic Art Tutorial for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=bnMCHx6xFTE",
        durationMinutes: 16,
        description: "Creating comic book art"
      }
    ],
    tags: ["comics", "graphic-novel", "sequential-art"]
  },
  {
    id: "student-30",
    week: 25,
    audience: "student",
    title: "Week 27: AI for Live Performance",
    summary: "Use AI visuals for live events and performances.",
    learningGoals: [
      "Create live visual content",
      "Use AI for real-time visuals",
      "Design performance experiences"
    ],
    videos: [
      {
        title: "Live Visuals for Events",
        youtubeUrl: "https://www.youtube.com/watch?v=2Z7XMwYrb7Y",
        durationMinutes: 14,
        description: "Creating live visual performances"
      }
    ],
    tags: ["live-performance", "events", "real-time"]
  },
  {
    id: "student-31",
    week: 26,
    audience: "student",
    title: "Week 28: Product and Commercial Art",
    summary: "Create commercial artwork and product visuals with AI.",
    learningGoals: [
      "Create product mockups",
      "Design commercial artwork",
      "Meet client requirements"
    ],
    videos: [
      {
        title: "Commercial Art and Branding",
        youtubeUrl: "https://www.youtube.com/watch?v=pXpqMvmPWQo",
        durationMinutes: 15,
        description: "Creating commercial artwork"
      }
    ],
    tags: ["commercial", "product", "branding"]
  },
  {
    id: "student-32",
    week: 27,
    audience: "student",
    title: "Week 29: Architecture and Interior Visualization",
    summary: "Visualize spaces and architecture using AI tools.",
    learningGoals: [
      "Create architectural visualizations",
      "Design interior spaces",
      "Present spatial concepts"
    ],
    videos: [
      {
        title: "Architectural Visualization Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=qRH_h6rYwm4",
        durationMinutes: 18,
        description: "Visualizing spaces and interiors"
      }
    ],
    tags: ["architecture", "interior", "visualization"]
  },
  {
    id: "student-33",
    week: 28,
    audience: "student",
    title: "Week 30: Sci-Fi and Fantasy Art",
    summary: "Create stunning science fiction and fantasy artwork.",
    learningGoals: [
      "Design sci-fi concepts",
      "Create fantasy worlds",
      "Build genre-specific aesthetics"
    ],
    videos: [
      {
        title: "Fantasy Art Creation Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=9pTN1g1VLxA",
        durationMinutes: 20,
        description: "Creating sci-fi and fantasy artwork"
      }
    ],
    tags: ["sci-fi", "fantasy", "genre-art"]
  },
  {
    id: "student-34",
    week: 29,
    audience: "student",
    title: "Week 31: Horror and Dark Art",
    summary: "Explore AI tools for creating horror and atmospheric dark art.",
    learningGoals: [
      "Create atmospheric horror art",
      "Design dark and moody visuals",
      "Build tension through imagery"
    ],
    videos: [
      {
        title: "Creating Dark and Moody Art",
        youtubeUrl: "https://www.youtube.com/watch?v=IiQEsL2fYfI",
        durationMinutes: 15,
        description: "Atmospheric horror art techniques"
      }
    ],
    tags: ["horror", "dark-art", "atmosphere"]
  },
  {
    id: "student-35",
    week: 30,
    audience: "student",
    title: "Week 32: Children's Book Illustration",
    summary: "Create charming illustrations for children's content.",
    learningGoals: [
      "Design for young audiences",
      "Create consistent character styles",
      "Illustrate children's stories"
    ],
    videos: [
      {
        title: "Children's Book Illustration Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=h3Tx-7bh2YI",
        durationMinutes: 16,
        description: "Illustrating for young audiences"
      }
    ],
    tags: ["childrens-books", "illustration", "storytelling"]
  },
  {
    id: "student-36",
    week: 31,
    audience: "student",
    title: "Week 33: Editorial and Publication Design",
    summary: "Create artwork for magazines, books, and publications.",
    learningGoals: [
      "Design editorial illustrations",
      "Create publication-ready artwork",
      "Work with text and image"
    ],
    videos: [
      {
        title: "Editorial Illustration Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=VfK4MCfCjOM",
        durationMinutes: 14,
        description: "Creating editorial artwork"
      }
    ],
    tags: ["editorial", "publication", "magazine"]
  },
  {
    id: "student-37",
    week: 32,
    audience: "student",
    title: "Week 34: AI Art Ethics and Attribution",
    summary: "Navigate the ethical landscape of AI art creation.",
    learningGoals: [
      "Understand AI art ethics",
      "Properly attribute AI work",
      "Navigate copyright concerns"
    ],
    videos: [
      {
        title: "Ethics of AI Art - What You Need to Know",
        youtubeUrl: "https://www.youtube.com/watch?v=aXdU7AYj2cI",
        durationMinutes: 18,
        description: "Understanding AI art ethics"
      }
    ],
    tags: ["ethics", "copyright", "attribution"]
  },
  {
    id: "student-38",
    week: 33,
    audience: "student",
    title: "Week 35: Building a Creative Business",
    summary: "Learn to monetize your AI art skills and build a creative career.",
    learningGoals: [
      "Monetize creative skills",
      "Find clients and opportunities",
      "Build a sustainable practice"
    ],
    videos: [
      {
        title: "Starting a Creative Business",
        youtubeUrl: "https://www.youtube.com/watch?v=vBGPlGz9H8s",
        durationMinutes: 16,
        description: "Monetizing creative skills"
      }
    ],
    tags: ["business", "career", "monetization"]
  },
  {
    id: "student-39",
    week: 34,
    audience: "student",
    title: "Week 36: Short Film Pre-Production",
    summary: "Plan and prepare for your short film project.",
    learningGoals: [
      "Develop a short film concept",
      "Create pre-production materials",
      "Plan your production"
    ],
    videos: [
      {
        title: "Pre-Production Basics for Filmmakers",
        youtubeUrl: "https://www.youtube.com/watch?v=9s7fIFMYjD8",
        durationMinutes: 15,
        description: "Planning your film project"
      }
    ],
    tags: ["short-film", "pre-production", "planning"]
  },
  {
    id: "student-40",
    week: 35,
    audience: "student",
    title: "Week 37: Production and Filming",
    summary: "Execute your film production with AI assistance.",
    learningGoals: [
      "Manage film production",
      "Use AI during production",
      "Solve production challenges"
    ],
    videos: [
      {
        title: "Film Production Tips for Beginners",
        youtubeUrl: "https://www.youtube.com/watch?v=9UbvJKu3MR4",
        durationMinutes: 14,
        description: "On-set filmmaking basics"
      }
    ],
    tags: ["production", "filming", "execution"]
  },
  {
    id: "student-41",
    week: 36,
    audience: "student",
    title: "Week 38: Post-Production Workflow",
    summary: "Complete your film in post-production with AI tools.",
    learningGoals: [
      "Edit your film effectively",
      "Add post-production effects",
      "Polish your final product"
    ],
    videos: [
      {
        title: "Post-Production Workflow Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=CnoC0ZJl3Ko",
        durationMinutes: 18,
        description: "Finishing your film"
      }
    ],
    tags: ["post-production", "editing", "finishing"]
  },
  {
    id: "student-42",
    week: 36,
    audience: "student",
    title: "Week 38: Film Festival Submission",
    summary: "Prepare and submit your work to film festivals.",
    learningGoals: [
      "Understand festival landscape",
      "Prepare submission materials",
      "Market your film"
    ],
    videos: [
      {
        title: "Film Festival Submission Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=E8aYCrQlhOU",
        durationMinutes: 12,
        description: "Getting into film festivals"
      }
    ],
    tags: ["festivals", "submission", "marketing"]
  },
  {
    id: "student-43",
    week: 37,
    audience: "student",
    title: "Week 39: Online Distribution and Platforms",
    summary: "Share your work online and build an audience.",
    learningGoals: [
      "Choose distribution platforms",
      "Optimize for online audiences",
      "Build viewership"
    ],
    videos: [
      {
        title: "Distributing Your Film Online",
        youtubeUrl: "https://www.youtube.com/watch?v=K0mT3I9Bhpk",
        durationMinutes: 14,
        description: "Online distribution strategies"
      }
    ],
    tags: ["distribution", "online", "audience"]
  },
  {
    id: "student-44",
    week: 37,
    audience: "student",
    title: "Week 39: Critique and Feedback",
    summary: "Learn to give and receive constructive creative feedback.",
    learningGoals: [
      "Give constructive criticism",
      "Receive feedback gracefully",
      "Improve through critique"
    ],
    videos: [
      {
        title: "How to Give and Receive Creative Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=FhGsn0mKvlE",
        durationMinutes: 10,
        description: "Constructive criticism techniques"
      }
    ],
    tags: ["critique", "feedback", "improvement"]
  },
  {
    id: "student-45",
    week: 38,
    audience: "student",
    title: "Week 40: Trends in AI Art and Film",
    summary: "Stay current with emerging trends in AI creative tools.",
    learningGoals: [
      "Track AI art trends",
      "Anticipate future developments",
      "Stay ahead of the curve"
    ],
    videos: [
      {
        title: "The Future of AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=SVcsDDABEkM",
        durationMinutes: 16,
        description: "Emerging trends in AI creativity"
      }
    ],
    tags: ["trends", "future", "innovation"]
  },
  {
    id: "student-46",
    week: 39,
    audience: "student",
    title: "Week 41: Professional Portfolio Development",
    summary: "Build a professional portfolio that showcases your best work.",
    learningGoals: [
      "Create a professional portfolio",
      "Present work effectively",
      "Prepare for opportunities"
    ],
    videos: [
      {
        title: "Building a Professional Art Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=G2ekOvnvmzI",
        durationMinutes: 18,
        description: "Creating a standout portfolio"
      }
    ],
    tags: ["portfolio", "professional", "career"]
  },
  {
    id: "student-47",
    week: 40,
    audience: "student",
    title: "Week 42: Capstone Project Planning",
    summary: "Plan your final capstone creative project.",
    learningGoals: [
      "Define your capstone vision",
      "Create a project plan",
      "Set realistic goals"
    ],
    videos: [
      {
        title: "Planning Your Creative Project",
        youtubeUrl: "https://www.youtube.com/watch?v=ArxlGGRBYT8",
        durationMinutes: 12,
        description: "Project planning essentials"
      }
    ],
    tags: ["capstone", "planning", "project"]
  },
  {
    id: "student-48",
    week: 40,
    audience: "student",
    title: "Week 42: Capstone Project Execution",
    summary: "Execute and complete your capstone project.",
    learningGoals: [
      "Execute your vision",
      "Overcome obstacles",
      "Complete your project"
    ],
    videos: [
      {
        title: "Completing Your Creative Project",
        youtubeUrl: "https://www.youtube.com/watch?v=PQd8_CMa9rM",
        durationMinutes: 14,
        description: "Executing your vision"
      }
    ],
    tags: ["capstone", "execution", "completion"]
  },
  {
    id: "student-49",
    week: 40,
    audience: "student",
    title: "Week 42: Capstone Presentation",
    summary: "Present your capstone project and receive feedback.",
    learningGoals: [
      "Present your work effectively",
      "Handle questions and feedback",
      "Celebrate your achievement"
    ],
    videos: [
      {
        title: "How to Present Creative Work",
        youtubeUrl: "https://www.youtube.com/watch?v=Iwpi1Lm6dFo",
        durationMinutes: 15,
        description: "Presenting your portfolio"
      }
    ],
    tags: ["presentation", "capstone", "showcase"]
  },
  {
    id: "student-50",
    week: 41,
    audience: "student",
    title: "Week 43: Your Creative Future",
    summary: "Reflect on your journey and plan your creative future.",
    learningGoals: [
      "Reflect on your growth",
      "Plan continued development",
      "Set future creative goals"
    ],
    videos: [
      {
        title: "Building Your Creative Career",
        youtubeUrl: "https://www.youtube.com/watch?v=bA7Sx3WEBIo",
        durationMinutes: 18,
        description: "Planning your creative future"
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
      
    ],
    tags: ["tools", "efficiency", "personalization"]
  },
  {
    id: "teacher-7",
    week: 6,
    audience: "teacher",
    title: "Week 6: Assessing AI-Assisted Work",
    summary: "Develop strategies for assessing student work in an AI-enabled world.",
    learningGoals: [
      "Design AI-aware assessments",
      "Evaluate authentic learning",
      "Update grading approaches"
    ],
    videos: [
      
    ],
    tags: ["assessment", "grading", "evaluation"]
  },
  {
    id: "teacher-8",
    week: 7,
    audience: "teacher",
    title: "Week 7: Teaching AI Writing Tools",
    summary: "Guide students in using AI writing tools responsibly and effectively.",
    learningGoals: [
      "Teach appropriate AI writing use",
      "Set clear boundaries",
      "Develop student voice"
    ],
    videos: [
      
    ],
    tags: ["writing", "voice", "boundaries"]
  },
  {
    id: "teacher-9",
    week: 7,
    audience: "teacher",
    title: "Week 7: AI Bias in the Classroom",
    summary: "Teach students to recognize and address AI bias.",
    learningGoals: [
      "Explain AI bias clearly",
      "Demonstrate bias examples",
      "Empower critical evaluation"
    ],
    videos: [
      
    ],
    tags: ["bias", "fairness", "critical-thinking"]
  },
  {
    id: "teacher-10",
    week: 7,
    audience: "teacher",
    title: "Week 7: Privacy Education",
    summary: "Teach students about privacy concerns with AI systems.",
    learningGoals: [
      "Explain AI privacy issues",
      "Protect student data",
      "Build privacy awareness"
    ],
    videos: [
      
    ],
    tags: ["privacy", "data", "safety"]
  },
  {
    id: "teacher-11",
    week: 8,
    audience: "teacher",
    title: "Week 8: Differentiated AI Instruction",
    summary: "Adapt AI curriculum for diverse learning needs and abilities.",
    learningGoals: [
      "Differentiate AI content",
      "Support varied learners",
      "Create inclusive lessons"
    ],
    videos: [
      
    ],
    tags: ["differentiation", "inclusion", "support"]
  },
  {
    id: "teacher-12",
    week: 9,
    audience: "teacher",
    title: "Week 9: Project-Based AI Learning",
    summary: "Design and implement project-based AI learning experiences.",
    learningGoals: [
      "Design AI projects",
      "Guide student inquiry",
      "Assess project work"
    ],
    videos: [
      
    ],
    tags: ["pbl", "projects", "inquiry"]
  },
  {
    id: "teacher-13",
    week: 10,
    audience: "teacher",
    title: "Week 10: AI Across the Curriculum",
    summary: "Integrate AI concepts into various subject areas.",
    learningGoals: [
      "Connect AI to other subjects",
      "Create cross-curricular lessons",
      "Show AI relevance everywhere"
    ],
    videos: [
      
    ],
    tags: ["cross-curricular", "integration", "relevance"]
  },
  {
    id: "teacher-14",
    week: 11,
    audience: "teacher",
    title: "Week 11: Midpoint Teaching Review",
    summary: "Reflect on your AI teaching practice and adjust strategies.",
    learningGoals: [
      "Assess teaching effectiveness",
      "Gather student feedback",
      "Adjust approaches"
    ],
    videos: [
      
    ],
    tags: ["reflection", "feedback", "improvement"]
  },
  {
    id: "teacher-15",
    week: 12,
    audience: "teacher",
    title: "Week 12: Teaching Critical AI Literacy",
    summary: "Develop students' ability to critically evaluate AI systems and claims.",
    learningGoals: [
      "Build critical AI literacy",
      "Evaluate AI claims",
      "Question AI assumptions"
    ],
    videos: [
      
    ],
    tags: ["literacy", "critical-thinking", "evaluation"]
  },
  {
    id: "teacher-16",
    week: 13,
    audience: "teacher",
    title: "Week 13: AI and Creativity in Education",
    summary: "Balance AI assistance with fostering student creativity.",
    learningGoals: [
      "Foster creativity alongside AI",
      "Prevent creative dependency",
      "Celebrate original thinking"
    ],
    videos: [
      
    ],
    tags: ["creativity", "originality", "balance"]
  },
  {
    id: "teacher-17",
    week: 13,
    audience: "teacher",
    title: "Week 13: Managing AI in Group Work",
    summary: "Guide collaborative projects involving AI tools.",
    learningGoals: [
      "Manage AI in group work",
      "Ensure equitable participation",
      "Assess collaborative AI use"
    ],
    videos: [
      
    ],
    tags: ["collaboration", "group-work", "equity"]
  },
  {
    id: "teacher-18",
    week: 14,
    audience: "teacher",
    title: "Week 14: Teaching AI Safety",
    summary: "Educate students about AI safety and responsible development.",
    learningGoals: [
      "Explain AI safety concepts",
      "Discuss responsible development",
      "Build safety awareness"
    ],
    videos: [
      
    ],
    tags: ["safety", "responsibility", "awareness"]
  },
  {
    id: "teacher-19",
    week: 15,
    audience: "teacher",
    title: "Week 15: AI Career Guidance",
    summary: "Help students explore AI-related career opportunities.",
    learningGoals: [
      "Present AI career paths",
      "Connect skills to opportunities",
      "Inspire future possibilities"
    ],
    videos: [
      
    ],
    tags: ["careers", "guidance", "futures"]
  },
  {
    id: "teacher-20",
    week: 16,
    audience: "teacher",
    title: "Week 16: Parent Communication About AI",
    summary: "Communicate effectively with parents about AI in education.",
    learningGoals: [
      "Explain AI to parents",
      "Address parent concerns",
      "Build home-school partnership"
    ],
    videos: [
      
    ],
    tags: ["parents", "communication", "partnership"]
  },
  {
    id: "teacher-21",
    week: 17,
    audience: "teacher",
    title: "Week 17: AI and Special Education",
    summary: "Leverage AI tools to support students with special needs.",
    learningGoals: [
      "Use AI for special education",
      "Adapt AI for accessibility",
      "Support diverse learners"
    ],
    videos: [
      
    ],
    tags: ["special-education", "accessibility", "inclusion"]
  },
  {
    id: "teacher-22",
    week: 18,
    audience: "teacher",
    title: "Week 18: Digital Citizenship and AI",
    summary: "Integrate AI responsibility into digital citizenship education.",
    learningGoals: [
      "Connect AI to digital citizenship",
      "Build responsible tech habits",
      "Develop AI citizens"
    ],
    videos: [
      
    ],
    tags: ["citizenship", "responsibility", "habits"]
  },
  {
    id: "teacher-23",
    week: 19,
    audience: "teacher",
    title: "Week 19: AI Discussion Facilitation",
    summary: "Facilitate productive classroom discussions about AI topics.",
    learningGoals: [
      "Lead AI discussions",
      "Handle controversial topics",
      "Encourage diverse perspectives"
    ],
    videos: [
      
    ],
    tags: ["discussion", "facilitation", "perspectives"]
  },
  {
    id: "teacher-24",
    week: 20,
    audience: "teacher",
    title: "Week 20: AI and Student Mental Health",
    summary: "Understand and address AI's impact on student wellbeing.",
    learningGoals: [
      "Recognize AI wellbeing impacts",
      "Support student mental health",
      "Promote healthy AI relationships"
    ],
    videos: [
      
    ],
    tags: ["wellbeing", "mental-health", "support"]
  },
  {
    id: "teacher-25",
    week: 21,
    audience: "teacher",
    title: "Week 21: AI Misinformation Education",
    summary: "Teach students to recognize and combat AI-generated misinformation.",
    learningGoals: [
      "Identify AI misinformation",
      "Teach verification skills",
      "Build media literacy"
    ],
    videos: [
      
    ],
    tags: ["misinformation", "verification", "literacy"]
  },
  {
    id: "teacher-26",
    week: 21,
    audience: "teacher",
    title: "Week 21: Midpoint: Refining Your Practice",
    summary: "Take stock of your AI teaching journey and refine your approach.",
    learningGoals: [
      "Evaluate your progress",
      "Identify growth areas",
      "Plan improvements"
    ],
    videos: [
      
    ],
    tags: ["reflection", "improvement", "planning"]
  },
  {
    id: "teacher-27",
    week: 22,
    audience: "teacher",
    title: "Week 22: AI Research Literacy",
    summary: "Help students understand and evaluate AI research.",
    learningGoals: [
      "Read AI research simply",
      "Evaluate research claims",
      "Understand research process"
    ],
    videos: [
      
    ],
    tags: ["research", "literacy", "evaluation"]
  },
  {
    id: "teacher-28",
    week: 23,
    audience: "teacher",
    title: "Week 23: AI and Academic Subjects",
    summary: "Apply AI concepts specifically to core academic subjects.",
    learningGoals: [
      "Connect AI to academics",
      "Enhance subject learning",
      "Show real-world relevance"
    ],
    videos: [
      
    ],
    tags: ["academics", "subjects", "integration"]
  },
  {
    id: "teacher-29",
    week: 24,
    audience: "teacher",
    title: "Week 24: Building AI Learning Communities",
    summary: "Create collaborative learning communities around AI education.",
    learningGoals: [
      "Build learning communities",
      "Connect with other educators",
      "Share resources and ideas"
    ],
    videos: [
      
    ],
    tags: ["community", "collaboration", "networking"]
  },
  {
    id: "teacher-30",
    week: 25,
    audience: "teacher",
    title: "Week 25: AI Curriculum Development",
    summary: "Develop and refine AI curriculum for your context.",
    learningGoals: [
      "Design AI curriculum",
      "Adapt to local needs",
      "Align with standards"
    ],
    videos: [
      
    ],
    tags: ["curriculum", "design", "standards"]
  },
  {
    id: "teacher-31",
    week: 26,
    audience: "teacher",
    title: "Week 26: AI Tools Evaluation",
    summary: "Systematically evaluate AI tools for classroom use.",
    learningGoals: [
      "Evaluate AI tools",
      "Assess educational value",
      "Make informed choices"
    ],
    videos: [
      
    ],
    tags: ["tools", "evaluation", "selection"]
  },
  {
    id: "teacher-32",
    week: 27,
    audience: "teacher",
    title: "Week 27: Student AI Projects",
    summary: "Guide students through substantial AI projects.",
    learningGoals: [
      "Support student projects",
      "Provide effective feedback",
      "Celebrate achievements"
    ],
    videos: [
      
    ],
    tags: ["projects", "feedback", "showcase"]
  },
  {
    id: "teacher-33",
    week: 28,
    audience: "teacher",
    title: "Week 28: AI and Social-Emotional Learning",
    summary: "Connect AI education with social-emotional learning.",
    learningGoals: [
      "Integrate SEL with AI",
      "Build empathy around AI",
      "Develop emotional intelligence"
    ],
    videos: [
      
    ],
    tags: ["sel", "empathy", "emotional-intelligence"]
  },
  {
    id: "teacher-34",
    week: 29,
    audience: "teacher",
    title: "Week 29: Global Perspectives on AI",
    summary: "Incorporate global perspectives on AI development and use.",
    learningGoals: [
      "Present global AI views",
      "Compare cultural approaches",
      "Build global awareness"
    ],
    videos: [
      
    ],
    tags: ["global", "culture", "perspectives"]
  },
  {
    id: "teacher-35",
    week: 30,
    audience: "teacher",
    title: "Week 30: AI and Environmental Education",
    summary: "Connect AI education with environmental awareness.",
    learningGoals: [
      "Discuss AI environmental impact",
      "Explore AI for sustainability",
      "Build environmental awareness"
    ],
    videos: [
      
    ],
    tags: ["environment", "sustainability", "climate"]
  },
  {
    id: "teacher-36",
    week: 31,
    audience: "teacher",
    title: "Week 31: AI History for Students",
    summary: "Teach the history and evolution of artificial intelligence.",
    learningGoals: [
      "Present AI history engagingly",
      "Connect past to present",
      "Learn from AI's evolution"
    ],
    videos: [
      
    ],
    tags: ["history", "evolution", "pioneers"]
  },
  {
    id: "teacher-37",
    week: 32,
    audience: "teacher",
    title: "Week 32: AI Debates and Discussions",
    summary: "Organize structured debates about AI topics.",
    learningGoals: [
      "Structure AI debates",
      "Develop argumentation skills",
      "Explore multiple viewpoints"
    ],
    videos: [
      
    ],
    tags: ["debate", "discussion", "argumentation"]
  },
  {
    id: "teacher-38",
    week: 33,
    audience: "teacher",
    title: "Week 33: Student Presentations on AI",
    summary: "Guide students in creating and delivering AI presentations.",
    learningGoals: [
      "Develop presentation skills",
      "Communicate AI concepts",
      "Build confidence"
    ],
    videos: [
      
    ],
    tags: ["presentations", "communication", "skills"]
  },
  {
    id: "teacher-39",
    week: 34,
    audience: "teacher",
    title: "Week 34: AI and College/Career Readiness",
    summary: "Prepare students for AI in higher education and careers.",
    learningGoals: [
      "Connect AI to future paths",
      "Prepare for AI in college",
      "Build career awareness"
    ],
    videos: [
      
    ],
    tags: ["college", "career", "readiness"]
  },
  {
    id: "teacher-40",
    week: 35,
    audience: "teacher",
    title: "Week 35: AI Policy in Schools",
    summary: "Navigate and influence AI policy at the school level.",
    learningGoals: [
      "Understand school AI policy",
      "Advocate for good policy",
      "Influence change"
    ],
    videos: [
      
    ],
    tags: ["policy", "advocacy", "schools"]
  },
  {
    id: "teacher-41",
    week: 36,
    audience: "teacher",
    title: "Week 36: Advanced Teaching Strategies",
    summary: "Refine your AI teaching with advanced pedagogical approaches.",
    learningGoals: [
      "Apply advanced strategies",
      "Deepen student learning",
      "Master facilitation"
    ],
    videos: [
      
    ],
    tags: ["advanced", "strategies", "mastery"]
  },
  {
    id: "teacher-42",
    week: 37,
    audience: "teacher",
    title: "Week 37: Student Leadership in AI",
    summary: "Develop student leaders who can teach peers about AI.",
    learningGoals: [
      "Cultivate student leaders",
      "Enable peer teaching",
      "Build student agency"
    ],
    videos: [
      
    ],
    tags: ["leadership", "peer-teaching", "agency"]
  },
  {
    id: "teacher-43",
    week: 38,
    audience: "teacher",
    title: "Week 38: AI Education Research",
    summary: "Stay current with AI education research and best practices.",
    learningGoals: [
      "Find AI education research",
      "Apply research findings",
      "Contribute to the field"
    ],
    videos: [
      
    ],
    tags: ["research", "evidence", "practice"]
  },
  {
    id: "teacher-44",
    week: 38,
    audience: "teacher",
    title: "Week 38: Community AI Events",
    summary: "Organize community events to showcase AI learning.",
    learningGoals: [
      "Plan AI events",
      "Engage community",
      "Showcase student work"
    ],
    videos: [
      
    ],
    tags: ["events", "community", "showcase"]
  },
  {
    id: "teacher-45",
    week: 39,
    audience: "teacher",
    title: "Week 39: AI Teaching Resources",
    summary: "Discover and organize AI teaching resources.",
    learningGoals: [
      "Find quality resources",
      "Organize materials",
      "Share with colleagues"
    ],
    videos: [
      
    ],
    tags: ["resources", "organization", "sharing"]
  },
  {
    id: "teacher-46",
    week: 39,
    audience: "teacher",
    title: "Week 39: Final Assessment Design",
    summary: "Design comprehensive assessments for AI learning.",
    learningGoals: [
      "Create meaningful assessments",
      "Measure AI understanding",
      "Provide useful feedback"
    ],
    videos: [
      
    ],
    tags: ["assessment", "measurement", "feedback"]
  },
  {
    id: "teacher-47",
    week: 40,
    audience: "teacher",
    title: "Week 40: Student Capstone Support",
    summary: "Support students through their final AI projects.",
    learningGoals: [
      "Guide capstone projects",
      "Provide timely support",
      "Ensure completion"
    ],
    videos: [
      
    ],
    tags: ["capstone", "support", "completion"]
  },
  {
    id: "teacher-48",
    week: 41,
    audience: "teacher",
    title: "Week 41: Year-End Celebration Planning",
    summary: "Plan celebrations of student AI learning achievements.",
    learningGoals: [
      "Plan meaningful celebrations",
      "Recognize achievements",
      "Build community"
    ],
    videos: [
      
    ],
    tags: ["celebration", "recognition", "community"]
  },
  {
    id: "teacher-49",
    week: 42,
    audience: "teacher",
    title: "Week 42: Documenting Your Practice",
    summary: "Document your AI teaching practice for reflection and sharing.",
    learningGoals: [
      "Document teaching practice",
      "Create shareable resources",
      "Reflect on growth"
    ],
    videos: [
      
    ],
    tags: ["documentation", "reflection", "sharing"]
  },
  {
    id: "teacher-50",
    week: 42,
    audience: "teacher",
    title: "Week 42: Planning Next Year",
    summary: "Apply lessons learned to plan next year's AI curriculum.",
    learningGoals: [
      "Apply lessons learned",
      "Plan improvements",
      "Set new goals"
    ],
    videos: [
      
    ],
    tags: ["planning", "goals", "improvement"]
  },
  {
    id: "teacher-51",
    week: 42,
    audience: "teacher",
    title: "Week 42: Student Transitions",
    summary: "Prepare students for continued AI learning beyond your class.",
    learningGoals: [
      "Support student transitions",
      "Provide future resources",
      "Encourage lifelong learning"
    ],
    videos: [
      
    ],
    tags: ["transitions", "future", "lifelong-learning"]
  },
  {
    id: "teacher-52",
    week: 43,
    audience: "teacher",
    title: "Week 43: Your AI Teaching Journey",
    summary: "Reflect on your growth as an AI educator and plan ahead.",
    learningGoals: [
      "Celebrate your growth",
      "Connect with community",
      "Plan continued development"
    ],
    videos: [
      
    ],
    tags: ["reflection", "growth", "future"]
  }
];
