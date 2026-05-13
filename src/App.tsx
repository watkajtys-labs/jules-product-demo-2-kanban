import React, { use, Suspense } from "react";
import { StoreProvider } from "./store/StoreContext";
import { RouterProvider, useRouter } from "./router/RouterContext";
import { Layout } from "./modules/Core/Layout";
import { ModuleLoader } from "./modules/Core/ModuleLoader";
import { BoardsView } from "./modules/Board/BoardsView";
import { AnalyticsView } from "./modules/Analytics/AnalyticsView";
import { DashboardView } from "./modules/Dashboard/DashboardView";
import { BacklogView } from "./modules/Backlog/BacklogView";
import { TeamView } from "./modules/Team/TeamView";
import { Column, Task } from "./types";

const initialDataPromise = Promise.all([
  fetch("/api/columns").then((res) => res.json() as Promise<Column[]>),
  fetch("/api/tasks").then((res) => res.json() as Promise<Task[]>),
]);

function AppRoutes() {
  const { path } = useRouter();

  let content;
  switch (path) {
    case "/":
    case "/boards":
      content = <BoardsView />;
      break;
    case "/dashboard":
      content = <DashboardView />;
      break;
    case "/backlog":
      content = <BacklogView />;
      break;
    case "/team":
      content = <TeamView />;
      break;
    case "/analytics":
      content = <AnalyticsView />;
      break;
    default:
      content = <BoardsView />;
  }

  return (
    <Layout>
      <Suspense fallback={<ModuleLoader />}>
        {content}
      </Suspense>
    </Layout>
  );
}

export default function App() {
  const [initialColumns, initialTasks] = use(initialDataPromise);

  return (
    <StoreProvider initialColumns={initialColumns} initialTasks={initialTasks}>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </StoreProvider>
  );
}
