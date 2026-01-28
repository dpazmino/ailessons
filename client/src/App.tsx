import { useState, useEffect } from "react";
import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import StudentDashboard from "@/pages/StudentDashboard";
import SkillTreePage from "@/pages/SkillTreePage";
import TeacherPortal from "@/pages/TeacherPortal";
import LessonPage from "@/pages/LessonPage";
import OnboardingPage from "@/pages/OnboardingPage";
import { getCurrentUser, UserProfile } from "@/lib/user";

function ProtectedRoute({ component: Component, user }: { component: React.ComponentType; user: UserProfile | null }) {
  if (!user) {
    return <Redirect to="/onboarding" />;
  }
  return <Component />;
}

function Router() {
  const [user, setUser] = useState<UserProfile | null>(() => getCurrentUser());
  const [location] = useLocation();

  useEffect(() => {
    const handleUserUpdate = () => {
      setUser(getCurrentUser());
    };
    
    window.addEventListener("user_updated", handleUserUpdate);
    return () => window.removeEventListener("user_updated", handleUserUpdate);
  }, []);

  if (!user && location !== "/onboarding") {
    return <Redirect to="/onboarding" />;
  }

  if (user && location === "/onboarding") {
    return <Redirect to={user.role === "teacher" ? "/teacher" : "/"} />;
  }

  return (
    <Switch>
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/">
        {() => <ProtectedRoute component={StudentDashboard} user={user} />}
      </Route>
      <Route path="/skill-tree">
        {() => <ProtectedRoute component={SkillTreePage} user={user} />}
      </Route>
      <Route path="/lesson">
        {() => <ProtectedRoute component={LessonPage} user={user} />}
      </Route>
      <Route path="/teacher">
        {() => <ProtectedRoute component={TeacherPortal} user={user} />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
