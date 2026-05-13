import React, { use } from "react";

const fetchBacklogData = () => new Promise((resolve) => setTimeout(() => resolve({ totalItems: 142, highPriority: 18 }), 800));
let backlogPromise: Promise<any> | null = null;

export function BacklogView() {
  if (!backlogPromise) backlogPromise = fetchBacklogData();
  const data = use(backlogPromise);

  return (
    <div className="flex-1 px-10 py-8 overflow-y-auto">
      <h2 className="editorial-title text-4xl font-bold italic tracking-tight mb-8">Product Backlog</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Total Items</p>
          <p className="editorial-title text-5xl">{data.totalItems}</p>
        </div>
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">High Priority</p>
          <p className="editorial-title text-5xl">{data.highPriority}</p>
        </div>
      </div>
    </div>
  );
}
