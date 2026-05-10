import { Task } from "@/types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex items-start gap-3">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} className="mt-1 h-4 w-4" />
        <div>
          <p className={`font-medium ${task.completed ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.title}</p>
          <p className="text-xs text-slate-500">Created: {new Date(task.createdAt).toLocaleString()}</p>
        </div>
      </div>
      <button type="button" onClick={() => onDelete(task.id)} className="rounded-md px-2 py-1 text-red-600 hover:bg-red-50" aria-label="Delete task">
        🗑
      </button>
    </li>
  );
}
