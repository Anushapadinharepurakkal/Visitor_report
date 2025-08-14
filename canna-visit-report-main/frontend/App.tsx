import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { AppInner } from "./components/AppInner";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <div className="font-inter">
      <QueryClientProvider client={queryClient}>
        <Router>
          <AppInner />
          <Toaster />
        </Router>
      </QueryClientProvider>
    </div>
  );
}
