/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useState, useEffect, use } from "react";

// --- Types ---
type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT" | "COMPLETE";

interface Task {
  id: string;
  columnId: string;
  title: string;
  priority: Priority;
  assignees?: string[];
  order: number;
}

interface Column {
  id: string;
  title: string;
  textColorClass: string;
  bgColorClass: string;
  order: number;
}

// --- Global Config ---
const PRIORITY_STYLES: Record<Priority, string> = {
  LOW: "text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]/50 bg-transparent",
  MEDIUM:
    "text-[10px] uppercase font-bold tracking-widest text-blue-600 bg-transparent",
  HIGH: "text-[10px] uppercase font-bold tracking-widest text-orange-600 bg-transparent",
  URGENT:
    "text-[10px] uppercase font-bold tracking-widest text-red-600 bg-transparent",
  COMPLETE:
    "text-[10px] uppercase font-bold tracking-widest text-black/40 bg-transparent",
};

const NAVIGATION_ITEMS = ["Dashboard", "Boards", "Backlog", "Team", "Analytics"];
const FOOTER_ITEMS = ["Settings", "Support"];

const initialDataPromise = Promise.all([
  fetch("/api/columns").then((res) => res.json()),
  fetch("/api/tasks").then((res) => res.json()),
]);

// --- Main App Component ---
export default function App() {
  const [initialColumns, initialTasks] = use(initialDataPromise);
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>("MEDIUM");
  const [newTaskColumnId, setNewTaskColumnId] = useState<string>("todo");
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
    e.dataTransfer.effectAllowed = "move";
    setTimeout(() => {
      setDraggingTaskId(taskId);
    }, 0);
  };

  const handleDragEnd = () => {
    setDraggingTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");

    if (taskId) {
      // Optimistic update
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, columnId } : t)),
      );

      // Real API update
      fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId }),
      }).catch((err) => console.error("Failed to update task:", err));
    }
    setDraggingTaskId(null);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTaskData = {
      columnId: newTaskColumnId,
      title: newTaskTitle,
      priority: newTaskPriority,
      order: tasks.filter((t) => t.columnId === newTaskColumnId).length,
    };

    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTaskData),
    })
      .then((res) => res.json())
      .then((createdTask: Task) => {
        setTasks([...tasks, createdTask]);
        setIsTaskModalOpen(false);
        setNewTaskTitle("");
        setNewTaskPriority("MEDIUM");
      })
      .catch((err) => console.error("Failed to add task:", err));
  };

  const handleDeleteTask = (taskId: string) => {
    // Optimistic UI update
    setTasks((prev) => prev.filter((t) => t.id !== taskId));

    fetch(`/api/tasks/${taskId}`, {
      method: "DELETE",
    }).catch((err) => console.error("Failed to delete task:", err));
  };

  const handleAddColumn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColumnTitle.trim()) return;

    fetch("/api/columns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newColumnTitle.trim() }),
    })
      .then((res) => res.json())
      .then((createdColumn: Column) => {
        setColumns([...columns, createdColumn]);
        setIsColumnModalOpen(false);
        setNewColumnTitle("");
      })
      .catch((err) => console.error("Failed to add column:", err));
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

        {/* Board Canvas */}
        <div className="flex-1 px-10 py-8 overflow-x-auto hide-scrollbar flex flex-col">
          <div className="flex gap-10 items-stretch pb-24 flex-1 min-h-[calc(100vh-200px)]">
            {columns.map((col, index) => {
              const columnTasks = tasks.filter((t) => t.columnId === col.id);

              return (
                <div
                  key={col.id}
                  className="kanban-column flex flex-col gap-6"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, col.id)}
                >
                  <div className="flex items-baseline gap-2 pb-2 border-b border-black">
                    <span className="editorial-title text-3xl italic opacity-30">
                      0{index + 1}
                    </span>
                    <h2 className="inter-font text-sm font-black uppercase tracking-tighter">
                      {col.title}
                    </h2>
                    <span className="ml-auto text-xs font-mono opacity-50">
                      {columnTasks.length}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 min-h-[150px] transition-colors flex-1">
                    {columnTasks.map((task) => (
                      <div
                        key={task.id}
                        draggable={true}
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        onDragEnd={handleDragEnd}
                        className={`group relative p-5 transition-all cursor-grab active:cursor-grabbing ${
                          task.id === draggingTaskId ? "hidden" : ""
                        } ${
                          task.priority === "COMPLETE"
                            ? "bg-transparent border border-dashed border-black/20 opacity-40"
                            : task.columnId === "in-progress"
                              ? "bg-black text-white shadow-2xl"
                              : "bg-white card-shadow border border-black/5 hover:scale-[1.02]"
                        }`}
                      >
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          aria-label="Delete Task"
                          className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${task.columnId === "in-progress" ? "text-white/50 hover:text-white" : "text-black/30 hover:text-black"}`}
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            close
                          </span>
                        </button>

                        <div
                          className={`mb-2 ${PRIORITY_STYLES[task.priority]} ${task.columnId === "in-progress" && task.priority !== "COMPLETE" ? "text-white/50" : ""}`}
                        >
                          {task.priority !== "COMPLETE"
                            ? task.priority
                            : "COMPLETED"}
                        </div>

                        <h3
                          className={`editorial-title text-lg leading-tight mb-4 pr-6 ${task.priority === "COMPLETE" ? "line-through" : ""}`}
                        >
                          {task.title}
                        </h3>

                        <div
                          className={`flex justify-between items-center border-t pt-3 ${task.columnId === "in-progress" ? "border-white/10" : "border-black/5"}`}
                        >
                          <span
                            className={`text-[10px] font-mono ${task.columnId === "in-progress" ? "text-white/30" : "opacity-40"}`}
                          >
                            #{task.id.toUpperCase()}
                          </span>

                          <div className="flex items-center -space-x-2 grayscale">
                            {task.assignees ? (
                              task.assignees.map((img, i) => (
                                <img
                                  key={img}
                                  className={`w-6 h-6 rounded-full object-cover relative z-10 ${task.columnId === "in-progress" ? "border border-black" : "border border-white"}`}
                                  src={img}
                                  alt="Assignee"
                                />
                              ))
                            ) : (
                              <span
                                className={`text-[10px] italic font-serif ${task.columnId === "in-progress" ? "text-white/50" : "opacity-50"}`}
                              >
                                Unassigned
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Add New Column Button */}
            <button 
              onClick={() => setIsColumnModalOpen(true)}
              className="kanban-column shrink-0 self-start h-12 flex items-center justify-center border border-dashed border-black/20 opacity-50 hover:opacity-100 transition-opacity inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">
              <span className="material-symbols-outlined mr-2 text-[16px]">
                add
              </span>
              <span>New Column</span>
            </button>
          </div>
        </div>

        {/* Floating Action Pill */}
        <div className="fixed bottom-10 right-10 z-50">
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="bg-black text-white px-5 py-3 rounded-full hover:bg-black/80 transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer inter-font text-[10px] font-bold uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-[16px] group-hover:rotate-90 transition-transform duration-300">
              add
            </span>
            <span>New Task</span>
          </button>
        </div>
      </main>

      {/* Column Modal Overlay */}
      {isColumnModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F9F8F6] p-8 w-full max-w-md border border-black/10 card-shadow">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
              <h2 className="editorial-title text-2xl font-bold italic tracking-tight">
                Create New Column
              </h2>
              <button
                onClick={() => setIsColumnModalOpen(false)}
                className="opacity-40 hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleAddColumn} className="space-y-6">
              <div>
                <label className="block inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
                  Column Title
                </label>
                <input
                  type="text"
                  autoFocus
                  className="w-full bg-transparent border-b border-black/20 px-0 py-2 focus:border-black outline-none transition-colors editorial-title text-lg"
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  placeholder="e.g. Backlog"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={!newColumnTitle.trim()}
                  className="w-full bg-black text-white px-5 py-3 hover:bg-black/80 transition-colors disabled:opacity-30 disabled:cursor-not-allowed inter-font text-[10px] font-bold uppercase tracking-widest"
                >
                  Add Column
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Modal Overlay */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F9F8F6] p-8 w-full max-w-md border border-black/10 card-shadow">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
              <h2 className="editorial-title text-2xl font-bold italic tracking-tight">
                Create New Task
              </h2>
              <button
                onClick={() => setIsTaskModalOpen(false)}
                className="opacity-40 hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-6">
              <div>
                <label className="block inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  autoFocus
                  className="w-full bg-transparent border-b border-black/20 px-0 py-2 focus:border-black outline-none transition-colors editorial-title text-lg"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Update user documentation"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
                    Priority
                  </label>
                  <select
                    className="w-full bg-transparent border-b border-black/20 px-0 py-2 outline-none focus:border-black inter-font text-sm"
                    value={newTaskPriority}
                    onChange={(e) =>
                      setNewTaskPriority(e.target.value as Priority)
                    }
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
                    Status
                  </label>
                  <select
                    className="w-full bg-transparent border-b border-black/20 px-0 py-2 outline-none focus:border-black inter-font text-sm"
                    value={newTaskColumnId}
                    onChange={(e) => setNewTaskColumnId(e.target.value)}
                  >
                    {columns.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="w-full bg-black text-white px-5 py-3 hover:bg-black/80 transition-colors disabled:opacity-30 disabled:cursor-not-allowed inter-font text-[10px] font-bold uppercase tracking-widest"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
