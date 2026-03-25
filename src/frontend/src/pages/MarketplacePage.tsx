import { useState } from "react";
import { CATEGORIES, MOCK_LISTINGS } from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const STAR_INDICES = [0, 1, 2, 3, 4];

export function MarketplacePage() {
  const { identity, login } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedListing, setSelectedListing] = useState<
    (typeof MOCK_LISTINGS)[0] | null
  >(null);
  const [showListForm, setShowListForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...CATEGORIES.map((c) => c.name)];

  const filtered = MOCK_LISTINGS.filter(
    (l) => selectedCategory === "All" || l.category === selectedCategory,
  )
    .filter(
      (l) =>
        searchQuery === "" ||
        l.productName.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.priceUSD - b.priceUSD;
      if (sortBy === "price-desc") return b.priceUSD - a.priceUSD;
      if (sortBy === "rating") return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });

  const mockReviews = [
    {
      reviewer: "Ali Hassan",
      rating: 5,
      comment: "Excellent product, exactly as described. Fast shipping!",
      date: "2 days ago",
    },
    {
      reviewer: "Priya Sharma",
      rating: 4,
      comment: "Good quality, minor packaging damage but product is perfect.",
      date: "1 week ago",
    },
    {
      reviewer: "James Wilson",
      rating: 5,
      comment: "Best deal globally! Highly recommend this seller.",
      date: "2 weeks ago",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">
              Global <span className="neon-text">Marketplace</span>
            </h1>
            <p className="text-slate-400">
              Connect with verified sellers and importers worldwide
            </p>
          </div>
          <button
            type="button"
            onClick={() => (isLoggedIn ? setShowListForm(true) : login())}
            className="glow-btn px-5 py-2.5 rounded-lg font-semibold text-white text-sm"
          >
            + List a Product
          </button>
        </div>

        {/* Filters */}
        <div className="glass-card p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Search listings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 min-w-48 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50"
            />
            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 6).map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                    selectedCategory === cat
                      ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400"
                      : "border-white/10 text-slate-400 hover:border-white/20"
                  }`}
                >
                  {cat === "All" ? "All" : cat.split(" ")[0]}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-900 border border-white/20 text-white px-3 py-2 rounded-lg text-xs outline-none"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((listing) => (
            <button
              type="button"
              key={listing.id}
              className="glass-card p-4 cursor-pointer group transition-all duration-300 hover:scale-[1.02] text-left"
              onClick={() => setSelectedListing(listing)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{listing.flag}</span>
                  <div>
                    <div className="text-xs text-slate-500">
                      {listing.country}
                    </div>
                    <div className="flex gap-1 mt-0.5">
                      {listing.isFeatured && (
                        <span className="text-xs bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded font-medium">
                          Featured
                        </span>
                      )}
                      {listing.isNew && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-medium">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-lg">
                  {CATEGORIES.find((c) => c.name === listing.category)?.icon ??
                    "📦"}
                </span>
              </div>

              <h3 className="font-semibold text-white text-sm mb-1 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                {listing.productName}
              </h3>
              <p className="text-xs text-slate-500 mb-3 line-clamp-2">
                {listing.description}
              </p>

              <div className="text-xs text-slate-500 mb-3">
                by {listing.sellerName}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <div className="text-lg font-bold text-cyan-400">
                  ${listing.priceUSD.toLocaleString()}
                </div>
                <div className="flex items-center gap-1">
                  {STAR_INDICES.map((i) => (
                    <span
                      key={`star-${listing.id}-${i}`}
                      className={`text-xs ${i < Math.floor(listing.rating) ? "text-yellow-400" : "text-slate-600"}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="text-xs text-slate-400 ml-1">
                    ({listing.reviews})
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <div className="text-5xl mb-4">🔍</div>
            <p>No listings found. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Listing Detail Modal */}
      {selectedListing && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedListing(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedListing(null);
          }}
        >
          <div
            className="glass-card neon-border max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{selectedListing.flag}</span>
                <div>
                  <div className="text-sm text-slate-400">
                    {selectedListing.country}
                  </div>
                  <div className="text-xs text-cyan-400">
                    {selectedListing.category}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">
              {selectedListing.productName}
            </h2>
            <p className="text-sm text-slate-400 mb-4">
              {selectedListing.description}
            </p>

            <div className="flex items-center justify-between mb-4 p-4 bg-white/3 rounded-xl">
              <div>
                <div className="text-xs text-slate-500">Listed Price</div>
                <div className="text-2xl font-black text-cyan-400">
                  ${selectedListing.priceUSD.toLocaleString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Seller</div>
                <div className="text-sm font-medium text-white">
                  {selectedListing.sellerName}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-6">
              {STAR_INDICES.map((i) => (
                <span
                  key={`star-detail-${i}`}
                  className={`${i < Math.floor(selectedListing.rating) ? "text-yellow-400" : "text-slate-600"}`}
                >
                  ★
                </span>
              ))}
              <span className="text-sm text-slate-400 ml-1">
                {selectedListing.rating} ({selectedListing.reviews} reviews)
              </span>
            </div>

            <h3 className="font-semibold text-white mb-3">Recent Reviews</h3>
            <div className="space-y-3 mb-6">
              {mockReviews.map((r) => (
                <div key={r.reviewer} className="p-3 bg-white/3 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-white">
                      {r.reviewer}
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <span
                          key={`review-star-${r.reviewer}-${j}`}
                          className="text-xs text-yellow-400"
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">{r.comment}</p>
                  <div className="text-xs text-slate-600 mt-1">{r.date}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 glow-btn py-3 rounded-xl text-white font-semibold text-sm"
              >
                Contact Seller
              </button>
              <button
                type="button"
                onClick={() => (isLoggedIn ? null : login())}
                className="flex-1 py-3 rounded-xl font-semibold text-sm border border-white/20 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
              >
                {isLoggedIn ? "Add to Favorites" : "Login to Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List Product Modal */}
      {showListForm && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowListForm(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setShowListForm(false);
          }}
        >
          <div
            className="glass-card neon-border max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-white">List a Product</h2>
              <button
                type="button"
                onClick={() => setShowListForm(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3">
              {[
                {
                  label: "Product Name",
                  id: "field-product-name",
                  placeholder: "e.g. iPhone 15 Pro Max 256GB",
                },
                {
                  label: "Price (USD)",
                  id: "field-price-usd",
                  placeholder: "e.g. 1150",
                },
                {
                  label: "Description",
                  id: "field-description",
                  placeholder: "Describe your product...",
                },
              ].map((field) => (
                <div key={field.label}>
                  <label
                    htmlFor={field.id}
                    className="text-xs text-slate-400 mb-1 block"
                  >
                    {field.label}
                  </label>
                  {field.label === "Description" ? (
                    <textarea
                      id={field.id}
                      rows={3}
                      placeholder={field.placeholder}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50"
                    />
                  ) : (
                    <input
                      id={field.id}
                      type="text"
                      placeholder={field.placeholder}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50"
                    />
                  )}
                </div>
              ))}
              <select className="w-full bg-slate-900 border border-white/20 text-white px-3 py-2 rounded-lg text-sm outline-none">
                <option value="">Select Category</option>
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setShowListForm(false)}
              className="w-full glow-btn py-3 rounded-xl text-white font-semibold text-sm mt-5"
            >
              Submit Listing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
