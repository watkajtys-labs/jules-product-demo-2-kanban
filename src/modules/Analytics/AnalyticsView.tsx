import React, { use } from "react";

const fetchAnalyticsData = () => new Promise((resolve) => setTimeout(() => resolve({ velocity: 84, completionRate: 92, activeSprints: 3 }), 800));
let analyticsPromise: Promise<any> | null = null;

export function AnalyticsView() {
  if (!analyticsPromise) analyticsPromise = fetchAnalyticsData();
  const data = use(analyticsPromise);

  return (
    <div className="flex-1 px-10 py-8 overflow-y-auto">
      <h2 className="editorial-title text-4xl font-bold italic tracking-tight mb-8">Analytics Overview</h2>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Team Velocity</p>
          <p className="editorial-title text-5xl">{data.velocity}</p>
        </div>
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Completion Rate</p>
          <p className="editorial-title text-5xl">{data.completionRate}%</p>
        </div>
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Active Sprints</p>
          <p className="editorial-title text-5xl">{data.activeSprints}</p>
        </div>
      </div>
    </div>
  );
}
