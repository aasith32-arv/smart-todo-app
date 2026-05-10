import { TaskFilter as TaskFilterType } from "@/types";

interface TaskFilterProps {
  activeFilter: TaskFilterType;
  onFilterChange: (filter: TaskFilterType) => void;
}

const filters: TaskFilterType[] = ["all", "pending", "completed"];

export default function TaskFilter({ activeFilter, onFilterChange }: TaskFilterProps) {
  return (
    <div className="flex items-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onFilterChange(filter)}
          className={`rounded-md px-3 py-1 text-sm capitalize transition ${
            activeFilter === filter ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
