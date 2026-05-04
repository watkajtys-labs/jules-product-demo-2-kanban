import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Board } from './Board';
import { Column, Task } from '../types';

describe('Board Task Ordering', () => {
  it('should render tasks sorted by their order property, preventing index collisions', () => {
    const columns: Column[] = [
      {
        id: 'todo',
        title: 'To Do',
        textColorClass: 'text-slate-600',
        bgColorClass: 'bg-slate-200',
        order: 0,
      },
    ];

    // Tasks provided out of 'order' sequence
    const tasks: Task[] = [
      {
        id: 'task-3',
        columnId: 'todo',
        title: 'Task C',
        priority: 'LOW',
        order: 2, // Should be third
      },
      {
        id: 'task-1',
        columnId: 'todo',
        title: 'Task A',
        priority: 'HIGH',
        order: 0, // Should be first
      },
      {
        id: 'task-2',
        columnId: 'todo',
        title: 'Task B',
        priority: 'MEDIUM',
        order: 1, // Should be second
      },
    ];

    const mockFn = vi.fn();

    render(
      <Board
        columns={columns}
        tasks={tasks}
        draggingTaskId={null}
        onDragOver={mockFn}
        onDrop={mockFn}
        onDragStart={mockFn}
        onDragEnd={mockFn}
        onDeleteTask={mockFn}
        onOpenColumnModal={mockFn}
      />
    );

    // Get the column
    const todoColumn = screen.getByText('To Do').closest('.kanban-column') as HTMLElement;
    expect(todoColumn).toBeInTheDocument();

    if (!todoColumn) throw new Error('Column not found');

    // Get all task headings inside the column
    const taskHeadings = within(todoColumn).getAllByRole('heading', { level: 3 });

    // The texts should be sorted: Task A, Task B, Task C
    expect(taskHeadings[0]).toHaveTextContent('Task A');
    expect(taskHeadings[1]).toHaveTextContent('Task B');
    expect(taskHeadings[2]).toHaveTextContent('Task C');
  });
});
