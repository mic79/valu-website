import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ValuHome from "./pages/ValuHome";
import Home from "./pages/Home";
import FinanceHome from "./pages/FinanceHome";
import { PrivacyPage, TermsPage } from "./pages/LegalPage";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={ValuHome} />
      <Route path={"/groceries"} component={Home} />
      <Route path={"/groceries/"} component={Home} />
      <Route path={"/finance"} component={FinanceHome} />
      <Route path={"/finance/"} component={FinanceHome} />
      <Route path={"/privacy"} component={PrivacyPage} />
      <Route path={"/privacy/"} component={PrivacyPage} />
      <Route path={"/terms"} component={TermsPage} />
      <Route path={"/terms/"} component={TermsPage} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

// The pages are separate HTML files on GitHub Pages, so a link such as /groceries/#faq
// does a full page load. Scroll to the section once the page has rendered.
function useScrollToHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    return () => window.clearTimeout(timer);
  }, []);
}

function App() {
  useScrollToHashOnLoad();
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
