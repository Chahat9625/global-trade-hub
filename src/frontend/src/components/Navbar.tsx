import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navLinks = [
  { id: "home", label: "Home" },
  { id: "products", label: "Price Compare" },
  { id: "calculator", label: "Import Calc" },
  { id: "marketplace", label: "Marketplace" },
  { id: "analysis", label: "AI Analysis" },
  { id: "categories", label: "Categories" },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { identity, login, clear } = useInternetIdentity();
  const [menuOpen, setMenuOpen] = useState(false);
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(2,8,23,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(6,182,212,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <span className="text-2xl font-black neon-text tracking-tight">
              GTH
            </span>
            <span className="text-sm text-slate-400 hidden sm:block">
              Global Trade Hub
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === link.id
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                    : "text-slate-400 hover:text-cyan-400 hover:bg-white/5"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate("profile")}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10 transition-all"
                  data-ocid="nav.link"
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 flex items-center justify-center text-xs font-bold text-black">
                    {identity
                      .getPrincipal()
                      .toString()
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <span className="hidden sm:block">Profile</span>
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="px-3 py-2 text-sm text-slate-400 hover:text-red-400 transition-colors"
                  data-ocid="nav.link"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={login}
                className="glow-btn px-4 py-2 rounded-lg text-sm font-semibold text-white"
                data-ocid="nav.primary_button"
              >
                Connect Wallet
              </button>
            )}

            <button
              type="button"
              className="md:hidden p-2 text-slate-400"
              onClick={() => setMenuOpen(!menuOpen)}
              data-ocid="nav.toggle"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    menuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 pt-4 space-y-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm ${
                  currentPage === link.id
                    ? "text-cyan-400 bg-cyan-500/10"
                    : "text-slate-400"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
