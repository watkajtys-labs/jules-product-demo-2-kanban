import React from 'react';
import { Column, Task } from '../types';
import { ColumnComponent } from './ColumnComponent';
import { Icon } from './Icon';

interface BoardProps {
  columns: Column[];
  tasks: Task[];
  draggingTaskId: string | null;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  onOpenColumnModal: () => void;
}

export function Board({
  columns,
  tasks,
  draggingTaskId,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onDeleteTask,
  onEditTask,
  onOpenColumnModal,
}: BoardProps) {
  return (
    <div className="flex-1 px-10 py-8 overflow-x-auto hide-scrollbar flex flex-col">
      <div className="flex gap-10 items-stretch pb-24 flex-1 min-h-[calc(100vh-200px)]">
        {columns.map((col, index) => {
          const columnTasks = tasks.filter((t) => t.columnId === col.id).sort((a, b) => a.order - b.order);

          return (
            <ColumnComponent
              key={col.id}
              column={col}
              index={index}
              tasks={columnTasks}
              draggingTaskId={draggingTaskId}
              onDragOver={onDragOver}
              onDrop={onDrop}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onDeleteTask={onDeleteTask}
              onEditTask={onEditTask}
            />
          );
        })}

        {/* Add New Column Button */}
        <button
          onClick={onOpenColumnModal}
          className="kanban-column shrink-0 self-start h-12 flex items-center justify-center border border-dashed border-black/20 opacity-50 hover:opacity-100 transition-opacity inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]"
        >
          <Icon name="add" className="mr-2 text-[16px]" />
          <span>New Column</span>
        </button>
      </div>
    </div>
  );
}
