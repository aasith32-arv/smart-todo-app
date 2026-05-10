"use client";

import { usePathname } from "next/navigation";

const authRoutes = new Set(["/login", "/signup"]);

export default function Footer() {
  const pathname = usePathname();
  if (authRoutes.has(pathname)) return null;

  return (
    <footer className="border-t border-pink-700 bg-pink-600">
      <div className="mx-auto max-w-6xl px-4 py-4 text-center text-sm text-pink-100">Created By Aasith</div>
    </footer>
  );
}
