import React from 'react';
import { Icon } from './Icon';

interface TopBarProps {
  onOpenSidebar: () => void;
}

export function TopBar({ onOpenSidebar }: TopBarProps) {
  return (
    <header className="h-24 px-10 flex items-end justify-between pb-6 w-full sticky top-0 bg-[#F9F8F6] z-30 border-b border-black/10">
      <div className="flex items-center gap-6">
        <button
          onClick={onOpenSidebar}
          className="hover:opacity-50 transition-opacity flex"
        >
          <Icon name="menu" className="text-[28px]" />
        </button>
        <div className="flex items-baseline gap-6">
          <h1 className="editorial-title text-4xl font-bold italic tracking-tight">
            Engineering Sprint 42
          </h1>
          <span className="inter-font text-xs uppercase tracking-widest opacity-50 font-semibold hidden md:block">
            Sprint Cycle 42
          </span>
        </div>
      </div>
      <div className="flex items-center gap-8 inter-font text-xs font-bold uppercase tracking-widest">
        <div className="flex items-center gap-2 border-b border-black/20 pb-1">
          <Icon name="search" className="text-[16px] opacity-50" />
          <input
            className="bg-transparent border-none text-[10px] uppercase font-bold tracking-widest focus:ring-0 w-48 p-0 outline-none placeholder:text-black/30"
            placeholder="Search tasks..."
            type="text"
          />
        </div>
        <button className="hover:opacity-50 transition-opacity">
          Filter
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-black/10 grayscale">
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://ui-avatars.com/api/?name=Admin&background=random"
          />
        </div>
      </div>
    </header>
  );
}
