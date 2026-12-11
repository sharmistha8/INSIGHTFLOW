# InsightFlow — AI Business Analytics

A responsive React + Vite frontend for a final-year business intelligence project. It includes a client-side demonstration workspace and a FastAPI-ready service layer. It does not include a backend or execute real AI agents.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use **Explore demo workspace** on the login page. For a production build, run `npm run build`; `npm run preview` serves that build locally.

On Windows, you can also double-click `START_INSIGHTFLOW.bat`. It installs dependencies if needed, starts the Vite server, waits for it to respond, and opens the site in your browser. Do not open `index.html` directly; React module loading requires the Vite server.

## Demo mode

Demo mode is the default. It uses the included 96-row sample business dataset in browser memory. Upload CSV, XLSX, or XLS files up to 20 MB; parsing and preview happen in the browser. Local calculations power the dashboard, preprocessing review, charts, analysis, report PDF/CSV exports, and simulated agent workflow. The simulated forecast is explicitly illustrative. Forecast accuracy stays unavailable without actual evaluation data. No files are sent to a server.

To restore the included dataset, open **Upload dataset** and choose **Restore sample**.

## Connect FastAPI

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL=http://localhost:8000` (or the backend URL). Restart Vite after changing environment variables. The Axios client and service functions are in `src/services/`. The proposed request and response contracts are in [BACKEND_API_DOCUMENTATION.md](./BACKEND_API_DOCUMENTATION.md). The frontend does not yet switch its page flows to backend results; connect the service calls and map backend responses before treating an API integration as complete.

## Routes and features

- `/login` — email/password validation, visibility toggle, remember option, demo access.
- `/` — revenue and order KPIs, category and time charts, observations, recent activity.
- `/upload` — drag/drop and picker for CSV/XLS/XLSX, 20 MB validation, preview/search, schema and counts.
- `/preprocessing` — quality/completeness and duplicate review, read-only cleaning status.
- `/analysis` — descriptive metrics, product ranking, trends and available dimensions.
- `/forecasting` — period selector and clearly labeled illustrative projection; no fabricated accuracy.
- `/visualizations` — interactive bar, line, area and donut charts.
- `/reports` — local PDF summary and CSV source export.
- `/recommendations` — observations based on current category/product revenue with caveats.
- `/agents` — six-stage simulated workflow, status animation, progress, logs and local follow-up preview.
- `/settings` — profile, theme, API configuration status and app information.

## Project structure

```text
src/
  components/       # extension point for shared UI components
  data/             # included sample dataset
  layouts/           # extension point for layouts
  pages/             # route pages are currently composed in App.jsx
  services/          # Axios and backend service functions
  styles/             # responsive design system
  utils/              # extension point for data helpers
  App.jsx
  config.js
  main.jsx
public/
```

## Limitations

- Authentication is a local demo gate, not secure account management.
- Data remains in browser memory and is cleared on refresh; there is no persistence.
- Agent status, workflow, and forecast illustration are simulated/local. No AI model, orchestration, or FastAPI calls are running.
- The preprocessing view reports quality and review options but does not mutate source records.
- Analytics use common business column names (Revenue, Quantity, Order Date, Product, Category, Region); arbitrary schemas may need mapping.
- PDF output is a concise summary; advanced branded report layouts and large-file streaming are not included.
- No backend, database, model training, authorization, deployment, or automated test suite is included.
