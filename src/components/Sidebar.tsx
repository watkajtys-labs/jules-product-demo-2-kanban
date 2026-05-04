import React from 'react';
import { NAVIGATION_ITEMS, FOOTER_ITEMS } from '../constants';
import { Icon } from './Icon';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      <aside
        className={`h-screen w-64 fixed left-0 top-0 z-50 bg-[#F9F8F6] border-r border-black/10 flex flex-col py-6 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="px-8 mb-10 flex justify-between items-start">
          <div>
            <h1 className="editorial-title text-2xl font-bold italic tracking-tight mb-1">
              Agile Velocity
            </h1>
            <p className="inter-font text-[10px] text-black/50 font-black uppercase tracking-widest">
              Product Team
            </p>
          </div>
          <button
            onClick={onClose}
            className="opacity-40 hover:opacity-100 transition-opacity"
          >
            <Icon name="close" className="text-lg" />
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-1 inter-font">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item}
              onClick={(e) => e.preventDefault()}
              className={`w-full text-left flex items-center gap-3 px-4 py-2 hover:opacity-50 transition-all active:scale-95 duration-150 ${
                item === "Boards"
                  ? "text-black font-bold uppercase tracking-widest text-[10px]"
                  : "text-black/50 font-bold uppercase tracking-widest text-[10px]"
              }`}
            >
              <Icon
                name={
                  item === "Dashboard"
                    ? "grid_view"
                    : item === "Boards"
                      ? "view_kanban"
                      : item === "Backlog"
                        ? "list_alt"
                        : item === "Team"
                          ? "group"
                          : "insert_chart"
                }
                className="text-lg"
              />
              <span>{item}</span>
            </button>
          ))}
        </nav>
        <div className="px-4 mt-auto space-y-1 border-t border-black/10 pt-4 inter-font">
          {FOOTER_ITEMS.map((item) => (
            <button
              key={item}
              onClick={(e) => e.preventDefault()}
              className="w-full text-left flex items-center gap-3 px-4 py-2 hover:opacity-50 transition-all active:scale-95 duration-150 text-black/50 font-bold uppercase tracking-widest text-[10px]"
            >
              <Icon name={item === "Settings" ? "settings" : "contact_support"} className="text-lg" />
              <span>{item}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
