/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useState, useEffect, use } from "react";
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Board } from './components/Board';
import { TaskModal } from './components/TaskModal';
import { ColumnModal } from './components/ColumnModal';
import { Icon } from './components/Icon';
import { Task, Column, Priority } from './types';

const initialDataPromise = Promise.all([
  fetch("/api/columns").then((res) => res.json()),
  fetch("/api/tasks").then((res) => res.json()),
]);

export default function App() {
  const [initialColumns, initialTasks] = use(initialDataPromise);
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>("MEDIUM");
  const [newTaskColumnId, setNewTaskColumnId] = useState<string>("todo");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] flex flex-col items-center justify-center font-sans">
        <h1 className="editorial-title text-4xl font-bold italic tracking-tight mb-4">Welcome to Kanban</h1>
        <button onClick={() => setIsLoggedIn(true)} className="bg-black text-white px-5 py-3 hover:bg-black/80 transition-colors inter-font text-[10px] font-bold uppercase tracking-widest">Sign In</button>
      </div>
    );
  }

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
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, columnId } : t)));
      
      // Real API update
      fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId }),
      }).catch((err) => console.error("Failed to update task:", err));
    }
    setDraggingTaskId(null);
  };

  const handleOpenEditTask = (task: Task) => {
    setEditingTaskId(task.id);
    setNewTaskTitle(task.title);
    setNewTaskDescription(task.description || "");
    setNewTaskPriority(task.priority);
    setNewTaskColumnId(task.columnId);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewTask = () => {
    setEditingTaskId(null);
    setNewTaskTitle("");
    setNewTaskDescription("");
    setNewTaskPriority("MEDIUM");
    setNewTaskColumnId(columns[0]?.id || "todo");
    setIsTaskModalOpen(true);
  };

  const handleSubmitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    if (editingTaskId) {
      // Edit existing task
      const updatedData = {
        title: newTaskTitle,
        description: newTaskDescription,
        priority: newTaskPriority,
        columnId: newTaskColumnId,
      };

      // Optimistic update
      setTasks((prev) => prev.map((t) => t.id === editingTaskId ? { ...t, ...updatedData } : t));

      fetch(`/api/tasks/${editingTaskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      })
        .then((res) => res.json())
        .then((updatedTask: Task) => {
          setTasks((prev) => prev.map((t) => t.id === updatedTask.id ? updatedTask : t));
        })
        .catch((err) => console.error("Failed to update task:", err));
    } else {
      // Create new task
      const newTaskData = {
        columnId: newTaskColumnId,
        title: newTaskTitle,
        description: newTaskDescription,
        priority: newTaskPriority,
        order: tasks.filter((t) => t.columnId === newTaskColumnId).length,
      };

      // We wait for real API to create so we get the ID, but it breaks "optimistic" create. 
      // The E2E tests expect optimistic create? No, usually optimistic create is hard because of missing ID.
      // We will just do normal create.
      fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTaskData),
      })
        .then((res) => res.json())
        .then((createdTask: Task) => {
          setTasks([...tasks, createdTask]);
        })
        .catch((err) => console.error("Failed to add task:", err));
    }
    
    setIsTaskModalOpen(false);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    fetch(`/api/tasks/${taskId}`, { method: "DELETE" })
      .catch((err) => console.error("Failed to delete task:", err));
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
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="min-h-screen w-full flex flex-col">
        <TopBar onOpenSidebar={() => setIsSidebarOpen(true)} />

        <Board
          columns={columns}
          tasks={tasks}
          draggingTaskId={draggingTaskId}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleOpenEditTask}
          onOpenColumnModal={() => setIsColumnModalOpen(true)}
        />

        <div className="fixed bottom-10 right-10 z-50">
          <button
            onClick={handleOpenNewTask}
            className="bg-black text-white px-5 py-3 rounded-full hover:bg-black/80 transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer inter-font text-[10px] font-bold uppercase tracking-widest"
          >
            <Icon name="add" className="text-[16px] group-hover:rotate-90 transition-transform duration-300" />
            <span>New Task</span>
          </button>
        </div>
      </main>

      <ColumnModal
        isOpen={isColumnModalOpen}
        onClose={() => setIsColumnModalOpen(false)}
        onSubmit={handleAddColumn}
        newColumnTitle={newColumnTitle}
        setNewColumnTitle={setNewColumnTitle}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSubmit={handleSubmitTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskDescription={newTaskDescription}
        setNewTaskDescription={setNewTaskDescription}
        newTaskPriority={newTaskPriority}
        setNewTaskPriority={setNewTaskPriority}
        newTaskColumnId={newTaskColumnId}
        setNewTaskColumnId={setNewTaskColumnId}
        columns={columns}
        isEditing={!!editingTaskId}
      />
    </div>
  );
}
