# Nexus AI Dashboard

An AI-powered analytics dashboard built with React, Vite, Recharts, and Tailwind CSS. Features real-time KPIs, interactive charts, live activity feeds, AI-generated insights, and a conversational AI assistant for exploring your data.

## Tech Stack

- **React 19** — Component-based UI with hooks
- **Vite 8** — Lightning-fast dev server and build tool
- **Tailwind CSS** — Utility-first styling via @tailwindcss/vite plugin
- **Recharts** — Composable charting library for React
- **Lucide React** — Beautiful icon set

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The dashboard will be available at `http://localhost:5173`

## Features

### 1. KPI Overview Cards
- Total Revenue, Active Users, Total Orders, Conversion Rate
- Real-time trend indicators with positive/negative deltas
- Responsive grid layout

### 2. Revenue Trend (Area Chart)
- Monthly revenue and user growth visualization
- Gradient fills for visual clarity
- Interactive tooltips on hover

### 3. Sales by Category (Donut Chart)
- Distribution across Electronics, Clothing, Home & Garden, Sports, Other
- Percentage breakdown with legend

### 4. Monthly Orders (Bar Chart)
- Order volume per month
- Clean bar visualization with rounded corners

### 5. Live Activity Feed
- Real-time feed of orders, alerts, AI insights, and campaign milestones
- Status indicators (success, warning, info)
- Auto-updating timestamps

### 6. AI-Generated Insights
- Revenue forecasting with confidence scores
- Customer behavior analysis
- Anomaly detection alerts
- Expandable cards for full details

### 7. AI Chat Assistant
- Conversational interface for querying analytics data
- Simulated AI responses about revenue, channels, retention, etc.
- Accessible via the "Ask AI" button in the header

## Project Structure

```
src/
├── App.jsx          — Main dashboard component with all charts & UI
├── main.jsx         — React entry point
├── index.css        — Tailwind imports & base styles
└── assets/          — Static assets
```

## Building for Production

```bash
npm run build
```

Output is generated in the `dist/` folder, ready for deployment to any static hosting provider (Vercel, Netlify, Cloudflare Pages, etc.).

## Configuration

- **Vite config**: `vite.config.js` — React + Tailwind plugins
- **Dev server**: Port 5173, accessible on all interfaces (`host: true`)
- **Build output**: `dist/` directory

## License

MIT
