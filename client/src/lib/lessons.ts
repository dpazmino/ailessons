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
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 10,
        description: "How computers learn to identify things in images"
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
        youtubeUrl: "https://www.youtube.com/watch?v=uawLjkSI7Mo",
        durationMinutes: 11,
        description: "How we teach AI using labeled examples"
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
        title: "Robotics - Crash Course AI #11",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 11,
        description: "How AI powers physical robots"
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
        youtubeUrl: "https://www.youtube.com/watch?v=WXuK6gekU1Y",
        durationMinutes: 12,
        description: "How Google and other search engines work"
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
    id: "core-15",
    week: 15,
    audience: "core",
    title: "Week 15: AI for Seeing & Understanding Images",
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
    id: "core-16",
    week: 16,
    audience: "core",
    title: "Week 16: AI That Creates Art",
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
    id: "core-17",
    week: 17,
    audience: "core",
    title: "Week 17: Hands-On: Creating with AI Art Tools",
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
    id: "core-18",
    week: 18,
    audience: "core",
    title: "Week 18: ChatGPT & Large Language Models",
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
    id: "core-19",
    week: 19,
    audience: "core",
    title: "Week 19: AI Privacy & Security",
    summary: "Learn about privacy concerns with AI and how to protect your data.",
    learningGoals: [
      "Understand AI privacy risks",
      "Learn about data protection",
      "Make informed choices about AI tools"
    ],
    videos: [
      {
        title: "AI and Your Privacy - What You Need to Know",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 10,
        description: "Privacy implications of AI systems"
      },
      {
        title: "AI Diagnosis: Better Than Doctors? - Kurzgesagt",
        youtubeUrl: "https://www.youtube.com/watch?v=cdiD-9MMpb0",
        durationMinutes: 10,
        description: "How AI helps detect diseases"
      },
  {
    id: "core-20",
    week: 20,
    audience: "core",
    title: "Week 20: Midpoint Review: AI Fundamentals",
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
    id: "core-21",
    week: 21,
    audience: "core",
    title: "Week 21: AI in Music & Audio",
    summary: "Explore how AI creates music, enhances audio, and transforms sound.",
    learningGoals: [
      "Understand AI music generation",
      "Learn about audio synthesis",
      "See creative AI audio applications"
    ],
    videos: [
      {
        title: "How AI Creates Music - Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 12,
        description: "The technology behind AI music"
      },
  {
    id: "core-22",
    week: 22,
    audience: "core",
    title: "Week 22: Deepfakes & Synthetic Media",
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
    id: "core-23",
    week: 23,
    audience: "core",
    title: "Week 23: AI Writing Assistants",
    summary: "Learn how to use AI writing tools effectively and responsibly.",
    learningGoals: [
      "Use AI writing tools effectively",
      "Understand when AI helps writing",
      "Learn ethical use of AI in writing"
    ],
    videos: [
      {
        title: "How to Use AI Writing Tools Responsibly",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 10,
        description: "Best practices for AI-assisted writing"
      },
  {
    id: "core-24",
    week: 24,
    audience: "core",
    title: "Week 24: Prompt Engineering Basics",
    summary: "Master the art of writing better prompts to get better results from AI.",
    learningGoals: [
      "Write effective AI prompts",
      "Understand prompt structure",
      "Improve AI output quality"
    ],
    videos: [
      {
        title: "Prompt Engineering 101 - Getting Better AI Results",
        youtubeUrl: "https://www.youtube.com/watch?v=tJQSyzBUAew",
        durationMinutes: 18,
        description: "Fundamentals of prompt engineering"
      },
  {
    id: "core-25",
    week: 25,
    audience: "core",
    title: "Week 25: AI for Video Creation",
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
    id: "core-26",
    week: 26,
    audience: "core",
    title: "Week 26: AI Coding Assistants",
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
    id: "core-27",
    week: 27,
    audience: "core",
    title: "Week 27: AI Translation & Languages",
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
    id: "core-28",
    week: 28,
    audience: "core",
    title: "Week 28: Voice Assistants & Speech AI",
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
    id: "core-29",
    week: 29,
    audience: "core",
    title: "Week 29: AI in Social Media",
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
    id: "core-30",
    week: 30,
    audience: "core",
    title: "Week 30: AI and Jobs: What's Changing",
    summary: "Explore how AI is reshaping work and what skills matter for the future.",
    learningGoals: [
      "Understand AI's impact on work",
      "Learn what jobs are changing",
      "Identify future-proof skills"
    ],
    videos: [
      {
        title: "How AI Will Change Jobs - World Economic Forum",
        youtubeUrl: "https://www.youtube.com/watch?v=WXuK6gekU1Y",
        durationMinutes: 12,
        description: "The future of work with AI"
      },
  {
    id: "core-31",
    week: 31,
    audience: "core",
    title: "Week 31: AI Creativity vs Human Creativity",
    summary: "Debate and explore the relationship between AI and human creative expression.",
    learningGoals: [
      "Compare AI and human creativity",
      "Understand what makes creativity unique",
      "Explore AI as a creative tool"
    ],
    videos: [
      {
        title: "Can AI Be Creative? - Philosophy of AI Art",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 15,
        description: "Exploring the nature of creativity"
      },
  {
    id: "core-32",
    week: 32,
    audience: "core",
    title: "Week 32: Building with AI: No-Code Tools",
    summary: "Learn to build applications and solutions using AI-powered no-code platforms.",
    learningGoals: [
      "Use no-code AI platforms",
      "Build simple AI applications",
      "Understand low-code options"
    ],
    videos: [
      {
        title: "Build AI Apps Without Coding - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 18,
        description: "No-code AI development tutorial"
      },
  {
    id: "core-33",
    week: 33,
    audience: "core",
    title: "Week 33: AI Safety & Alignment",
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
    id: "core-34",
    week: 34,
    audience: "core",
    title: "Week 34: AI Regulation & Policy",
    summary: "Explore how governments are regulating AI and what policies are emerging.",
    learningGoals: [
      "Understand AI regulation landscape",
      "Learn about key AI policies",
      "See global approaches to AI governance"
    ],
    videos: [
      {
        title: "How Governments Are Regulating AI",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 12,
        description: "Overview of AI regulation worldwide"
      },
  {
    id: "core-35",
    week: 35,
    audience: "core",
    title: "Week 35: Open Source vs Closed AI",
    summary: "Understand the debate between open source and proprietary AI systems.",
    learningGoals: [
      "Compare open and closed AI models",
      "Understand benefits of each approach",
      "See implications for access and safety"
    ],
    videos: [
      {
        title: "Open Source AI Explained - Why It Matters",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 11,
        description: "The case for open source AI"
      },
  {
    id: "core-36",
    week: 36,
    audience: "core",
    title: "Week 36: AI Accessibility & Inclusion",
    summary: "See how AI can help people with disabilities and promote inclusion.",
    learningGoals: [
      "Understand AI accessibility tools",
      "See how AI helps people with disabilities",
      "Learn about inclusive AI design"
    ],
    videos: [
      {
        title: "AI for Accessibility - Microsoft",
        youtubeUrl: "https://www.youtube.com/watch?v=trWrEWfhTVg",
        durationMinutes: 8,
        description: "How AI helps people with disabilities"
      },
      {
        title: "How AI Detects Depression - Research",
        youtubeUrl: "https://www.youtube.com/watch?v=ad79nYk2keg",
        durationMinutes: 10,
        description: "AI in mental health diagnosis"
      },
  {
    id: "core-37",
    week: 37,
    audience: "core",
    title: "Week 37: AI in Education",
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
        title: "Day in the Life of an AI Researcher",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 15,
        description: "What AI researchers actually do"
      },
  {
    id: "core-38",
    week: 38,
    audience: "core",
    title: "Week 38: Starting Your AI Projects",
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
    id: "core-39",
    week: 39,
    audience: "core",
    title: "Week 39: AI Communities & Resources",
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
    id: "core-40",
    week: 40,
    audience: "core",
    title: "Week 40: AI Trends: What's Next",
    summary: "Look at current AI trends and what's coming in the near future.",
    learningGoals: [
      "Understand current AI trends",
      "See emerging technologies",
      "Prepare for future developments"
    ],
    videos: [
      {
        title: "AI Trends 2024: What's Coming Next",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 15,
        description: "Predictions for AI development"
      },
  {
    id: "core-41",
    week: 41,
    audience: "core",
    title: "Week 41: Building Your AI Portfolio",
    summary: "Learn how to showcase your AI skills and projects effectively.",
    learningGoals: [
      "Create an AI portfolio",
      "Showcase projects effectively",
      "Present AI skills to others"
    ],
    videos: [
      {
        title: "How to Build an AI Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 14,
        description: "Creating a compelling portfolio"
      },
  {
    id: "core-42",
    week: 42,
    audience: "core",
    title: "Week 42: AI Ethics Case Studies",
    summary: "Analyze real-world AI ethics cases and learn from past mistakes.",
    learningGoals: [
      "Analyze AI ethics cases",
      "Learn from real-world examples",
      "Apply ethical reasoning"
    ],
    videos: [
      {
        title: "Amazon's Biased Hiring AI - Case Study",
        youtubeUrl: "https://www.youtube.com/watch?v=CMdHDHEuOUE",
        durationMinutes: 10,
        description: "When AI discrimination goes wrong"
      },
  {
    id: "core-43",
    week: 43,
    audience: "core",
    title: "Week 43: Final Project Planning",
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
    id: "core-44",
    week: 44,
    audience: "core",
    title: "Week 44: Year in Review & Next Steps",
    summary: "Celebrate your learning journey and plan your continued growth in AI.",
    learningGoals: [
      "Review the year's learning",
      "Celebrate achievements",
      "Plan continued learning"
    ],
    videos: [
      {
        title: "Your AI Learning Journey - Reflection",
        youtubeUrl: "https://www.youtube.com/watch?v=a0_lo_GDcFw",
        durationMinutes: 10,
        description: "Reviewing core AI fundamentals"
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
        title: "How to Write AI Art Prompts Like a Pro",
        youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
        durationMinutes: 12,
        description: "Writing prompts that work"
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
        title: "Character Design Basics Explained",
        youtubeUrl: "https://www.youtube.com/watch?v=gI62rHNtg2w",
        durationMinutes: 15,
        description: "Complete character design process"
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
    id: "student-7",
    week: 6,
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
        title: "AI Video Editing - Tools and Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=jH1RNk8954Q",
        durationMinutes: 15,
        description: "AI-powered editing workflow"
      },
  {
    id: "student-8",
    week: 7,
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
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 16,
        description: "Story development with AI"
      },
  {
    id: "student-9",
    week: 8,
    audience: "student",
    title: "Week 8: Screenwriting with AI Assistance",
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
    id: "student-10",
    week: 9,
    audience: "student",
    title: "Week 9: Storyboarding with AI",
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
    id: "student-11",
    week: 10,
    audience: "student",
    title: "Week 10: AI Music and Sound Design",
    summary: "Explore AI tools for creating music and sound effects.",
    learningGoals: [
      "Generate music with AI",
      "Create sound effects",
      "Understand audio AI tools"
    ],
    videos: [
      {
        title: "AI Music Generation - Complete Guide",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 18,
        description: "Creating music with AI"
      },
  {
    id: "student-12",
    week: 11,
    audience: "student",
    title: "Week 11: Voice and Dialogue with AI",
    summary: "Use AI for voice generation, dubbing, and dialogue enhancement.",
    learningGoals: [
      "Generate AI voices",
      "Create character voices",
      "Enhance audio recordings"
    ],
    videos: [
      {
        title: "AI Voice Generation for Films",
        youtubeUrl: "https://www.youtube.com/watch?v=mJeNghZXtMo",
        durationMinutes: 14,
        description: "Creating voices with AI"
      },
  {
    id: "student-13",
    week: 12,
    audience: "student",
    title: "Week 12: Animation Fundamentals with AI",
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
    id: "student-14",
    week: 13,
    audience: "student",
    title: "Week 13: Image-to-Video Techniques",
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
    id: "student-15",
    week: 14,
    audience: "student",
    title: "Week 14: VFX and Visual Effects with AI",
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
    id: "student-16",
    week: 15,
    audience: "student",
    title: "Week 15: Color Grading and Look Development",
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
    id: "student-17",
    week: 16,
    audience: "student",
    title: "Week 16: Typography and Title Design",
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
    id: "student-18",
    week: 17,
    audience: "student",
    title: "Week 17: Documentary Storytelling with AI",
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
    id: "student-19",
    week: 18,
    audience: "student",
    title: "Week 18: Social Media Content Creation",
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
    id: "student-20",
    week: 19,
    audience: "student",
    title: "Week 19: Music Videos and Visualizers",
    summary: "Create compelling music videos and audio visualizations.",
    learningGoals: [
      "Plan music video concepts",
      "Create audio-reactive visuals",
      "Sync video to music"
    ],
    videos: [
      {
        title: "Music Video Production Basics",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 16,
        description: "Music video fundamentals"
      },
  {
    id: "student-21",
    week: 20,
    audience: "student",
    title: "Week 20: Game Art and Asset Creation",
    summary: "Create game-ready art and assets using AI tools.",
    learningGoals: [
      "Design game assets with AI",
      "Create consistent game art",
      "Understand game art requirements"
    ],
    videos: [
      {
        title: "Game Art Creation with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 18,
        description: "AI for game development"
      },
  {
    id: "student-22",
    week: 21,
    audience: "student",
    title: "Week 21: Photo Manipulation and Compositing",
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
    id: "student-23",
    week: 22,
    audience: "student",
    title: "Week 22: 3D Visualization with AI",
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
    id: "student-24",
    week: 23,
    audience: "student",
    title: "Week 23: Poster and Cover Design",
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
    id: "student-25",
    week: 24,
    audience: "student",
    title: "Week 24: Fashion and Costume Design",
    summary: "Use AI to design costumes and fashion for productions.",
    learningGoals: [
      "Design costumes with AI",
      "Visualize fashion concepts",
      "Create costume references"
    ],
    videos: [
      {
        title: "AI Fashion Design Tools",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 14,
        description: "Fashion with AI"
      },
  {
    id: "student-26",
    week: 25,
    audience: "student",
    title: "Week 25: Midpoint Portfolio Review",
    summary: "Review your creative work and build your portfolio.",
    learningGoals: [
      "Curate your best work",
      "Present your projects effectively",
      "Get feedback on your progress"
    ],
    videos: [
      {
        title: "Building a Creative Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 16,
        description: "Portfolio creation"
      },
  {
    id: "student-27",
    week: 26,
    audience: "student",
    title: "Week 26: Advanced Prompt Engineering for Art",
    summary: "Master advanced techniques for controlling AI art output.",
    learningGoals: [
      "Use advanced prompt techniques",
      "Control specific art elements",
      "Achieve consistent results"
    ],
    videos: [
      {
        title: "Advanced Midjourney Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 20,
        description: "Pro-level prompting"
      },
  {
    id: "student-28",
    week: 27,
    audience: "student",
    title: "Week 27: AI Photography Enhancement",
    summary: "Enhance and transform photographs using AI tools.",
    learningGoals: [
      "Restore old photographs",
      "Enhance photo quality",
      "Transform images creatively"
    ],
    videos: [
      {
        title: "AI Photo Restoration",
        youtubeUrl: "https://www.youtube.com/watch?v=X3paOmcrTjQ",
        durationMinutes: 14,
        description: "Restoring old photos"
      },
  {
    id: "student-29",
    week: 28,
    audience: "student",
    title: "Week 28: Collaborative AI Workflows",
    summary: "Learn to work with others using AI creative tools.",
    learningGoals: [
      "Share AI assets effectively",
      "Collaborate on AI projects",
      "Manage creative workflows"
    ],
    videos: [
      {
        title: "Collaborative Creative Workflows",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 14,
        description: "Team collaboration"
      },
  {
    id: "student-30",
    week: 29,
    audience: "student",
    title: "Week 29: Experimental and Abstract Art",
    summary: "Push boundaries with experimental AI art techniques.",
    learningGoals: [
      "Create abstract AI art",
      "Experiment with unconventional techniques",
      "Develop unique artistic styles"
    ],
    videos: [
      {
        title: "Experimental AI Art Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 16,
        description: "Pushing boundaries"
      },
  {
    id: "student-31",
    week: 30,
    audience: "student",
    title: "Week 30: Comic and Graphic Novel Creation",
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
    id: "student-32",
    week: 31,
    audience: "student",
    title: "Week 31: AI for Live Performance",
    summary: "Use AI visuals for live events and performances.",
    learningGoals: [
      "Create live visual content",
      "Use AI for real-time visuals",
      "Design performance experiences"
    ],
    videos: [
      {
        title: "AI Visuals for Live Events",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 14,
        description: "Live visual creation"
      },
  {
    id: "student-33",
    week: 32,
    audience: "student",
    title: "Week 32: Product and Commercial Art",
    summary: "Create commercial artwork and product visuals with AI.",
    learningGoals: [
      "Create product mockups",
      "Design commercial artwork",
      "Meet client requirements"
    ],
    videos: [
      {
        title: "Product Photography with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=trWrEWfhTVg",
        durationMinutes: 14,
        description: "Product visuals"
      },
  {
    id: "student-34",
    week: 33,
    audience: "student",
    title: "Week 33: Architecture and Interior Visualization",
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
    id: "student-35",
    week: 34,
    audience: "student",
    title: "Week 34: Sci-Fi and Fantasy Art",
    summary: "Create stunning science fiction and fantasy artwork.",
    learningGoals: [
      "Design sci-fi concepts",
      "Create fantasy worlds",
      "Build genre-specific aesthetics"
    ],
    videos: [
      {
        title: "Sci-Fi Concept Art with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 18,
        description: "Science fiction art"
      },
  {
    id: "student-36",
    week: 35,
    audience: "student",
    title: "Week 35: Horror and Dark Art",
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
    id: "student-37",
    week: 36,
    audience: "student",
    title: "Week 36: Children's Book Illustration",
    summary: "Create charming illustrations for children's content.",
    learningGoals: [
      "Design for young audiences",
      "Create consistent character styles",
      "Illustrate children's stories"
    ],
    videos: [
      {
        title: "Children's Book Illustration with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=trWrEWfhTVg",
        durationMinutes: 16,
        description: "Kid-friendly art"
      },
  {
    id: "student-38",
    week: 37,
    audience: "student",
    title: "Week 37: Editorial and Publication Design",
    summary: "Create artwork for magazines, books, and publications.",
    learningGoals: [
      "Design editorial illustrations",
      "Create publication-ready artwork",
      "Work with text and image"
    ],
    videos: [
      {
        title: "Editorial Illustration with AI",
        youtubeUrl: "https://www.youtube.com/watch?v=Unzc731iCUY",
        durationMinutes: 14,
        description: "Magazine art"
      },
  {
    id: "student-39",
    week: 38,
    audience: "student",
    title: "Week 38: AI Art Ethics and Attribution",
    summary: "Navigate the ethical landscape of AI art creation.",
    learningGoals: [
      "Understand AI art ethics",
      "Properly attribute AI work",
      "Navigate copyright concerns"
    ],
    videos: [
      {
        title: "Ethics in AI Art Creation",
        youtubeUrl: "https://www.youtube.com/watch?v=9WVZbitXbck",
        durationMinutes: 16,
        description: "Ethical considerations"
      },
  {
    id: "student-40",
    week: 39,
    audience: "student",
    title: "Week 39: Building a Creative Business",
    summary: "Learn to monetize your AI art skills and build a creative career.",
    learningGoals: [
      "Monetize creative skills",
      "Find clients and opportunities",
      "Build a sustainable practice"
    ],
    videos: [
      {
        title: "Monetizing AI Art Skills",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 16,
        description: "Making money with AI art"
      },
  {
    id: "student-41",
    week: 40,
    audience: "student",
    title: "Week 40: Short Film Pre-Production",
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
    id: "student-42",
    week: 41,
    audience: "student",
    title: "Week 41: Production and Filming",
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
    id: "student-43",
    week: 42,
    audience: "student",
    title: "Week 42: Post-Production Workflow",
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
    id: "student-44",
    week: 43,
    audience: "student",
    title: "Week 43: Film Festival Submission",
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
    id: "student-45",
    week: 44,
    audience: "student",
    title: "Week 44: Online Distribution and Platforms",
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
    id: "student-46",
    week: 45,
    audience: "student",
    title: "Week 45: Critique and Feedback",
    summary: "Learn to give and receive constructive creative feedback.",
    learningGoals: [
      "Give constructive criticism",
      "Receive feedback gracefully",
      "Improve through critique"
    ],
    videos: [
      {
        title: "Giving and Receiving Feedback",
        youtubeUrl: "https://www.youtube.com/watch?v=uawLjkSI7Mo",
        durationMinutes: 12,
        description: "Feedback skills"
      },
  {
    id: "student-47",
    week: 46,
    audience: "student",
    title: "Week 46: Trends in AI Art and Film",
    summary: "Stay current with emerging trends in AI creative tools.",
    learningGoals: [
      "Track AI art trends",
      "Anticipate future developments",
      "Stay ahead of the curve"
    ],
    videos: [
      {
        title: "AI Art Trends 2024",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 14,
        description: "Current trends"
      },
  {
    id: "student-48",
    week: 47,
    audience: "student",
    title: "Week 47: Professional Portfolio Development",
    summary: "Build a professional portfolio that showcases your best work.",
    learningGoals: [
      "Create a professional portfolio",
      "Present work effectively",
      "Prepare for opportunities"
    ],
    videos: [
      {
        title: "Building Your Creative Portfolio",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 18,
        description: "Portfolio creation"
      },
  {
    id: "student-49",
    week: 48,
    audience: "student",
    title: "Week 48: Capstone Project Planning",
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
    id: "student-50",
    week: 49,
    audience: "student",
    title: "Week 49: Capstone Project Execution",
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
    id: "student-51",
    week: 50,
    audience: "student",
    title: "Week 50: Capstone Presentation",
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
    id: "student-52",
    week: 51,
    audience: "student",
    title: "Week 51: Your Creative Future",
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
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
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
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 16,
        description: "Policy development"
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
      {
        title: "Assessment in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 14,
        description: "Rethinking assessment"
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
      {
        title: "Teaching Responsible AI Writing",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 14,
        description: "Writing guidance"
      },
  {
    id: "teacher-9",
    week: 8,
    audience: "teacher",
    title: "Week 8: AI Bias in the Classroom",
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
    id: "teacher-10",
    week: 9,
    audience: "teacher",
    title: "Week 9: Privacy Education",
    summary: "Teach students about privacy concerns with AI systems.",
    learningGoals: [
      "Explain AI privacy issues",
      "Protect student data",
      "Build privacy awareness"
    ],
    videos: [
      {
        title: "Teaching Digital Privacy",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 12,
        description: "Privacy education"
      },
  {
    id: "teacher-11",
    week: 10,
    audience: "teacher",
    title: "Week 10: Differentiated AI Instruction",
    summary: "Adapt AI curriculum for diverse learning needs and abilities.",
    learningGoals: [
      "Differentiate AI content",
      "Support varied learners",
      "Create inclusive lessons"
    ],
    videos: [
      {
        title: "Differentiated Instruction Strategies",
        youtubeUrl: "https://www.youtube.com/watch?v=ydWLkyMRfaU",
        durationMinutes: 14,
        description: "Meeting diverse needs"
      },
  {
    id: "teacher-12",
    week: 11,
    audience: "teacher",
    title: "Week 11: Project-Based AI Learning",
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
    id: "teacher-13",
    week: 12,
    audience: "teacher",
    title: "Week 12: AI Across the Curriculum",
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
    id: "teacher-14",
    week: 13,
    audience: "teacher",
    title: "Week 13: Midpoint Teaching Review",
    summary: "Reflect on your AI teaching practice and adjust strategies.",
    learningGoals: [
      "Assess teaching effectiveness",
      "Gather student feedback",
      "Adjust approaches"
    ],
    videos: [
      {
        title: "Teacher Self-Reflection",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 12,
        description: "Reflective practice"
      },
  {
    id: "teacher-15",
    week: 14,
    audience: "teacher",
    title: "Week 14: Teaching Critical AI Literacy",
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
    id: "teacher-16",
    week: 15,
    audience: "teacher",
    title: "Week 15: AI and Creativity in Education",
    summary: "Balance AI assistance with fostering student creativity.",
    learningGoals: [
      "Foster creativity alongside AI",
      "Prevent creative dependency",
      "Celebrate original thinking"
    ],
    videos: [
      {
        title: "Creativity in the Age of AI",
        youtubeUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
        durationMinutes: 15,
        description: "Protecting creativity"
      },
  {
    id: "teacher-17",
    week: 16,
    audience: "teacher",
    title: "Week 16: Managing AI in Group Work",
    summary: "Guide collaborative projects involving AI tools.",
    learningGoals: [
      "Manage AI in group work",
      "Ensure equitable participation",
      "Assess collaborative AI use"
    ],
    videos: [
      {
        title: "Collaborative AI Projects",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 14,
        description: "Group AI work"
      },
  {
    id: "teacher-18",
    week: 17,
    audience: "teacher",
    title: "Week 17: Teaching AI Safety",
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
    id: "teacher-19",
    week: 18,
    audience: "teacher",
    title: "Week 18: AI Career Guidance",
    summary: "Help students explore AI-related career opportunities.",
    learningGoals: [
      "Present AI career paths",
      "Connect skills to opportunities",
      "Inspire future possibilities"
    ],
    videos: [
      {
        title: "AI Careers Overview",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 12,
        description: "Career landscape"
      },
  {
    id: "teacher-20",
    week: 19,
    audience: "teacher",
    title: "Week 19: Parent Communication About AI",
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
    id: "teacher-21",
    week: 20,
    audience: "teacher",
    title: "Week 20: AI and Special Education",
    summary: "Leverage AI tools to support students with special needs.",
    learningGoals: [
      "Use AI for special education",
      "Adapt AI for accessibility",
      "Support diverse learners"
    ],
    videos: [
      {
        title: "AI for Special Education",
        youtubeUrl: "https://www.youtube.com/watch?v=trWrEWfhTVg",
        durationMinutes: 8,
        description: "AI accessibility tools"
      },
  {
    id: "teacher-22",
    week: 21,
    audience: "teacher",
    title: "Week 21: Digital Citizenship and AI",
    summary: "Integrate AI responsibility into digital citizenship education.",
    learningGoals: [
      "Connect AI to digital citizenship",
      "Build responsible tech habits",
      "Develop AI citizens"
    ],
    videos: [
      {
        title: "Digital Citizenship in the AI Age",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 12,
        description: "Updated citizenship"
      },
  {
    id: "teacher-23",
    week: 22,
    audience: "teacher",
    title: "Week 22: AI Discussion Facilitation",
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
    id: "teacher-24",
    week: 23,
    audience: "teacher",
    title: "Week 23: AI and Student Mental Health",
    summary: "Understand and address AI's impact on student wellbeing.",
    learningGoals: [
      "Recognize AI wellbeing impacts",
      "Support student mental health",
      "Promote healthy AI relationships"
    ],
    videos: [
      {
        title: "AI and Teen Mental Health",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 12,
        description: "Mental health awareness"
      },
  {
    id: "teacher-25",
    week: 24,
    audience: "teacher",
    title: "Week 24: AI Misinformation Education",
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
    id: "teacher-26",
    week: 25,
    audience: "teacher",
    title: "Week 25: Midpoint: Refining Your Practice",
    summary: "Take stock of your AI teaching journey and refine your approach.",
    learningGoals: [
      "Evaluate your progress",
      "Identify growth areas",
      "Plan improvements"
    ],
    videos: [
      {
        title: "Teacher Self-Assessment",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 12,
        description: "Honest evaluation"
      },
  {
    id: "teacher-27",
    week: 26,
    audience: "teacher",
    title: "Week 26: AI Research Literacy",
    summary: "Help students understand and evaluate AI research.",
    learningGoals: [
      "Read AI research simply",
      "Evaluate research claims",
      "Understand research process"
    ],
    videos: [
      {
        title: "Understanding AI Research",
        youtubeUrl: "https://www.youtube.com/watch?v=5MgBikgcWnY",
        durationMinutes: 12,
        description: "Research literacy"
      },
  {
    id: "teacher-28",
    week: 27,
    audience: "teacher",
    title: "Week 27: AI and Academic Subjects",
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
    id: "teacher-29",
    week: 28,
    audience: "teacher",
    title: "Week 28: Building AI Learning Communities",
    summary: "Create collaborative learning communities around AI education.",
    learningGoals: [
      "Build learning communities",
      "Connect with other educators",
      "Share resources and ideas"
    ],
    videos: [
      {
        title: "Professional Learning Communities",
        youtubeUrl: "https://www.youtube.com/watch?v=mJeNghZXtMo",
        durationMinutes: 12,
        description: "Building communities"
      },
  {
    id: "teacher-30",
    week: 29,
    audience: "teacher",
    title: "Week 29: AI Curriculum Development",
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
    id: "teacher-31",
    week: 30,
    audience: "teacher",
    title: "Week 30: AI Tools Evaluation",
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
    id: "teacher-32",
    week: 31,
    audience: "teacher",
    title: "Week 31: Student AI Projects",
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
    id: "teacher-33",
    week: 32,
    audience: "teacher",
    title: "Week 32: AI and Social-Emotional Learning",
    summary: "Connect AI education with social-emotional learning.",
    learningGoals: [
      "Integrate SEL with AI",
      "Build empathy around AI",
      "Develop emotional intelligence"
    ],
    videos: [
      {
        title: "SEL and AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 12,
        description: "SEL integration"
      },
  {
    id: "teacher-34",
    week: 33,
    audience: "teacher",
    title: "Week 33: Global Perspectives on AI",
    summary: "Incorporate global perspectives on AI development and use.",
    learningGoals: [
      "Present global AI views",
      "Compare cultural approaches",
      "Build global awareness"
    ],
    videos: [
      {
        title: "AI Around the World",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 12,
        description: "Global perspectives"
      },
  {
    id: "teacher-35",
    week: 34,
    audience: "teacher",
    title: "Week 34: AI and Environmental Education",
    summary: "Connect AI education with environmental awareness.",
    learningGoals: [
      "Discuss AI environmental impact",
      "Explore AI for sustainability",
      "Build environmental awareness"
    ],
    videos: [
      {
        title: "AI's Environmental Footprint",
        youtubeUrl: "https://www.youtube.com/watch?v=0bMe_vCZo30",
        durationMinutes: 12,
        description: "AI and environment"
      },
  {
    id: "teacher-36",
    week: 35,
    audience: "teacher",
    title: "Week 35: AI History for Students",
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
    id: "teacher-37",
    week: 36,
    audience: "teacher",
    title: "Week 36: AI Debates and Discussions",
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
    id: "teacher-38",
    week: 37,
    audience: "teacher",
    title: "Week 37: Student Presentations on AI",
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
    id: "teacher-39",
    week: 38,
    audience: "teacher",
    title: "Week 38: AI and College/Career Readiness",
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
    id: "teacher-40",
    week: 39,
    audience: "teacher",
    title: "Week 39: AI Policy in Schools",
    summary: "Navigate and influence AI policy at the school level.",
    learningGoals: [
      "Understand school AI policy",
      "Advocate for good policy",
      "Influence change"
    ],
    videos: [
      {
        title: "School AI Policies",
        youtubeUrl: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo",
        durationMinutes: 12,
        description: "Policy landscape"
      },
  {
    id: "teacher-41",
    week: 40,
    audience: "teacher",
    title: "Week 40: Advanced Teaching Strategies",
    summary: "Refine your AI teaching with advanced pedagogical approaches.",
    learningGoals: [
      "Apply advanced strategies",
      "Deepen student learning",
      "Master facilitation"
    ],
    videos: [
      {
        title: "Advanced Teaching Techniques",
        youtubeUrl: "https://www.youtube.com/watch?v=ydWLkyMRfaU",
        durationMinutes: 16,
        description: "Expert strategies"
      },
  {
    id: "teacher-42",
    week: 41,
    audience: "teacher",
    title: "Week 41: Student Leadership in AI",
    summary: "Develop student leaders who can teach peers about AI.",
    learningGoals: [
      "Cultivate student leaders",
      "Enable peer teaching",
      "Build student agency"
    ],
    videos: [
      {
        title: "Developing Student Leaders",
        youtubeUrl: "https://www.youtube.com/watch?v=uawLjkSI7Mo",
        durationMinutes: 12,
        description: "Leadership development"
      },
  {
    id: "teacher-43",
    week: 42,
    audience: "teacher",
    title: "Week 42: AI Education Research",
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
    id: "teacher-44",
    week: 43,
    audience: "teacher",
    title: "Week 43: Community AI Events",
    summary: "Organize community events to showcase AI learning.",
    learningGoals: [
      "Plan AI events",
      "Engage community",
      "Showcase student work"
    ],
    videos: [
      {
        title: "Planning Educational Events",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 12,
        description: "Event planning"
      },
  {
    id: "teacher-45",
    week: 44,
    audience: "teacher",
    title: "Week 44: AI Teaching Resources",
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
    id: "teacher-46",
    week: 45,
    audience: "teacher",
    title: "Week 45: Final Assessment Design",
    summary: "Design comprehensive assessments for AI learning.",
    learningGoals: [
      "Create meaningful assessments",
      "Measure AI understanding",
      "Provide useful feedback"
    ],
    videos: [
      {
        title: "Designing AI Assessments",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 14,
        description: "Assessment design"
      },
  {
    id: "teacher-47",
    week: 46,
    audience: "teacher",
    title: "Week 46: Student Capstone Support",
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
    id: "teacher-48",
    week: 47,
    audience: "teacher",
    title: "Week 47: Year-End Celebration Planning",
    summary: "Plan celebrations of student AI learning achievements.",
    learningGoals: [
      "Plan meaningful celebrations",
      "Recognize achievements",
      "Build community"
    ],
    videos: [
      {
        title: "Celebrating Student Achievement",
        youtubeUrl: "https://www.youtube.com/watch?v=NKpuX_yzdYs",
        durationMinutes: 12,
        description: "Recognition strategies"
      },
  {
    id: "teacher-49",
    week: 48,
    audience: "teacher",
    title: "Week 48: Documenting Your Practice",
    summary: "Document your AI teaching practice for reflection and sharing.",
    learningGoals: [
      "Document teaching practice",
      "Create shareable resources",
      "Reflect on growth"
    ],
    videos: [
      {
        title: "Documenting Teaching Practice",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 12,
        description: "Documentation strategies"
      },
  {
    id: "teacher-50",
    week: 49,
    audience: "teacher",
    title: "Week 49: Planning Next Year",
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
    id: "teacher-51",
    week: 50,
    audience: "teacher",
    title: "Week 50: Student Transitions",
    summary: "Prepare students for continued AI learning beyond your class.",
    learningGoals: [
      "Support student transitions",
      "Provide future resources",
      "Encourage lifelong learning"
    ],
    videos: [
      {
        title: "Preparing Students for Next Steps",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 12,
        description: "Transition support"
      },
  {
    id: "teacher-52",
    week: 51,
    audience: "teacher",
    title: "Week 51: Your AI Teaching Journey",
    summary: "Reflect on your growth as an AI educator and plan ahead.",
    learningGoals: [
      "Celebrate your growth",
      "Connect with community",
      "Plan continued development"
    ],
    videos: [
      {
        title: "Reflecting on Your Teaching Journey",
        youtubeUrl: "https://www.youtube.com/watch?v=UwsrzCVZAb8",
        durationMinutes: 14,
        description: "Personal reflection"
      },
      {
        title: "Staying Connected to AI Education",
        youtubeUrl: "https://www.youtube.com/watch?v=mJeNghZXtMo",
        durationMinutes: 12,
        description: "Community connection"
      },
      {
        title: "The Future of AI Teaching",
        youtubeUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
        durationMinutes: 15,
        description: "Looking ahead"
      }
    ],
    tags: ["reflection", "growth", "future"]
  }
];
