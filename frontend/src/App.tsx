import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollManager } from "@/components/ScrollManager";
import { CustomCursor } from "@/components/CustomCursor";
import { Home } from "@/pages/Home";
import { ComingSoon } from "@/pages/ComingSoon";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <ScrollManager />
      <CustomCursor />
      <div className="flex min-h-svh flex-col bg-page">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-page"
        >
          Skip to content
        </a>
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main id="main" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="*" element={<ComingSoon />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
