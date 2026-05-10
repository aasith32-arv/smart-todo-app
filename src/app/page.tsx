"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSession, getTasks } from "@/utils/localStorage";
import { Task } from "@/types";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [username, setUsername] = useState<string>("Guest");

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    setUsername(session.name);
    setTasks(getTasks(session.userId));
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, pending, completed, progress };
  }, [tasks]);

  return (
    <section className="space-y-8">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Welcome, {username}</h1>
        <p className="mt-2 text-slate-600">Track your day with Smart Todo. Login or continue as guest and keep your data in localStorage.</p>
        <div className="mt-4 h-3 w-full rounded-full bg-slate-200">
          <div className="h-3 rounded-full bg-emerald-500 transition-all" style={{ width: `${stats.progress}%` }} />
        </div>
        <p className="mt-2 text-sm text-slate-600">Progress: {stats.progress}% completed</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-lg bg-white p-4 shadow-sm">
          <h2 className="text-sm text-slate-500">Total Tasks</h2>
          <p className="text-2xl font-bold">{stats.total}</p>
        </article>
        <article className="rounded-lg bg-white p-4 shadow-sm">
          <h2 className="text-sm text-slate-500">Pending</h2>
          <p className="text-2xl font-bold">{stats.pending}</p>
        </article>
        <article className="rounded-lg bg-white p-4 shadow-sm">
          <h2 className="text-sm text-slate-500">Completed</h2>
          <p className="text-2xl font-bold">{stats.completed}</p>
        </article>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Feature Highlights</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
          <li>Add, search, filter, complete, and delete tasks</li>
          <li>Clear completed tasks in one click</li>
          <li>Responsive UI for mobile, tablet, and desktop</li>
        </ul>
        <div className="mt-5 flex gap-3">
          <Link href="/tasks" className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
            Open Tasks
          </Link>
          <Link href="/login" className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100">
            Login / Guest
          </Link>
        </div>
      </div>
    </section>
  );
}
