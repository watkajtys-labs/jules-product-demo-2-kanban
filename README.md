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

Below is a clean breakdown of all files in this repository and their purpose:

| File / Path | Description |
| :--- | :--- |
| **[.env.example](./.env.example)** | Example environment variables. |
| **[.gitignore](./.gitignore)** | Specifies files and directories ignored by Git. |
| **[README.md](./README.md)** | Project documentation. |
| **[index.html](./index.html)** | The main HTML file where the React app mounts. |
| **[metadata.json](./metadata.json)** | Contains metadata about the project. |
| **[package.json](./package.json)** | Defines project dependencies and scripts. |
| **[package-lock.json](./package-lock.json)** | Locks dependency versions. |
| **[server.ts](./server.ts)** | The mock server providing REST API endpoints (`/api/columns`, `/api/tasks`). |
| **[tsconfig.json](./tsconfig.json)** | TypeScript configuration. |
| **[vite.config.ts](./vite.config.ts)** | Configuration for the Vite build tool. |
| **[src/App.tsx](./src/App.tsx)** | The monolithic React component containing the Kanban board interface and logic. |
| **[src/index.css](./src/index.css)** | Global styles and custom layout overrides. |
| **[src/main.tsx](./src/main.tsx)** | The entry point that hydrates the React application. |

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
