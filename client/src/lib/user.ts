export interface UserProfile {
  id: string;
  name: string;
  role: "student" | "teacher";
  icon: string;
  createdAt: string;
}

const STORAGE_KEY = "ai_education_user";

export const AVATAR_ICONS = [
  { id: "sparkles", emoji: "✨", label: "Sparkles" },
  { id: "rocket", emoji: "🚀", label: "Rocket" },
  { id: "star", emoji: "⭐", label: "Star" },
  { id: "brain", emoji: "🧠", label: "Brain" },
  { id: "robot", emoji: "🤖", label: "Robot" },
  { id: "lightbulb", emoji: "💡", label: "Lightbulb" },
  { id: "book", emoji: "📚", label: "Book" },
  { id: "laptop", emoji: "💻", label: "Laptop" },
  { id: "graduation", emoji: "🎓", label: "Graduation" },
  { id: "fire", emoji: "🔥", label: "Fire" },
  { id: "target", emoji: "🎯", label: "Target" },
  { id: "diamond", emoji: "💎", label: "Diamond" },
];

export function getCurrentUser(): UserProfile | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {}
  return null;
}

export function saveUser(user: UserProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new CustomEvent("user_updated"));
}

export function createUser(name: string, role: "student" | "teacher", icon: string): UserProfile {
  const user: UserProfile = {
    id: crypto.randomUUID(),
    name,
    role,
    icon,
    createdAt: new Date().toISOString(),
  };
  saveUser(user);
  return user;
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("user_updated"));
}
