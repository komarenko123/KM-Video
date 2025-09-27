// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import { useMetrika } from "@/hooks/useMetrika";

// Lazy load NotFound page
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function MetrikaTracker() {
  useMetrika(103946783);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider delayDuration={0}>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/">
        <MetrikaTracker />
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Section routes WITHOUT hashes */}
          <Route path="/advantages" element={<Index scrollTo="advantages" />} />
          <Route path="/services" element={<Index scrollTo="services" />} />
          <Route path="/mortgage-calculator" element={<Index scrollTo="mortgage-calculator" />} />
          <Route path="/partnership" element={<Index scrollTo="partnership" />} />
          <Route path="/contact" element={<Index scrollTo="contact" />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Загрузка...</p>
                </div>
              </div>
            }>
              <NotFound />
            </Suspense>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
