import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import StudentPerformance from "@/pages/StudentPerformance";
import PlacementPredictor from "@/pages/PlacementPredictor";
import ResumeAnalysis from "@/pages/ResumeAnalysis";
import SkillGap from "@/pages/SkillGap";
import TrendAnalyzer from "@/pages/TrendAnalyzer";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/performance" element={<StudentPerformance />} />
            <Route path="/placement" element={<PlacementPredictor />} />
            <Route path="/resume" element={<ResumeAnalysis />} />
            <Route path="/skill-gap" element={<SkillGap />} />
            <Route path="/trends" element={<TrendAnalyzer />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
