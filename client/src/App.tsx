import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./hooks/use-theme";
import { queryClient } from "./lib/queryClient";
import Home from "./pages/home";
import Developer from "./pages/developer";
import LoginPage from "./pages/login";
import NotFound from "./pages/not-found";
import SqlTestPage from "./pages/sql-test";
import EmbedPage from "./pages/embed";
import GoogleSitesPage from "./pages/google-sites";
import GoogleSuitePage from "./pages/google-suite";
import { ThemeSynchronizer, ErrorBoundary } from "./components";
import { trackPageview, reportCoreWebVitals } from "./lib/gtag";
import { trackFirebaseEvent } from "./lib/firebase";

function App() {
  useEffect(() => {
    trackPageview(window.location.pathname + window.location.hash);
    trackFirebaseEvent("page_view", {
      page_path: window.location.pathname,
      page_title: document.title,
    });
    reportCoreWebVitals();
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ThemeSynchronizer />
          <TooltipProvider>
            <Router>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/developer" element={<Developer />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dev-login" element={<LoginPage />} />
                <Route path="/sql-test" element={<SqlTestPage />} />
                <Route path="/embed" element={<EmbedPage />} />
                <Route path="/embed/:widgetType" element={<EmbedPage />} />
                <Route path="/google-sites" element={<GoogleSitesPage />} />
                <Route path="/google-site" element={<GoogleSitesPage />} />
                <Route path="/google-suite" element={<GoogleSuitePage />} />
                <Route path="/google-optimization" element={<GoogleSuitePage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Router>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
