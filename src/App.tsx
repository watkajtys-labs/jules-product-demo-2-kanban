import React, { useState, use } from "react";
import { Column, Task } from "./types";
import { initialDataPromise, updateTask, deleteTask } from "./api/client";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { BoardColumn } from "./components/BoardColumn";
import { TaskModal } from "./components/TaskModal";
import { ColumnModal } from "./components/ColumnModal";

export default function App() {
  const [initialColumns, initialTasks] = use(initialDataPromise);
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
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

  const handleDrop = async (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");

    if (taskId) {
      // Optimistic update
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, columnId } : t)),
      );

      // Real API update
      try {
        await updateTask(taskId, { columnId });
      } catch (err) {
        console.error("Failed to update task:", err);
      }
    }
    setDraggingTaskId(null);
  };

  const handleDeleteTask = async (taskId: string) => {
    // Optimistic UI update
    setTasks((prev) => prev.filter((t) => t.id !== taskId));

    try {
      await deleteTask(taskId);
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  return (
    <div className="bg-[#F9F8F6] text-[#1A1A1A] font-sans flex min-h-screen selection:bg-black selection:text-white">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      {/* Main Content */}
      <main className="min-h-screen w-full flex flex-col">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Board Canvas */}
        <div className="flex-1 px-10 py-8 overflow-x-auto hide-scrollbar flex flex-col">
          <div className="flex gap-10 items-stretch pb-24 flex-1 min-h-[calc(100vh-200px)]">
            {columns.map((col, index) => (
              <BoardColumn
                key={col.id}
                column={col}
                tasks={tasks.filter((t) => t.columnId === col.id)}
                index={index}
                draggingTaskId={draggingTaskId}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDeleteTask={handleDeleteTask}
              />
            ))}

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

      {isColumnModalOpen && (
        <ColumnModal
          onClose={() => setIsColumnModalOpen(false)}
          onColumnAdded={(col) => setColumns([...columns, col])}
        />
      )}

      {isTaskModalOpen && (
        <TaskModal
          columns={columns}
          tasks={tasks}
          onClose={() => setIsTaskModalOpen(false)}
          onTaskAdded={(task) => setTasks([...tasks, task])}
        />
      )}
    </div>
  );
}
