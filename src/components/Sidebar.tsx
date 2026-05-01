import React from "react";

const NAVIGATION_ITEMS = ["Dashboard", "Boards", "Backlog", "Team", "Analytics"];
const FOOTER_ITEMS = ["Settings", "Support"];

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export function Sidebar({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) {
  return (
    <>
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SideNavBar */}
      <aside
        className={`h-screen w-64 fixed left-0 top-0 z-50 bg-[#F9F8F6] border-r border-black/10 flex flex-col py-6 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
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
            onClick={() => setIsSidebarOpen(false)}
            className="opacity-40 hover:opacity-100 transition-opacity"
          >
            <span className="material-symbols-outlined text-lg">close</span>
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
              <span className="material-symbols-outlined text-lg">
                {item === "Dashboard"
                  ? "grid_view"
                  : item === "Boards"
                  ? "view_kanban"
                  : item === "Backlog"
                  ? "list_alt"
                  : item === "Team"
                  ? "group"
                  : "insert_chart"}
              </span>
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
              <span className="material-symbols-outlined text-lg">
                {item === "Settings" ? "settings" : "contact_support"}
              </span>
              <span>{item}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
