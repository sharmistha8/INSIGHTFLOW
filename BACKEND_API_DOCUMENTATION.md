# Proposed FastAPI contract

This document proposes a frontend/backend interface for the separately developed FastAPI application. These routes are **not known to exist and are not implemented here**. Align names, schemas, auth, and error responses with the backend team before wiring pages to these methods. Base URL: `VITE_API_BASE_URL` (default `http://localhost:8000`). JSON responses below are examples of the proposed shape, not actual responses.

## Common conventions

- Prefix proposed routes with `/api/v1`.
- Multipart dataset upload field: `file`.
- Use opaque string IDs for dataset and run resources.
- Return JSON errors such as `{"detail":"Readable explanation"}` with standard HTTP status codes.
- Define authentication and CORS policy with the backend owner before deployment.
- Avoid returning fabricated forecast accuracy. Include evaluation metrics only when actuals and predictions are aligned.

## Endpoints

| Method | Proposed path | Purpose |
| --- | --- | --- |
| `POST` | `/datasets/upload` | Accept CSV/XLSX file and create dataset |
| `GET` | `/datasets/{dataset_id}` | Dataset metadata, schema, row count, preview |
| `POST` | `/datasets/{dataset_id}/preprocess` | Profile or apply explicitly selected cleaning actions |
| `POST` | `/datasets/{dataset_id}/analysis` | Descriptive analysis and observed patterns |
| `GET` | `/datasets/{dataset_id}/visualizations/{chart}` | Chart-ready grouped data |
| `POST` | `/datasets/{dataset_id}/forecast` | Forecast with `horizon_days` |
| `POST` | `/datasets/{dataset_id}/reports` | Generate a report, e.g. PDF or CSV |
| `GET` | `/datasets/{dataset_id}/recommendations` | Evidence-linked business recommendations |
| `POST` | `/agents/runs` | Start coordinated multi-agent run |
| `GET` | `/agents/runs/{run_id}` | Status, agent stages, logs, results |
| `POST` | `/agents/runs/{run_id}/feedback` | Submit a follow-up analysis request |
| `GET` | `/health` | Readiness/connection check |

## Suggested payloads

### Upload

`POST /api/v1/datasets/upload` multipart form with `file`.

```json
{
  "dataset_id": "ds_123",
  "filename": "sales.csv",
  "row_count": 96,
  "column_count": 8,
  "columns": ["Order ID", "Order Date", "Product", "Category", "Quantity", "Unit Price", "Revenue", "Region"],
  "preview": []
}
```

### Preprocessing

`POST /api/v1/datasets/{dataset_id}/preprocess`

```json
{"profile_only": true, "remove_duplicates": false, "missing_values": "report"}
```

Return quality counts and transformations actually applied; make the distinction between preview and committed changes explicit.

### Analysis and visualization

Analysis should return values tied to the dataset and analysis run, with definitions and units. Example fields: `total_revenue`, `average_sales`, `product_rankings`, `monthly_revenue`, `category_revenue`, `data_warnings`, and `generated_at`. Visualization responses should return labels and numeric series suitable for charting.

### Forecast

`POST /api/v1/datasets/{dataset_id}/forecast`

```json
{"horizon_days": 30, "date_column": "Order Date", "value_column": "Revenue"}
```

Suggested response: `predictions` with date/value/lower/upper interval, model metadata, assumptions, and evaluation status. Set `evaluation` to `null` unless actual outcome data supports a valid comparison; include metric name, sample count, and evaluation interval when present.

### Report

`POST /api/v1/datasets/{dataset_id}/reports`

```json
{"format": "pdf", "sections": ["summary", "analysis", "forecast", "recommendations"]}
```

For binary reports return a file stream or a short-lived download URL, with content type and filename documented.

### Agents and recommendations

An agent run should report stage IDs, explicit statuses (`pending`, `running`, `completed`, `failed`), progress, timestamps, and logs. Mark simulated activity as simulated if the backend itself is also in a demo mode. Recommendations should include evidence references, assumptions, confidence/priority definitions, and impact estimates only when supported by a disclosed method.

## Frontend service modules

The service functions in `src/services/` currently call these proposed routes using Axios. Pages remain in local demo mode until integration code handles API availability, response mapping, authentication, cancellation, and errors.
