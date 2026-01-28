import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, BookOpen, ChevronRight, Sparkles, Loader2 } from "lucide-react";
import { createUser, AVATAR_ICONS } from "@/lib/user";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<string>("sparkles");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleComplete = async () => {
    if (!name.trim() || !role) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      await createUser(name.trim(), role, selectedIcon);
      
      if (role === "teacher") {
        setLocation("/teacher");
      } else {
        setLocation("/");
      }
    } catch (err) {
      console.error("Error during signup:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed = step === 1 ? name.trim().length >= 2 : step === 2 ? role !== null : true;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8 max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2" data-testid="text-welcome">Welcome to AI Education Hub</h1>
          <p className="text-muted-foreground">Better Youth • Year-Long AI Curriculum</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={cn(
                "h-2 w-8 rounded-full transition-colors",
                s <= step ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="name" className="text-foreground font-medium">What's your name?</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="mt-2"
                data-testid="input-name"
                autoFocus
              />
            </div>
            <Button
              onClick={() => setStep(2)}
              disabled={!canProceed}
              className="w-full"
              data-testid="button-next-step"
            >
              Continue <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-foreground font-medium">Are you a student or teacher?</Label>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={cn(
                    "p-6 rounded-xl border-2 transition-all text-center",
                    role === "student"
                      ? "border-primary bg-primary/10"
                      : "border-black/10 hover:border-primary/50"
                  )}
                  data-testid="button-role-student"
                >
                  <GraduationCap className={cn(
                    "h-10 w-10 mx-auto mb-3",
                    role === "student" ? "text-primary" : "text-muted-foreground"
                  )} />
                  <div className="font-bold text-foreground">Student</div>
                  <div className="text-xs text-muted-foreground mt-1">Ages 16-24</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("teacher")}
                  className={cn(
                    "p-6 rounded-xl border-2 transition-all text-center",
                    role === "teacher"
                      ? "border-primary bg-primary/10"
                      : "border-black/10 hover:border-primary/50"
                  )}
                  data-testid="button-role-teacher"
                >
                  <BookOpen className={cn(
                    "h-10 w-10 mx-auto mb-3",
                    role === "teacher" ? "text-primary" : "text-muted-foreground"
                  )} />
                  <div className="font-bold text-foreground">Teacher</div>
                  <div className="text-xs text-muted-foreground mt-1">Educator</div>
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
                data-testid="button-back"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!canProceed}
                className="flex-1"
                data-testid="button-next-step-2"
              >
                Continue <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-foreground font-medium">Choose your avatar</Label>
              <div className="grid grid-cols-4 gap-3 mt-4">
                {AVATAR_ICONS.map((icon) => (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => setSelectedIcon(icon.id)}
                    className={cn(
                      "h-14 w-14 rounded-xl border-2 transition-all flex items-center justify-center text-2xl",
                      selectedIcon === icon.id
                        ? "border-primary bg-primary/10 scale-110"
                        : "border-black/10 hover:border-primary/50"
                    )}
                    data-testid={`button-icon-${icon.id}`}
                    title={icon.label}
                  >
                    {icon.emoji}
                  </button>
                ))}
              </div>
            </div>
            {error && (
              <div className="text-sm text-red-600 bg-red-50 rounded-lg p-3 text-center" data-testid="text-error">
                {error}
              </div>
            )}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
                data-testid="button-back-2"
              >
                Back
              </Button>
              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="flex-1 bg-primary"
                data-testid="button-start-learning"
              >
                {isLoading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...</>
                ) : (
                  "Start Learning"
                )}
              </Button>
            </div>
          </motion.div>
        )}

        <p className="text-xs text-center text-muted-foreground mt-8">
          No password required. Your account is saved so you can return anytime.
        </p>
      </motion.div>
    </div>
  );
}
