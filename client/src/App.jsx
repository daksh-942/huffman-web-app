import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TechnicalOverview from "./pages/TechnicalOverview";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />

        <BrowserRouter>

          {/* 🔹 Global Navbar */}
          <Navbar />

          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/overview" element={<TechnicalOverview />} />

            {/* Always keep this last */}
            <Route path="*" element={<NotFound />} />
          </Routes>

        </BrowserRouter>

      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;