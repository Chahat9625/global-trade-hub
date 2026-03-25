import { useState } from "react";
import { Navbar } from "./components/Navbar";
import {
  CursorGlow,
  ParticleBackground,
} from "./components/ParticleBackground";
import { AnalysisPage } from "./pages/AnalysisPage";
import { CalculatorPage } from "./pages/CalculatorPage";
import { CategoryPage } from "./pages/CategoryPage";
import { HomePage } from "./pages/HomePage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProfilePage } from "./pages/ProfilePage";

const footerLinks = [
  { label: "Home", page: "home" },
  { label: "Price Compare", page: "products" },
  { label: "Import Calculator", page: "calculator" },
  { label: "Marketplace", page: "marketplace" },
  { label: "Analysis", page: "analysis" },
  { label: "Categories", page: "categories" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [pageParams, setPageParams] = useState<Record<string, string>>({});

  const handleNavigate = (page: string, params?: Record<string, string>) => {
    setCurrentPage(page);
    setPageParams(params ?? {});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    if (currentPage.startsWith("category/")) {
      const slug = currentPage.replace("category/", "");
      return <CategoryPage slug={slug} onNavigate={handleNavigate} />;
    }
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "products":
        return <ProductsPage />;
      case "calculator":
        return <CalculatorPage />;
      case "marketplace":
        return <MarketplacePage />;
      case "profile":
        return <ProfilePage />;
      case "categories":
        return <CategoryPage onNavigate={handleNavigate} />;
      case "category":
        return (
          <CategoryPage slug={pageParams.slug} onNavigate={handleNavigate} />
        );
      case "analysis":
        return <AnalysisPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="animated-bg min-h-screen relative">
      <ParticleBackground />
      <CursorGlow />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="relative z-10">{renderPage()}</main>
      <footer className="relative z-10 border-t border-white/5 py-8 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-4">
            {footerLinks.map((link) => (
              <button
                type="button"
                key={link.page}
                onClick={() => handleNavigate(link.page)}
                className="text-sm text-slate-500 hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="neon-text text-xl font-black mb-2">
            Global Trade Hub
          </div>
          <p className="text-xs text-slate-600">
            Making global trade accessible, transparent, and intelligent. ©{" "}
            {new Date().getFullYear()} GTH Platform
          </p>
        </div>
      </footer>
    </div>
  );
}
