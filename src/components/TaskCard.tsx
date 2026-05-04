import React from 'react';
import { Task } from '../types';
import { PRIORITY_STYLES } from '../constants';
import { Icon } from './Icon';

interface TaskCardProps {
  task: Task;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

export function TaskCard({ task, isDragging, onDragStart, onDragEnd, onDelete, onEdit }: TaskCardProps) {
  return (
    <div
      draggable={true}
      onClick={() => onEdit(task)}
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      className={`group relative p-5 transition-all cursor-grab active:cursor-grabbing ${
        isDragging ? "hidden" : ""
      } ${
        task.priority === "COMPLETE"
          ? "bg-transparent border border-dashed border-black/20 opacity-40"
          : task.columnId === "in-progress"
            ? "bg-black text-white shadow-2xl"
            : "bg-white card-shadow border border-black/5 hover:scale-[1.02]"
      }`}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
        aria-label="Delete Task"
        className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
          task.columnId === "in-progress" ? "text-white/50 hover:text-white" : "text-black/30 hover:text-black"
        }`}
      >
        <Icon name="close" className="text-[18px]" />
      </button>

      <div
        className={`mb-2 ${PRIORITY_STYLES[task.priority]} ${
          task.columnId === "in-progress" && task.priority !== "COMPLETE" ? "text-white/50" : ""
        }`}
      >
        {task.priority !== "COMPLETE" ? task.priority : "COMPLETED"}
      </div>

      <h3
        className={`editorial-title text-lg leading-tight mb-4 pr-6 ${
          task.priority === "COMPLETE" ? "line-through" : ""
        }`}
      >
        {task.title}
      </h3>

      <div
        className={`flex justify-between items-center border-t pt-3 ${
          task.columnId === "in-progress" ? "border-white/10" : "border-black/5"
        }`}
      >
        <span
          className={`text-[10px] font-mono ${
            task.columnId === "in-progress" ? "text-white/30" : "opacity-40"
          }`}
        >
          #{task.id.toUpperCase()}
        </span>

        <div className="flex items-center -space-x-2 grayscale">
          {task.assignees ? (
            task.assignees.map((img, i) => (
              <img
                key={img}
                className={`w-6 h-6 rounded-full object-cover relative z-10 ${
                  task.columnId === "in-progress" ? "border border-black" : "border border-white"
                }`}
                src={img}
                alt="Assignee"
              />
            ))
          ) : (
            <span
              className={`text-[10px] italic font-serif ${
                task.columnId === "in-progress" ? "text-white/50" : "opacity-50"
              }`}
            >
              Unassigned
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
