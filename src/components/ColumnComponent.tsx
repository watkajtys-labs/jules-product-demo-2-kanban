import React from 'react';
import { Column, Task } from '../types';
import { TaskCard } from './TaskCard';

interface ColumnComponentProps {
  column: Column;
  index: number;
  tasks: Task[];
  draggingTaskId: string | null;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
}

export function ColumnComponent({
  column,
  index,
  tasks,
  draggingTaskId,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onDeleteTask,
  onEditTask,
}: ColumnComponentProps) {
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
            isDragging={task.id === draggingTaskId}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDelete={onDeleteTask}
            onEdit={onEditTask}
          />
        ))}
      </div>
    </div>
  );
}
