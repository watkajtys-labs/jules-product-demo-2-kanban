import { Task, Column } from "../types";

export const fetchColumns = async (): Promise<Column[]> => {
  const res = await fetch("/api/columns");
  return res.json();
};

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch("/api/tasks");
  return res.json();
};

export const initialDataPromise = Promise.all([fetchColumns(), fetchTasks()]);

export const createTask = async (
  taskData: Omit<Task, "id" | "assignees">
): Promise<Task> => {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  return res.json();
};

export const updateTask = async (
  taskId: string,
  updates: Partial<Task>
): Promise<Task> => {
  const res = await fetch(`/api/tasks/${taskId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return res.json();
};

export const deleteTask = async (taskId: string): Promise<void> => {
  await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
};

export const createColumn = async (title: string): Promise<Column> => {
  const res = await fetch("/api/columns", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return res.json();
};
