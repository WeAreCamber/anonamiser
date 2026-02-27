# Technical Architecture Document: A-non-AI-miser

## 1. Overview
The application will be a Single Page Application (SPA) built with React, deployed on Cloudflare Pages. It will use Cloudflare D1 (SQLite) for storing blog posts ("rants") and sidebar items.

## 2. Tech Stack
- **Frontend**: React (Vite template).
- **Styling**: Tailwind CSS (configured to look "ugly" and retro).
- **Hosting**: Cloudflare Pages.
- **Database**: Cloudflare D1.
- **Backend/API**: Cloudflare Pages Functions (serverless functions to access D1).

## 3. Project Structure
```
/
├── src/
│   ├── components/      # Reusable UI components (Sidebar, Rant, Header)
│   ├── pages/           # Page components (Home, About)
│   ├── api/             # API client code
│   └── App.tsx          # Main router and layout
├── functions/           # Cloudflare Pages Functions
│   └── api/
│       ├── rants.ts     # GET /api/rants
│       └── sidebar.ts   # GET /api/sidebar
├── wrangler.toml        # Cloudflare configuration
└── package.json
```

## 4. Database Schema (D1)

### Table: `rants`
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key |
| title | TEXT | Title of the rant |
| content | TEXT | The main text |
| created_at | TEXT | ISO timestamp |
| slug | TEXT | URL friendly slug |

### Table: `sidebar_hates`
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key |
| item | TEXT | The thing being hated |

## 5. UI/UX Design System
- **Colors**:
  - Background: `#FFF8DC` (Cornsilk) or `#C0C0C0` (Windows 95 Grey)
  - Text: `#000000`
  - Links: `#0000FF` (Unvisited), `#800080` (Visited)
- **Typography**: `Times New Roman`, `Courier New`.
- **Borders**: Beveled borders (CSS `border-style: outset/inset`).

## 6. API Endpoints (Cloudflare Functions)
- `GET /api/rants`: Fetch list of rants (latest first).
- `GET /api/rants/:slug`: Fetch a specific rant.
- `GET /api/sidebar`: Fetch the list of hated items.
