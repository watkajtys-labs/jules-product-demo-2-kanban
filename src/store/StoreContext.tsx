import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task, Column } from '../types';

interface StoreContextType {
  columns: Column[];
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children, initialColumns, initialTasks }: { children: ReactNode, initialColumns: Column[], initialTasks: Task[] }) {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  return (
    <StoreContext.Provider value={{ columns, tasks, setTasks, setColumns }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
