import React from 'react'
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Layout from "./components/Layout"
import Index from "./pages/Index"
import Projects from "./pages/Projects"
import ProjectDetail from "./pages/ProjectDetail"
import Insights from "./pages/Insights"
import InsightDetail from "./pages/InsightDetail"
import About from "./pages/About"
import AI from "./pages/AI"
import Experience from "./pages/Experience"
import Packages from "./pages/Packages"
import ConsultingForm from "./pages/ConsultingForm"
import UltiroBrandingProject from "./pages/UltiroBrandingProject"
import EQIROBrandingProject from "./pages/EQIROBrandingProject"
import MajesticqBrandingProject from "./pages/MajesticqBrandingProject"
import Alaser4x4Project from "./pages/Alaser4x4Project"
import KhalifaProject from "./pages/KhalifaProject"
import PortfolioDetailPage from "./pages/PortfolioDetail"
import Portfolio from "./pages/Portfolio"
import VideoPortfolio from './pages/VideoPortfolio';
import { useAlternatingFavicon } from './hooks/useAlternatingFavicon'

// @ts-ignore - Ignore TypeScript errors for these imports
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// @ts-ignore - Ignore TypeScript errors for this import
import { HelmetProvider } from 'react-helmet-async'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

// Create a simple fallback component
const Fallback = () => <div className="p-4">Loading...</div>

function App() {
  // Initialize the alternating favicon
  useAlternatingFavicon();

  return (
    // @ts-ignore - Ignore TypeScript errors for JSX elements
    <HelmetProvider context={{}}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          {/* @ts-ignore - Ignore TypeScript errors for JSX elements */}
          <BrowserRouter>
            <Layout>
              {/* @ts-ignore - Ignore TypeScript errors for JSX elements */}
              <Routes>
                {/* @ts-ignore - Ignore TypeScript errors for JSX elements */}
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/khalifa" element={<KhalifaProject />} />
                <Route path="/projects/ultiro-branding" element={<UltiroBrandingProject />} />
                <Route path="/projects/majesticq-branding" element={<MajesticqBrandingProject />} />
                <Route path="/projects/eqiro-branding" element={<EQIROBrandingProject />} />
                <Route path="/projects/video-portfolio" element={<VideoPortfolio />} />
                <Route path="/projects/alaser4x4" element={<Alaser4x4Project />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:folderName" element={<PortfolioDetailPage />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/insights/:slug" element={<InsightDetail />} />
                <Route path="/ai" element={<AI />} />
                <Route path="/consulting" element={<ConsultingForm />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  )
}

export default App
