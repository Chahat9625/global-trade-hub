import { useEffect, useState } from "react";
import { UserRole } from "../backend.d";
import { MOCK_LISTINGS } from "../data/mockData";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function ProfilePage() {
  const { identity, login } = useInternetIdentity();
  const { actor } = useActor();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  const [displayName, setDisplayName] = useState("");
  const [country, setCountry] = useState("India");
  const [role, setRole] = useState<UserRole>(UserRole.buyer);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isLoggedIn && actor) {
      actor
        .getCallerUserProfile()
        .then((profile) => {
          if (profile) {
            setDisplayName(profile.displayName);
            setCountry(profile.country);
            setRole(profile.role);
          }
        })
        .catch(() => {});
    }
  }, [isLoggedIn, actor]);

  const handleSave = async () => {
    if (!actor) return;
    setSaving(true);
    try {
      await actor.saveUserProfile(displayName, country, role);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const roleColors: Record<UserRole, string> = {
    [UserRole.buyer]: "text-blue-400 bg-blue-500/20 border-blue-500/30",
    [UserRole.seller]: "text-green-400 bg-green-500/20 border-green-500/30",
    [UserRole.importer]:
      "text-purple-400 bg-purple-500/20 border-purple-500/30",
  };

  const myListings = MOCK_LISTINGS.slice(0, 3);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="glass-card neon-border p-12 text-center max-w-md">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-white mb-3">Login Required</h2>
          <p className="text-slate-400 mb-6">
            Connect with Internet Identity to access your profile, manage
            listings, and track favorites.
          </p>
          <button
            type="button"
            onClick={login}
            className="glow-btn px-8 py-3 rounded-xl text-white font-semibold"
          >
            Connect with Internet Identity
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-white mb-8">
          My <span className="neon-text">Profile</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="glass-card neon-border p-6 text-center mb-4">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black text-black"
                style={{
                  background: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
                }}
              >
                {displayName ? displayName.slice(0, 2).toUpperCase() : "👤"}
              </div>
              <div className="text-lg font-bold text-white mb-1">
                {displayName || "Anonymous"}
              </div>
              <div className="text-sm text-slate-400 mb-3">{country}</div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${roleColors[role]}`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </span>
              <div className="mt-4 text-xs text-slate-600 break-all">
                {identity.getPrincipal().toString().slice(0, 20)}...
              </div>
            </div>

            <div className="glass-card p-4">
              <div className="text-xs text-slate-400 mb-3">Trade Stats</div>
              {[
                ["Listings", "3"],
                ["Favorites", "7"],
                ["Trades", "12"],
                ["Reviews", "24"],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="flex justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="text-sm font-semibold text-cyan-400">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4">Edit Profile</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-slate-400 mb-1">
                    Display Name
                  </div>
                  <input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name or business name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Country</div>
                  <input
                    id="country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Your country"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-2">Role</div>
                  <div className="flex gap-3">
                    {(
                      [
                        UserRole.buyer,
                        UserRole.seller,
                        UserRole.importer,
                      ] as UserRole[]
                    ).map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => setRole(r)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                          role === r
                            ? roleColors[r]
                            : "border-white/10 text-slate-400 hover:border-white/20"
                        }`}
                      >
                        {r === UserRole.buyer
                          ? "🛒"
                          : r === UserRole.seller
                            ? "💼"
                            : "🌍"}{" "}
                        {r.charAt(0).toUpperCase() + r.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    saved
                      ? "bg-green-500/20 border border-green-500/40 text-green-400"
                      : "glow-btn text-white"
                  }`}
                >
                  {saving ? "Saving..." : saved ? "✓ Saved!" : "Save Profile"}
                </button>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4">My Listings</h3>
              <div className="space-y-3">
                {myListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="flex items-center gap-3 p-3 bg-white/3 rounded-lg"
                  >
                    <span className="text-xl">{listing.flag}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {listing.productName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {listing.category} • {listing.country}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-cyan-400">
                      ${listing.priceUSD.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
