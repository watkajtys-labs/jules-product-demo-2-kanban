import React, { use } from "react";

const fetchDashboardData = () => new Promise((resolve) => setTimeout(() => resolve({ activeProjects: 12, upcomingDeadlines: 4 }), 800));
let dashboardPromise: Promise<any> | null = null;

export function DashboardView() {
  if (!dashboardPromise) dashboardPromise = fetchDashboardData();
  const data = use(dashboardPromise);

  return (
    <div className="flex-1 px-10 py-8 overflow-y-auto">
      <h2 className="editorial-title text-4xl font-bold italic tracking-tight mb-8">Dashboard Overview</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Active Projects</p>
          <p className="editorial-title text-5xl">{data.activeProjects}</p>
        </div>
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Upcoming Deadlines</p>
          <p className="editorial-title text-5xl">{data.upcomingDeadlines}</p>
        </div>
      </div>
    </div>
  );
}
