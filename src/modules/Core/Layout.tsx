import React, { useState } from 'react';
import { useRouter } from '../../router/RouterContext';

const NAVIGATION_ITEMS = ["Dashboard", "Boards", "Backlog", "Team", "Analytics"];
const FOOTER_ITEMS = ["Settings", "Support"];

export function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { navigate, path } = useRouter();

  const handleNavClick = (e: React.MouseEvent, item: string) => {
    e.preventDefault();
    const targetPath = item === "Boards" ? "/boards" : `/${item.toLowerCase()}`;
    navigate(targetPath);
    setIsSidebarOpen(false);
  };

  const isActive = (item: string) => {
    const itemPath = item === "Boards" ? "/boards" : `/${item.toLowerCase()}`;
    return path === itemPath || (item === "Boards" && path === "/");
  };

  return (
    <div className="bg-[#F9F8F6] text-[#1A1A1A] font-sans flex min-h-screen selection:bg-black selection:text-white">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SideNavBar */}
      <aside
        className={`h-screen w-64 fixed left-0 top-0 z-50 bg-[#F9F8F6] border-r border-black/10 flex flex-col py-6 transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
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
                onClick={(e) => handleNavClick(e, item)}
                className={`w-full text-left flex items-center gap-3 px-4 py-2 hover:opacity-50 transition-all active:scale-95 duration-150 ${
                  isActive(item)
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
            ),
          )}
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

      {/* Main Content */}
      <main className="min-h-screen w-full flex flex-col">
        {/* TopNavBar */}
        <header className="h-24 px-10 flex items-end justify-between pb-6 w-full sticky top-0 bg-[#F9F8F6] z-30 border-b border-black/10">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="hover:opacity-50 transition-opacity flex"
            >
              <span className="material-symbols-outlined text-[28px]">
                menu
              </span>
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
              <span className="material-symbols-outlined text-[16px] opacity-50">
                search
              </span>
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
        
        {children}
        
      </main>
    </div>
  );
}
