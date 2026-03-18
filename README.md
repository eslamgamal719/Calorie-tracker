# 🔥 Calorie Tracker App

A React 19 single-page application for tracking daily calorie intake. Built with **Vite**, **React Router v7**, and **styled-components**, the app lets users log food entries by meal type, browse records by date, view details, and manage their calorie data — all through a clean, navigable interface.

---

## ✨ Features

- **Daily Calorie Tracking** — Log food items with meal type (Breakfast, Lunch, Dinner, Snack), food content, and calorie count.
- **Date-Based Browsing** — Filter and view calorie records for any specific date using an interactive date picker.
- **Record Details** — Click any record to view its full details (date, meal, content, calories).
- **Create New Records** — Add new food entries through a validated form with smart field validation.
- **Delete Records** — Remove entries directly from the record list with a single click.
- **Running Calorie Total** — See total calories consumed for the selected date, updated in real time as records are added or removed.
- **Smart Form Validation** — Uses `useReducer` for complex cross-field validation (e.g. sport entries require negative calories).
- **Auto-Focus on Errors** — Invalid form fields are automatically focused using refs.
- **Error Page with Auto-Redirect** — Graceful error handling with a countdown timer that auto-redirects to the home page.
- **Side Navigation** — Persistent side nav with active-link highlighting via `NavLink`.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI framework with hooks (`useState`, `useEffect`, `useReducer`, `useContext`, `useRef`, `useCallback`, `useMemo`) |
| **Vite** | 7 | Dev server, build tool, and HMR via `@vitejs/plugin-react-swc` |
| **React Router** | 7 | Client-side routing with nested routes, `NavLink`, `useNavigate`, `useParams` |
| **Styled Components** | 6 | Component-level CSS-in-JS styling |
| **CSS Modules** | — | Scoped styles for pages and components (`.module.css`) |
| **React Modal** | 3 | Accessible modal dialogs |

---

## 📁 Project Structure

```
packages/client/
├── src/
│   ├── common/                        # Reusable UI primitives
│   │   ├── Button.jsx                 # Primary/secondary button component
│   │   ├── FormInput.jsx              # Generic form input (text, number, date, select) with forwardRef
│   │   ├── SideNav.jsx                # Side navigation with NavLink active states
│   │   ├── StyledRecordCell.jsx       # Styled cell for calorie display
│   │   └── TextContent.jsx            # Simple text display wrapper
│   │
│   ├── components/
│   │   ├── edit/
│   │   │   └── Form.jsx              # Calorie record form with useReducer validation
│   │   └── records/
│   │       ├── Record.jsx             # Single record row (meal, food, calories, delete)
│   │       └── RecordList.jsx         # Record list with total calorie counter
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx            # Welcome page with "Track calories" link
│   │   ├── TrackPage.jsx              # Main view: date picker + record list + "Track Food" button
│   │   ├── DetailPage.jsx             # Single record detail view
│   │   ├── EditPage.jsx               # Create new calorie record (form + API call)
│   │   ├── ErrorPage.jsx              # Error page with countdown auto-redirect
│   │   └── PageLayout.jsx             # App shell: SideNav + Outlet + AppContextProvider
│   │
│   ├── utils/
│   │   ├── hooks/
│   │   │   ├── useLoadData.js         # Custom hook for fetching & transforming API data
│   │   │   └── useNavigateAfterCountDown.js  # Auto-navigate after countdown timer
│   │   └── utils.jsx                  # Utility functions (date parsing)
│   │
│   ├── App.jsx                        # Router configuration with nested routes
│   ├── AppContext.jsx                 # React Context for current date & total calories
│   ├── main.jsx                       # App entry point
│   ├── App.css                        # Global app styles
│   ├── App.module.css                 # App-level scoped styles
│   └── index.css                      # Base/reset styles
│
├── vite.config.js                     # Vite config with path aliases (@root, @common, @components, etc.)
├── eslint.config.js                   # ESLint configuration
└── package.json                       # Dependencies & scripts
```

---

## 🧭 Routing

The app uses **React Router v7** with nested routes:

| Route | Page | Description |
|---|---|---|
| `/` | `LandingPage` | Welcome page with a link to start tracking |
| `/track` | `TrackPage` | Browse records by date, view totals, add new entries |
| `/track/:recordId` | `DetailPage` | View full details of a single record |
| `/track/create` | `EditPage` | Form to create a new calorie record |
| `*` | `ErrorPage` | Error boundary with 10-second auto-redirect to home |

All pages are wrapped in `PageLayout`, which provides the `SideNav` and `AppContextProvider`.

---

## 🧩 Key React Patterns Used

### Context API (`AppContext`)
Global state shared across the app:
- `currentDate` / `setCurrentDate` — currently selected date
- `currentDateStr` — ISO-formatted date string
- `isDateValid` — validation flag
- `totalCalories` / `setTotalCalories` — running calorie total

### Custom Hooks
- **`useLoadData(url, type)`** — Handles data fetching with loading/error states. Supports both list (`"multiple"`) and single-record (`"single"`) modes. Auto-refetches when the URL changes. Returns `[data, loading, error, refreshFn]`.
- **`useNavigateAfterCountDown(seconds, link)`** — Starts a countdown timer and auto-navigates to the given route when it reaches zero. Returns the current counter value.

### useReducer for Form Validation
The `EditPage` and `Form` components use `useReducer` with a custom `formReducer` to manage **cross-field validation logic**:
- Food content of `"sport"` requires **negative** calories (calorie burn).
- All other food content requires **non-negative** calories.
- Fields are validated on blur, and invalid fields are auto-focused via `useRef`.

### forwardRef
`FormInput` uses `forwardRef` to expose the underlying `<input>` / `<select>` element to parent components, enabling imperative focus and value access.

---

## ⚙️ Path Aliases

Configured in `vite.config.js` for cleaner imports:

| Alias | Maps To |
|---|---|
| `@root` | `src/` |
| `@common` | `src/common/` |
| `@components` | `src/components/` |
| `@pages` | `src/pages/` |
| `@utils` | `src/utils/` |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

### Installation

```bash
# Clone the repository
git clone https://github.com/eslamgamal719/Calorie-tracker.git
cd Calorie-tracker

# Install all dependencies
npm install
```

### Running the App

```bash
# Start both client and server concurrently
npm start

# Or start only the client
npm run start:client
```

The client dev server runs at **`http://localhost:5173`** (Vite).

> **Note:** The app requires the backend server running on port `3000` for API calls. Use `npm start` to launch both together.

---

## 📝 License

ISC
