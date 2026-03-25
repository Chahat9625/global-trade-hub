# Global Trade Hub

## Current State
The app has 6 pages: Home, ProductsPage (price comparison with bar charts), CalculatorPage (import cost calculator), MarketplacePage, CategoryPage, ProfilePage. The design uses dark glassmorphism with neon cyan/purple gradient.

## Requested Changes (Diff)

### Add
- New `AnalysisPage` component: a comprehensive product analysis dashboard closely matching the uploaded screenshot
  - Search bar with product name input, country selector, city selector, and "Analyze" button
  - Product breadcrumb with HS code badge
  - KPI cards row: Total Landed Cost, Market Demand (High/Medium/Low badge), Products Tracked, Est. Delivery
  - Two-column layout:
    - Left: Country Comparison table (Country, Duty%, Tax%, Shipping, Total, Demand badge)
    - Right: Cost Breakdown panel for selected source country (line items: base price, import duty, customs charges, GST/VAT, shipping cost, total landed cost)
  - User Profile card (name, company, location, budget)
  - Price & Demand Trends section: line chart for price over months + bar chart for demand index
  - AI-Powered Insights section: 4 insight cards (Recommendation, Demand Prediction, Best Time to Import, Price Alert)
  - Shipping & Logistics panel: est. delivery days, shipping cost, top carriers list with star ratings
- Add "Analysis" nav link to Navbar and App routing
- Add Lithium Batteries as a mock product in mockData.ts to support the demo

### Modify
- Navbar: add "Analysis" link
- App.tsx: add route for "analysis" page
- mockData.ts: add Lithium Batteries product with country prices, demand data, trend data

### Remove
- Nothing removed

## Implementation Plan
1. Extend mockData.ts with Lithium Batteries product, demand levels per country, mock price trend data (12 months), demand index (12 months), shipping carrier data
2. Create `src/frontend/src/pages/AnalysisPage.tsx` implementing full dashboard matching the screenshot
3. Use recharts (already available via shadcn chart) for LineChart (price trend) and BarChart (demand index)
4. Wire country/city selectors to update cost breakdown panel
5. Add nav link and route in App.tsx + Navbar.tsx
