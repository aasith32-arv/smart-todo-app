"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import TaskFilter from "@/components/TaskFilter";
import TaskItem from "@/components/TaskItem";
import { Task, TaskFilter as TaskFilterType } from "@/types";
import { getSession, getTasks, saveTasks } from "@/utils/localStorage";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<TaskFilterType>("all");
  const [ownerId, setOwnerId] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push("/login");
      return;
    }

    setOwnerId(session.userId);
    setTasks(getTasks(session.userId));
  }, [router]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const byFilter =
        filter === "all" ||
        (filter === "completed" && task.completed) ||
        (filter === "pending" && !task.completed);

      const byQuery = task.title.toLowerCase().includes(query.toLowerCase());
      return byFilter && byQuery;
    });
  }, [tasks, filter, query]);

  const persistTasks = (nextTasks: Task[]) => {
    setTasks(nextTasks);
    if (ownerId) {
      saveTasks(ownerId, nextTasks);
    }
  };

  const addTask = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const newTask: Task = {
      id: `task_${crypto.randomUUID()}`,
      title: cleanTitle,
      completed: false,
      createdAt: new Date().toISOString()
    };

    persistTasks([newTask, ...tasks]);
    setTitle("");
  };

  const toggleTask = (id: string) => {
    const nextTasks = tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
    persistTasks(nextTasks);
  };

  const deleteTask = (id: string) => {
    const nextTasks = tasks.filter((task) => task.id !== id);
    persistTasks(nextTasks);
  };

  const clearCompleted = () => {
    const nextTasks = tasks.filter((task) => !task.completed);
    persistTasks(nextTasks);
  };

  return (
    <section className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <p className="text-sm text-slate-600">Add, search, complete, delete, and filter your tasks.</p>
      </div>

      <div className="grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto]">
        <div className="flex gap-2">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") addTask();
            }}
            placeholder="Type a task title"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
          <button type="button" onClick={addTask} className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
            Add
          </button>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search tasks"
          className="rounded-md border border-slate-300 px-3 py-2"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm">
        <TaskFilter activeFilter={filter} onFilterChange={setFilter} />
        <button type="button" onClick={clearCompleted} className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50">
          Clear Completed
        </button>
      </div>

      <ul className="space-y-2">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />)
        ) : (
          <li className="rounded-lg bg-white p-4 text-center text-slate-500 shadow-sm">No tasks found.</li>
        )}
      </ul>
    </section>
  );
}
