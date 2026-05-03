# 🖥️ Smart PC Bundle Builder

A modern, high-performance, scalable, and fully responsive React application designed to help users build their custom PCs. It features real-time budget tracking, an advanced incompatibility logic engine, state history management (Undo/Redo), and full SEO optimization.

---

## 📑 Table of Contents

- [Preview](#-preview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [API & Data Flow](#-api--data-flow)
- [How to Run the Project](#-how-to-run-the-project)
- [Architecture: Undo/Redo State Logic](#-architectural-approach-undoredo-state-logic)
- [Performance Optimizations](#-performance-optimizations)
- [Special Notes & Configurations](#-special-notes--advanced-configurations)
- [Future Improvements](#-future-improvements)

---

## 📸 Preview

![App Screenshot](public/images/screenshot-homepage.png)

---

## ✨ Key Features

### ⚙️ Core Features

- **Component-based PC Builder:** Categorized selections (CPU, GPU, RAM, Motherboard, etc.).
- **Real-time Budget Enforcement:** A strict $1000 limit with friendly warnings and a dynamic visual progress bar.
- **Smart Compatibility Engine:** Items have an `incompatibleWith` array. Selecting a component instantly and dynamically disables all incompatible items across the UI.
- **Undo / Redo History System:** Fully custom Undo/Redo functionality allowing users to safely navigate their build process history.
- **Persistent Build Storage:** Build cart summary tracks individual prices and the total cost in real-time.

### 🎨 UX Enhancements

- **Fully Responsive Design:** Mobile-first layout adaptation using Tailwind CSS and Ant Design.
- **Dark / Light Theme:** A cohesive design system powered by Ant Design's `ConfigProvider` with a seamless toggle switch.
- **Instant UI Updates:** Optimistic rendering for snappy interactions.
- **Live Budget Visualization:** Progress bar indicating used vs. remaining budget.

### 🧠 Advanced Features

- **API Simulation:** Mock backend persistence using `json-server`.
- **Export to PDF:** Users can download a visually appealing PDF of their final Build Summary and Cart.
- **Accessibility (a11y):** Full keyboard navigation (Tab, Enter, Space) and proper ARIA attributes for screen readers.
- **SEO Optimization & Sitemap:** Dynamic routing SEO tags and an automated `sitemap.xml` generated directly into the Vite build process.

---

## 💻 Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **UI Library:** Ant Design (antd) + Tailwind CSS
- **Data Fetching:** Axios + React Query (TanStack Query)
- **State Management:** Zustand
- **Backend Mocking:** json-server
- **Task Runner:** concurrently (to run Vite and json-server simultaneously)
- **Plugins:** `vite-plugin-sitemap`, `@rolldown/plugin-babel`

---

## 📁 Project Structure

```text
src/
├── components/   # Reusable UI components (ProductCard, FilterSidebar, SEO)
├── pages/        # Route components (Home, CategoryPage)
├── store/        # Zustand state management (Undo/Redo logic, Cart)
├── hooks/        # React Query hooks and custom logic hooks
├── services/     # API layer and Axios configurations
├── engine/       # Compatibility and budget calculation logic
└── lib/ | utils/        # Helper functions, formatting, and constants
```

---

## 🔄 API & Data Flow

The application follows a hybrid state management approach:

- **Zustand (Client State):** Handles UI state such as selected components, Undo/Redo history, and instant interactions.
- **React Query (Server State):** Manages API communication, caching, and synchronization with the mock backend.
- **json-server (Mock Backend):** Simulates a real REST API for persistence and testing.

### Flow:

1. User selects a component → Zustand updates instantly (Optimistic UI).
2. A mutation is triggered via React Query → API request is sent.
3. On success → cache is updated.
4. On failure → state rollback occurs.

_This ensures a smooth UX without unnecessary re-renders or blocking network calls._

---

## 🚀 How to Run the Project

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone <your-repository-url>
cd smart-bundle-builder
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Start Development Environment

Thanks to `concurrently`, you can start both the Vite development server and the `json-server` mock backend with a single command:

```bash
npm run dev:all
```

- **Frontend:** `http://localhost:5173`
- **Mock API:** `http://localhost:3000`

### 4. Build for Production

To create a production-ready build:

```bash
npm run build
```

_Note: The production build uses esbuild to automatically strip `console.log` statements for better performance and security._

---

## 📡 API Example (json-server)

### GET Items

```http
GET /items
```

**Sample Response:**

```json
{
  "id": "cpu-1",
  "name": "Ryzen 5 5600X",
  "category": "cpu",
  "price": 200,
  "incompatibleWith": ["mb-2"]
}
```

---

## 🧠 Architectural Approach: Undo/Redo State Logic

The Undo/Redo functionality is implemented using a **Command/History Stack Pattern**. Since the PC build involves complex interconnected states (budget, incompatibilities, selected items), keeping track of the state history efficiently is crucial.

**To prevent excessive memory usage, the history stack is capped to a fixed size (e.g., last 20 states).**

- **State Structure:**
  - `past`: An array of previous state snapshots.
  - `present`: The currently active state (the user's current build cart).
  - `future`: An array of states that were "undone".
- **Action:** Whenever a user adds or removes a component, the current `present` state is deeply cloned and pushed to the `past` array. The new selection becomes the `present`, and the `future` array is cleared.
- **Undo:** Moves the `present` state to the `future` array, and pops the last state from the `past` array to become the new `present`.
- **Redo:** Moves the `present` state to the `past` array, and pops the last state from the `future` array to become the new `present`.
- **Integration:** When the state "Undoes" to a previous configuration, the UI automatically recalculates the budget and incompatible items based on that restored state.

---

## 🚀 Performance Optimizations

- **Memoization:** Utilizing `useMemo` and `useCallback` to prevent unnecessary component re-renders.
- **Caching:** React Query caching & background refetching to reduce network payload.
- **Lazy Loading:** Code-splitting and lazy loading for application routes.
- **Debouncing:** Applied debounced filtering for search inputs to optimize rendering performance.
- **Clean Build:** Production build removes `console.log` and `debugger` via esbuild.

---

## 📝 Special Notes & Advanced Configurations

- **Sitemap & SEO Optimization:** A custom script (`scripts/sitemap-utils.ts`) fetches all dynamic products and categories from the API. During the `npm run build` process, Vite uses this script to dynamically generate `sitemap.xml` and `robots.txt`. _(Note: These files are only created during the build process inside the `dist` directory)._
- **Dynamic SEO Component:** Every Category and Product page utilizes a custom `<SEO />` component that dynamically injects meta titles and descriptions based on the fetched data to improve search engine indexing.

---
