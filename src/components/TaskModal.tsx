import React, { useState } from "react";
import { Priority, Column, Task } from "../types";
import { createTask } from "../api/client";

interface TaskModalProps {
  columns: Column[];
  tasks: Task[];
  onClose: () => void;
  onTaskAdded: (task: Task) => void;
}

export function TaskModal({ columns, tasks, onClose, onTaskAdded }: TaskModalProps) {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>("MEDIUM");
  const [newTaskColumnId, setNewTaskColumnId] = useState<string>("todo");

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTaskData = {
      columnId: newTaskColumnId,
      title: newTaskTitle,
      priority: newTaskPriority,
      order: tasks.filter((t) => t.columnId === newTaskColumnId).length,
    };

    try {
      const createdTask = await createTask(newTaskData);
      onTaskAdded(createdTask);
      setNewTaskTitle("");
      setNewTaskPriority("MEDIUM");
      onClose();
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F9F8F6] p-8 w-full max-w-md border border-black/10 card-shadow">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
          <h2 className="editorial-title text-2xl font-bold italic tracking-tight">
            Create New Task
          </h2>
          <button
            onClick={onClose}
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
                onChange={(e) => setNewTaskPriority(e.target.value as Priority)}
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
  );
}
