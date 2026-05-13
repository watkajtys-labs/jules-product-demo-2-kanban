import React, { use } from "react";

const fetchTeamData = () => new Promise((resolve) => setTimeout(() => resolve({ members: 24, online: 15 }), 800));
let teamPromise: Promise<any> | null = null;

export function TeamView() {
  if (!teamPromise) teamPromise = fetchTeamData();
  const data = use(teamPromise);

  return (
    <div className="flex-1 px-10 py-8 overflow-y-auto">
      <h2 className="editorial-title text-4xl font-bold italic tracking-tight mb-8">Team Directory</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Total Members</p>
          <p className="editorial-title text-5xl">{data.members}</p>
        </div>
        <div className="bg-white p-6 card-shadow border border-black/5">
          <p className="inter-font text-[10px] font-bold uppercase tracking-widest text-black/50 mb-2">Online Now</p>
          <p className="editorial-title text-5xl">{data.online}</p>
        </div>
      </div>
    </div>
  );
}
