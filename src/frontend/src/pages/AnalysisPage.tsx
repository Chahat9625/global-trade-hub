import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  COST_BREAKDOWNS,
  type CountryComparison,
  DEMAND_INDEX_DATA,
  LITHIUM_BATTERY_COMPARISONS,
  PRICE_TREND_DATA,
  SHIPPING_CARRIERS,
} from "../data/analysisData";

const SEARCH_PRODUCTS = [
  "Lithium Batteries",
  "Steel Coils",
  "Solar Panels",
  "Semiconductors",
  "Copper Wire",
  "Pharmaceutical APIs",
  "Textile Yarn",
  "Auto Components",
];

const SOURCE_COUNTRIES = [
  "China",
  "Germany",
  "USA",
  "Japan",
  "India",
  "South Korea",
];
const CITIES: Record<string, string[]> = {
  China: ["Shanghai", "Shenzhen", "Beijing", "Guangzhou"],
  Germany: ["Hamburg", "Frankfurt", "Munich", "Berlin"],
  USA: ["Los Angeles", "New York", "Houston", "Chicago"],
  Japan: ["Tokyo", "Osaka", "Yokohama", "Nagoya"],
  India: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
  "South Korea": ["Seoul", "Busan", "Incheon", "Daejeon"],
};

function DemandBadge({ demand }: { demand: "High" | "Medium" | "Low" }) {
  const styles = {
    High: "bg-green-500/20 text-green-400 border-green-500/30",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Low: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-xs font-medium border ${styles[demand]}`}
    >
      {demand}
    </span>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-400 text-sm">
      {"★".repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? "½" : ""}{" "}
      <span className="text-slate-400">{rating}</span>
    </span>
  );
}

export function AnalysisPage() {
  const [searchQuery, setSearchQuery] = useState("Lithium Batteries");
  const [selectedCountry, setSelectedCountry] = useState("China");
  const [selectedCity, setSelectedCity] = useState("Shanghai");
  const [analyzed, setAnalyzed] = useState(true);
  const [selectedRow, setSelectedRow] = useState<CountryComparison>(
    LITHIUM_BATTERY_COMPARISONS[6],
  );
  const [showSuggestions, setShowSuggestions] = useState(false);

  const costBreakdown =
    COST_BREAKDOWNS[selectedRow.country] ?? COST_BREAKDOWNS.China;

  const handleAnalyze = () => {
    setAnalyzed(true);
    setSelectedRow(LITHIUM_BATTERY_COMPARISONS[6]);
  };

  const bestCountry = LITHIUM_BATTERY_COMPARISONS.find((c) => c.isBest);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Search Bar Row */}
        <div className="glass-card p-4" data-ocid="analysis.panel">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                placeholder="Enter product name (e.g. Lithium Batteries, Steel Coils...)"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                data-ocid="analysis.search_input"
              />
              {showSuggestions && (
                <div className="absolute top-full mt-1 left-0 right-0 z-50 glass-card border border-white/10 rounded-lg overflow-hidden">
                  {SEARCH_PRODUCTS.filter((p) =>
                    p.toLowerCase().includes(searchQuery.toLowerCase()),
                  ).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => {
                        setSearchQuery(p);
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <select
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedCity(CITIES[e.target.value]?.[0] ?? "");
              }}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500/50"
              data-ocid="analysis.select"
            >
              {SOURCE_COUNTRIES.map((c) => (
                <option key={c} value={c} className="bg-slate-900">
                  {c}
                </option>
              ))}
            </select>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500/50"
              data-ocid="analysis.select"
            >
              {(CITIES[selectedCountry] ?? []).map((c) => (
                <option key={c} value={c} className="bg-slate-900">
                  {c}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAnalyze}
              className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-green-500 hover:bg-green-400 text-black transition-all duration-200 shadow-lg shadow-green-500/20"
              data-ocid="analysis.primary_button"
            >
              Analyze
            </button>
          </div>
        </div>

        {analyzed && (
          <>
            {/* Breadcrumb Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white font-medium">
                  {searchQuery}
                </span>
                <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded border border-green-500/30">
                  Germany
                </span>
                <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs rounded border border-cyan-500/30">
                  HS: 850710
                </span>
              </div>
              <div className="text-sm text-slate-400">
                Base Price:{" "}
                <span className="text-white font-semibold">$1,250</span> per
                unit
              </div>
            </div>

            {/* KPI Cards */}
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              data-ocid="analysis.panel"
            >
              <div className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center text-lg">
                    💵
                  </div>
                  <span className="text-xs text-slate-400">
                    Total Landed Cost
                  </span>
                </div>
                <div className="text-2xl font-bold text-white">$2,754</div>
              </div>
              <div className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-teal-500/20 flex items-center justify-center text-lg">
                    📈
                  </div>
                  <span className="text-xs text-slate-400">Market Demand</span>
                </div>
                <div className="text-2xl font-bold text-teal-400">High</div>
              </div>
              <div className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center text-lg">
                    📦
                  </div>
                  <span className="text-xs text-slate-400">
                    Products Tracked
                  </span>
                </div>
                <div className="text-2xl font-bold text-orange-400">8</div>
              </div>
              <div className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center text-lg">
                    📅
                  </div>
                  <span className="text-xs text-slate-400">Est. Delivery</span>
                </div>
                <div className="text-2xl font-bold text-purple-400">
                  19 days
                </div>
              </div>
            </div>

            {/* Main Two-Column Section */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Country Comparison Table */}
              <div
                className="lg:col-span-2 glass-card p-5"
                data-ocid="analysis.table"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-white">
                    Country Comparison
                  </h2>
                  {bestCountry && (
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30 font-medium">
                      🏆 Best {bestCountry.country}
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-slate-500 text-xs">
                        <th className="text-left pb-3 pr-4">Country</th>
                        <th className="text-right pb-3 px-3">Duty</th>
                        <th className="text-right pb-3 px-3">Tax</th>
                        <th className="text-right pb-3 px-3">Shipping</th>
                        <th className="text-right pb-3 px-3">Total</th>
                        <th className="text-center pb-3 pl-3">Demand</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LITHIUM_BATTERY_COMPARISONS.map((row, i) => (
                        <tr
                          key={row.country}
                          onClick={() => setSelectedRow(row)}
                          onKeyDown={(e) =>
                            e.key === "Enter" && setSelectedRow(row)
                          }
                          tabIndex={0}
                          className={`border-b border-white/5 cursor-pointer transition-colors ${
                            selectedRow.country === row.country
                              ? "bg-cyan-500/10"
                              : "hover:bg-white/5"
                          }`}
                          data-ocid={`analysis.row.item.${i + 1}`}
                        >
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{row.flag}</span>
                              <span
                                className={
                                  row.isBest
                                    ? "text-green-400 font-medium"
                                    : "text-slate-300"
                                }
                              >
                                {row.country}
                              </span>
                              {row.isBest && (
                                <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-xs rounded">
                                  Best
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right text-slate-300">
                            {row.duty}%
                          </td>
                          <td className="py-3 px-3 text-right text-slate-300">
                            {row.tax}%
                          </td>
                          <td className="py-3 px-3 text-right text-slate-300">
                            ${row.shipping.toLocaleString()}
                          </td>
                          <td className="py-3 px-3 text-right font-semibold text-white">
                            ${row.total.toLocaleString()}
                          </td>
                          <td className="py-3 pl-3 text-center">
                            <DemandBadge demand={row.demand} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Cost Breakdown */}
                <div className="glass-card p-5" data-ocid="analysis.card">
                  <h2 className="text-base font-semibold text-white mb-4">
                    Cost Breakdown —{" "}
                    <span className="text-cyan-400">{selectedRow.country}</span>
                  </h2>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Base Price</span>
                      <span className="text-white">
                        ${costBreakdown.basePrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Import Duty {costBreakdown.importDutyPct}%
                      </span>
                      <span className="text-orange-400">
                        ${costBreakdown.importDuty.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Customs Charges {costBreakdown.customsChargesPct}%
                      </span>
                      <span className="text-yellow-400">
                        ${costBreakdown.customsCharges.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        GST/VAT {costBreakdown.gstVatPct}%
                      </span>
                      <span className="text-purple-400">
                        ${costBreakdown.gstVat.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Shipping Cost</span>
                      <span className="text-cyan-400">
                        ${costBreakdown.shippingCost.toFixed(2)}
                      </span>
                    </div>
                    <div className="border-t border-white/10 pt-2.5 mt-1 flex justify-between">
                      <span className="text-white font-semibold">
                        Total Landed Cost
                      </span>
                      <span className="text-green-400 font-bold text-base">
                        ${costBreakdown.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* User Profile */}
                <div className="glass-card p-5" data-ocid="analysis.card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 flex items-center justify-center text-sm font-bold text-black">
                      AC
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Alex Chen
                      </div>
                      <div className="text-xs text-slate-400">
                        Import Solutions Ltd.
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400">
                    <div className="flex justify-between">
                      <span>Location</span>
                      <span className="text-white">🇸🇬 Singapore, SG</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Budget</span>
                      <span className="text-green-400 font-medium">
                        $258,888 / quarter
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Demand Trends */}
            <div className="glass-card p-6" data-ocid="analysis.panel">
              <h2 className="text-sm font-semibold text-slate-400 tracking-widest uppercase mb-5">
                Price &amp; Demand Trends — {searchQuery}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs text-slate-500 mb-3 uppercase tracking-wider">
                    Price Trend (USD)
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart
                      data={PRICE_TREND_DATA}
                      margin={{ top: 5, right: 5, bottom: 0, left: -20 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        domain={["auto", "auto"]}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "#0f172a",
                          border: "1px solid rgba(6,182,212,0.3)",
                          borderRadius: "8px",
                          color: "#e2e8f0",
                        }}
                        labelStyle={{ color: "#94a3b8" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#06b6d4"
                        strokeWidth={2}
                        dot={{ fill: "#06b6d4", r: 3 }}
                        activeDot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="text-xs text-slate-500 mb-3 uppercase tracking-wider">
                    Demand Index
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart
                      data={DEMAND_INDEX_DATA}
                      margin={{ top: 5, right: 5, bottom: 0, left: -20 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "#0f172a",
                          border: "1px solid rgba(6,182,212,0.3)",
                          borderRadius: "8px",
                          color: "#e2e8f0",
                        }}
                        labelStyle={{ color: "#94a3b8" }}
                      />
                      <Bar
                        dataKey="demand"
                        fill="#0891b2"
                        radius={[3, 3, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bottom Two-Column Section */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* AI-Powered Insights */}
              <div className="glass-card p-5" data-ocid="analysis.panel">
                <h2 className="text-base font-semibold text-white mb-4">
                  AI-Powered Insights
                </h2>
                <div className="space-y-3">
                  <div className="flex gap-3 p-3 rounded-lg bg-green-500/5 border border-green-500/15">
                    <span className="text-xl mt-0.5">✅</span>
                    <div>
                      <div className="text-xs font-semibold text-green-400 mb-1">
                        AI Recommendation
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Based on current tariffs and shipping costs, importing{" "}
                        {searchQuery} from UAE offers the lowest total landed
                        cost with competitive delivery times.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/15">
                    <span className="text-xl mt-0.5">📊</span>
                    <div>
                      <div className="text-xs font-semibold text-cyan-400 mb-1">
                        Demand Prediction
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Market demand for {searchQuery} is projected to remain
                        strong over the next quarter. Consider increasing
                        inventory levels.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 rounded-lg bg-orange-500/5 border border-orange-500/15">
                    <span className="text-xl mt-0.5">⏰</span>
                    <div>
                      <div className="text-xs font-semibold text-orange-400 mb-1">
                        Best Time to Import
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Historical data suggests Q1 and Q3 typically offer 8–12%
                        lower shipping rates due to reduced seasonal demand on
                        major trade routes.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/15">
                    <span className="text-xl mt-0.5">⚠️</span>
                    <div>
                      <div className="text-xs font-semibold text-red-400 mb-1">
                        Price Alert
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {searchQuery} prices have fluctuated ±15% in the past 6
                        months. Setting up price alerts could save 5–10% on bulk
                        orders.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping & Logistics */}
              <div className="glass-card p-5" data-ocid="analysis.panel">
                <h2 className="text-base font-semibold text-white mb-4">
                  Shipping &amp; Logistics
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-xs text-slate-400 mb-1">
                      Est. Delivery
                    </div>
                    <div className="text-xl font-bold text-purple-400">
                      18 days
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-xs text-slate-400 mb-1">
                      Shipping Cost
                    </div>
                    <div className="text-xl font-bold text-cyan-400">
                      ${selectedRow.shipping.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">
                    Top Carriers
                  </div>
                  <div className="space-y-2.5">
                    {SHIPPING_CARRIERS.map((carrier, i) => (
                      <div
                        key={carrier.name}
                        className="flex items-center justify-between"
                        data-ocid={`analysis.row.item.${i + 1}`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-xs font-bold text-cyan-400">
                            {carrier.name[0]}
                          </div>
                          <span className="text-sm text-slate-300">
                            {carrier.name}
                          </span>
                        </div>
                        <StarRating rating={carrier.rating} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
