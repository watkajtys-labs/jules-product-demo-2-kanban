export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT" | "COMPLETE";

export interface Task {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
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
