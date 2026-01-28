import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import StudentDashboard from "@/pages/StudentDashboard";
import SkillTreePage from "@/pages/SkillTreePage";
import TeacherPortal from "@/pages/TeacherPortal";
import LessonPage from "@/pages/LessonPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={StudentDashboard} />
      <Route path="/skill-tree" component={SkillTreePage} />
      <Route path="/lesson" component={LessonPage} />
      <Route path="/teacher" component={TeacherPortal} />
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
