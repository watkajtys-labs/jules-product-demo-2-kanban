<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Jules Learning Project - Kanban Board

Welcome to the Agile Velocity Kanban codebase. This application is developed as an end-to-end demo showcase for Jules.

In this iteration, we have a rapidly developed prototype where a monofile app.tsx has grown to several hundred lines of code.

We're going to give this to Jules to refactor into a more modular and maintainable codebase.

## High-Level Architecture
This application is structured as a full-stack development environment featuring a React frontend and a lightweight mock server:
- **Vite**: Provides high-performance module bundling and an instant local development experience.
- **React 19**: Serves as the core structural foundation for the UI.
- **Tailwind CSS v4**: Governs our design tokens, modern typography, and custom utility styles.
- **TypeScript**: Guarantees type safety across task schemas, column configurations, and component states.
- **Node.js + tsx**: Runs a custom HTTP server that simulates a backend API and manages in-memory state.

**Tailwind CSS v4**: We use Tailwind for all component styling. Please avoid writing custom CSS in `src/index.css` unless creating global utilities or specific theme overrides.
**Material Symbols**: Icons are loaded via Material Symbols. Use the `<span className="material-symbols-outlined">icon_name</span>` pattern.

## System Architecture
The following Mermaid diagram details the operational data flow and component structure across the Agile Velocity Kanban framework:

```mermaid
graph TD
    A["server.ts (API & Static Server)"] <--> B["src/App.tsx (Monolithic App Component)"]
    B --> C["Columns State"]
    B --> D["Tasks State"]
    B --> E["Drag & Drop Logic"]
    B --> F["Modals & Sidebar State"]
    A --> G["In-Memory Database"]
```

## Prototype Monolith with React 19 Features
While browsing the project, you will notice that the application logic is heavily centralized:
- **Monolithic Component**: Unlike the reference project which extracts state and views into dedicated folders, this project consolidates state, API calls, and UI rendering within `src/App.tsx`.
- **In-Memory Database**: The backend lives entirely in `server.ts`, maintaining columns and tasks state in memory. This allows for quick resets and isolated testing without database configuration overhead.
- **React 19 Data Loading**: Modernized with the `use()` hook resolving a module-level promise, removing traditional `useEffect` fetches for initial data. This demonstrates how to apply modern React 19 patterns even within a monolithic structure.

This architecture is intentional to simulate an early-stage product that is ready for architecture improvements and cleanup.

## File Breakdown

#### Core & Configuration
- **[server.ts](file:///Users/watkajtys/Downloads/agile-velocity-kanban/server.ts)**: The mock server providing standard REST-like endpoints (`/api/columns`, `/api/tasks`) and serving the compiled frontend assets in production mode.
- **[src/main.tsx](file:///Users/watkajtys/Downloads/agile-velocity-kanban/src/main.tsx)**: The entry point that hydrates the React application, now equipped with a `Suspense` boundary to support asynchronous data loading.
- **[src/App.tsx](file:///Users/watkajtys/Downloads/agile-velocity-kanban/src/App.tsx)**: The complete Kanban interface, handling drag-and-drop, modals, fetching operations, and responsive layouts.
- **[src/index.css](file:///Users/watkajtys/Downloads/agile-velocity-kanban/src/index.css)**: Encapsulates layout overrides, font imports, and utility styles.

### Prerequisites
- Node.js (v18 or higher recommended)

### Run Locally
1. Install application dependencies:
   ```bash
   npm install
   ```

2. Kickstart the local development server:
   ```bash
   npm run dev
   ```

3. Access the application locally at the port output by the server (typically `http://localhost:3000`).
