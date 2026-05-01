import React from "react";
import { Column, Task } from "../types";
import { TaskCard } from "./TaskCard";

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  index: number;
  draggingTaskId: string | null;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onDeleteTask: (taskId: string) => void;
}

export const BoardColumn: React.FC<BoardColumnProps> = ({
  column,
  tasks,
  index,
  draggingTaskId,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onDeleteTask,
}) => {
  return (
    <div
      className="kanban-column flex flex-col gap-6"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className="flex items-baseline gap-2 pb-2 border-b border-black">
        <span className="editorial-title text-3xl italic opacity-30">
          0{index + 1}
        </span>
        <h2 className="inter-font text-sm font-black uppercase tracking-tighter">
          {column.title}
        </h2>
        <span className="ml-auto text-xs font-mono opacity-50">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-4 min-h-[150px] transition-colors flex-1">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            draggingTaskId={draggingTaskId}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}
