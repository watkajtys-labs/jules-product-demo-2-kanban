export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT" | "COMPLETE";

export interface Task {
  id: string;
  columnId: string;
  title: string;
  priority: Priority | string;
  assignees?: string[];
  order: number;
}

export interface Column {
  id: string;
  title: string;
  textColorClass: string;
  bgColorClass: string;
  order: number;
}

export let tasks: Task[] = [
  {
    id: "t1",
    columnId: "todo",
    title: "Implement Auth0 integration for mobile login flow",
    priority: "HIGH",
    assignees: ["https://ui-avatars.com/api/?name=Alex&background=random"],
    order: 0,
  },
  {
    id: "t2",
    columnId: "todo",
    title: "Design system audit: Neutral color palette consistency",
    priority: "MEDIUM",
    order: 1,
  },
  {
    id: "t3",
    columnId: "in-progress",
    title: "Refactor Analytics dashboard SQL queries",
    priority: "URGENT",
    assignees: [
      "https://ui-avatars.com/api/?name=Sam&background=random",
      "https://ui-avatars.com/api/?name=Jordan&background=random",
    ],
    order: 0,
  },
  {
    id: "t4",
    columnId: "review",
    title: "API Documentation for v2.0 endpoint updates",
    priority: "LOW",
    assignees: ["https://ui-avatars.com/api/?name=Taylor&background=random"],
    order: 0,
  },
  {
    id: "t5",
    columnId: "done",
    title: "Fix responsive layout bugs in footer",
    priority: "COMPLETE",
    assignees: ["https://ui-avatars.com/api/?name=Morgan&background=random"],
    order: 0,
  },
];

export let columns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    textColorClass: "text-slate-600",
    bgColorClass: "bg-slate-200",
    order: 0,
  },
  {
    id: "in-progress",
    title: "In Progress",
    textColorClass: "text-blue-600",
    bgColorClass: "bg-blue-100",
    order: 1,
  },
  {
    id: "review",
    title: "Review",
    textColorClass: "text-purple-600",
    bgColorClass: "bg-purple-100",
    order: 2,
  },
  {
    id: "done",
    title: "Done",
    textColorClass: "text-emerald-600",
    bgColorClass: "bg-emerald-100",
    order: 3,
  },
];

export function setTasks(newTasks: Task[]) {
  tasks = newTasks;
}

export function setColumns(newColumns: Column[]) {
  columns = newColumns;
}
