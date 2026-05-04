import { Priority } from "./types";

export const PRIORITY_STYLES: Record<Priority, string> = {
  LOW: "text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]/50 bg-transparent",
  MEDIUM:
    "text-[10px] uppercase font-bold tracking-widest text-blue-600 bg-transparent",
  HIGH: "text-[10px] uppercase font-bold tracking-widest text-orange-600 bg-transparent",
  URGENT:
    "text-[10px] uppercase font-bold tracking-widest text-red-600 bg-transparent",
  COMPLETE:
    "text-[10px] uppercase font-bold tracking-widest text-black/40 bg-transparent",
};

export const NAVIGATION_ITEMS = ["Dashboard", "Boards", "Backlog", "Team", "Analytics"];
export const FOOTER_ITEMS = ["Settings", "Support"];
