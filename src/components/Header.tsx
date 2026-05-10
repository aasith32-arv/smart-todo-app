"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearSession, getSession } from "@/utils/localStorage";

const authRoutes = new Set(["/login", "/signup"]);

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const session = getSession();

  if (authRoutes.has(pathname)) return null;

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  return (
    <header className="border-b border-pink-700 bg-pink-600">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold text-pink-50">
          Smart Todo
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/" className="rounded-md px-3 py-1 text-pink-100 hover:bg-pink-700 hover:text-white">
            Home
          </Link>
          <Link href="/tasks" className="rounded-md px-3 py-1 text-pink-100 hover:bg-pink-700 hover:text-white">
            Tasks
          </Link>
          {session ? (
            <>
              <span className="text-pink-100">Hi, {session.name}</span>
              <button type="button" onClick={handleLogout} className="rounded-md bg-yellow-400 px-3 py-1 text-slate-900 hover:bg-yellow-300">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="rounded-md bg-slate-900 px-3 py-1 text-white hover:bg-slate-700">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
