# Planora React Task Management Dashboard

## Requirements
- Node.js 18 or newer
- VS Code (recommended)

## Run locally
1. Extract `planora-react-dashboard.zip`.
2. Open the extracted `planora-react-dashboard` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

   npm install

5. After installation finishes, run:

   npm run dev

6. Open the local URL shown in the terminal (usually http://localhost:5173).

## React State Management used
- `useState`: counter, current page, profile draft, theme, filters and modal state.
- `useReducer`: add, edit, delete and toggle task actions.
- `useEffect`: save tasks, profile and theme to localStorage.
- `useMemo`: calculate task category summary.

## Files
- `index.html`: Vite HTML entry point.
- `src/main.jsx`: React entry point.
- `src/App.jsx`: React components, state management and app logic.
- `src/styles.css`: responsive light/dark styling.

Tasks, profile and appearance are saved in this browser using localStorage.
