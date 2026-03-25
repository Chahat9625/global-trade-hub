import { useEffect, useState } from "react";
import { CATEGORIES, MOCK_LISTINGS, MOCK_PRODUCTS } from "../data/mockData";

interface HomePageProps {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<number>>(
    new Set(),
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number.parseInt(
              entry.target.getAttribute("data-section") || "0",
            );
            setVisibleSections((prev) => new Set([...prev, idx]));
          }
        }
      },
      { threshold: 0.15 },
    );
    for (const el of document.querySelectorAll("[data-section]")) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (q.length > 1) {
      const matches = MOCK_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.brand.toLowerCase().includes(q.toLowerCase()) ||
          p.category.toLowerCase().includes(q.toLowerCase()),
      )
        .map((p) => p.name)
        .slice(0, 6);
      setSuggestions(matches);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSearchSubmit = () => {
    setShowSuggestions(false);
    onNavigate("products");
  };

  const stats = [
    { label: "Countries", value: "180+", icon: "🌐" },
    { label: "Products Listed", value: "50K+", icon: "📦" },
    { label: "Active Traders", value: "12K+", icon: "👥" },
    { label: "Avg. Savings", value: "23%", icon: "💰" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, #06b6d4, transparent)",
              filter: "blur(60px)",
            }}
          />
          <div
            className="absolute top-40 right-1/4 w-96 h-96 rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, #8b5cf6, transparent)",
              filter: "blur(60px)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-cyan-400 border border-cyan-500/30 bg-cyan-500/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Live Price Data from 180+ Countries
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6">
            <span className="neon-text">Trade Globally.</span>
            <br />
            <span className="text-white">Buy </span>
            <span className="neon-text">Smarter.</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Compare product prices across 180+ countries, calculate exact import
            costs, and connect with verified global traders — all in one
            platform.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="flex items-center glass-card neon-border p-2 gap-2">
              <div className="flex-1 flex items-center gap-3 px-3">
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 text-cyan-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() =>
                    searchQuery.length > 1 && setShowSuggestions(true)
                  }
                  placeholder="Search products, brands, categories..."
                  className="flex-1 bg-transparent outline-none text-white placeholder-slate-500 text-base"
                  onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
                />
              </div>
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="glow-btn px-6 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap"
              >
                Search
              </button>
            </div>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 glass-card border border-white/10 overflow-hidden z-50">
                {suggestions.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => {
                      setSearchQuery(s);
                      setShowSuggestions(false);
                      onNavigate("products");
                    }}
                    className="block w-full text-left px-5 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-cyan-400 transition-colors border-b border-white/5 last:border-0"
                  >
                    <span className="text-cyan-500 mr-2">🔍</span>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {[
              "Tesla Model 3",
              "iPhone 15 Pro",
              "Rolex Watch",
              "Solar Panels",
            ].map((q) => (
              <button
                type="button"
                key={q}
                onClick={() => {
                  setSearchQuery(q);
                  onNavigate("products");
                }}
                className="px-3 py-1.5 text-xs text-slate-400 border border-white/10 rounded-full hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        data-section={0}
        className={`max-w-5xl mx-auto px-4 mb-24 transition-all duration-700 ${
          visibleSections.has(0)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center transition-all duration-300"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black neon-text">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section
        data-section={1}
        className={`max-w-7xl mx-auto px-4 mb-24 transition-all duration-700 delay-100 ${
          visibleSections.has(1)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">
            Browse by Category
          </h2>
          <p className="text-slate-400">
            Explore global prices across all major product industries
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3">
          {CATEGORIES.map((cat, i) => (
            <button
              type="button"
              key={cat.slug ?? cat.name}
              onClick={() => onNavigate("category", { slug: cat.slug })}
              className="glass-card p-4 text-center group cursor-pointer transition-all duration-300 hover:scale-105"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <div className="text-xs font-medium text-slate-300 group-hover:text-cyan-400 transition-colors leading-tight">
                {cat.name}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section
        data-section={2}
        className={`max-w-7xl mx-auto px-4 mb-24 transition-all duration-700 delay-200 ${
          visibleSections.has(2)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">
              Featured Comparisons
            </h2>
            <p className="text-slate-400 text-sm">
              Most searched products today
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("products")}
            className="text-cyan-400 text-sm hover:text-cyan-300 border border-cyan-500/30 px-4 py-2 rounded-lg hover:bg-cyan-500/10 transition-all"
          >
            View All →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_PRODUCTS.slice(0, 6).map((product, i) => {
            const minPrice = Math.min(
              ...product.countryPrices.map((cp) => cp.usdPrice),
            );
            const maxPrice = Math.max(
              ...product.countryPrices.map((cp) => cp.usdPrice),
            );
            const cheapest = product.countryPrices.find(
              (cp) => cp.usdPrice === minPrice,
            );
            return (
              <button
                type="button"
                key={product.id}
                onClick={() => onNavigate("products")}
                className="glass-card p-5 text-left group transition-all duration-300 hover:scale-[1.02]"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs text-cyan-400 font-medium">
                      {product.category}
                    </span>
                    <h3 className="font-semibold text-white mt-1 group-hover:text-cyan-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {product.brand}
                    </p>
                  </div>
                  <span className="text-2xl">
                    {CATEGORIES.find((c) => c.name === product.category)
                      ?.icon ?? "📦"}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                  <div>
                    <div className="text-xs text-slate-500">
                      Cheapest: {cheapest?.flag} {cheapest?.country}
                    </div>
                    <div className="text-lg font-bold text-green-400">
                      ${minPrice.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">
                      {product.countryPrices.length} countries
                    </div>
                    <div className="text-xs text-slate-400">
                      up to ${maxPrice.toLocaleString()}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Marketplace Preview */}
      <section
        data-section={3}
        className={`max-w-7xl mx-auto px-4 mb-24 transition-all duration-700 delay-300 ${
          visibleSections.has(3)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">
              Live Marketplace
            </h2>
            <p className="text-slate-400 text-sm">
              Connect with verified global traders
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("marketplace")}
            className="text-purple-400 text-sm hover:text-purple-300 border border-purple-500/30 px-4 py-2 rounded-lg hover:bg-purple-500/10 transition-all"
          >
            Explore →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_LISTINGS.filter((l) => l.isFeatured || l.isNew)
            .slice(0, 4)
            .map((listing) => (
              <button
                type="button"
                key={listing.id}
                className="glass-card p-4 group transition-all duration-300 hover:scale-[1.02] cursor-pointer text-left"
                onClick={() => onNavigate("marketplace")}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{listing.flag}</span>
                  <div>
                    <div className="text-xs text-slate-500">
                      {listing.country}
                    </div>
                    {listing.isFeatured && (
                      <span className="text-xs text-yellow-400 font-medium">
                        Featured
                      </span>
                    )}
                    {listing.isNew && (
                      <span className="text-xs text-green-400 font-medium">
                        New
                      </span>
                    )}
                  </div>
                </div>
                <h4 className="font-medium text-white text-sm mb-1 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {listing.productName}
                </h4>
                <div className="text-xs text-slate-500 mb-3">
                  {listing.sellerName}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">
                    ${listing.priceUSD.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-xs text-slate-400">
                      {listing.rating}
                    </span>
                  </div>
                </div>
              </button>
            ))}
        </div>
      </section>

      {/* CTA */}
      <section
        data-section={4}
        className={`max-w-4xl mx-auto px-4 mb-24 text-center transition-all duration-700 ${
          visibleSections.has(4)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="glass-card neon-border p-12">
          <h2 className="text-4xl font-black neon-text mb-4">
            Ready to Trade Globally?
          </h2>
          <p className="text-slate-400 mb-8">
            Join 12,000+ traders saving up to 40% on international purchases
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate("marketplace")}
              className="glow-btn px-8 py-4 rounded-xl font-semibold text-white"
            >
              Start Trading
            </button>
            <button
              type="button"
              onClick={() => onNavigate("calculator")}
              className="px-8 py-4 rounded-xl font-semibold text-slate-300 border border-white/20 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
            >
              Calculate Import Cost
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
