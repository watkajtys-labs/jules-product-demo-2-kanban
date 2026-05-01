import React, { useState } from "react";
import { Column } from "../types";
import { createColumn } from "../api/client";

interface ColumnModalProps {
  onClose: () => void;
  onColumnAdded: (column: Column) => void;
}

export function ColumnModal({ onClose, onColumnAdded }: ColumnModalProps) {
  const [newColumnTitle, setNewColumnTitle] = useState("");

  const handleAddColumn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColumnTitle.trim()) return;

    try {
      const createdColumn = await createColumn(newColumnTitle.trim());
      onColumnAdded(createdColumn);
      setNewColumnTitle("");
      onClose();
    } catch (err) {
      console.error("Failed to add column:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F9F8F6] p-8 w-full max-w-md border border-black/10 card-shadow">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
          <h2 className="editorial-title text-2xl font-bold italic tracking-tight">
            Create New Column
          </h2>
          <button
            onClick={onClose}
            className="opacity-40 hover:opacity-100 transition-opacity"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleAddColumn} className="space-y-6">
          <div>
            <label className="block inter-font text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-2">
              Column Title
            </label>
            <input
              type="text"
              autoFocus
              className="w-full bg-transparent border-b border-black/20 px-0 py-2 focus:border-black outline-none transition-colors editorial-title text-lg"
              value={newColumnTitle}
              onChange={(e) => setNewColumnTitle(e.target.value)}
              placeholder="e.g. Backlog"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={!newColumnTitle.trim()}
              className="w-full bg-black text-white px-5 py-3 hover:bg-black/80 transition-colors disabled:opacity-30 disabled:cursor-not-allowed inter-font text-[10px] font-bold uppercase tracking-widest"
            >
              Add Column
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
