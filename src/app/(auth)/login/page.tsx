"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { findUserByEmail, saveSession } from "@/utils/localStorage";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const user = findUserByEmail(email);

    if (!user || user.password !== password) {
      setError("Invalid email or password");
      return;
    }

    saveSession({ mode: "user", userId: user.id, name: user.name });
    router.push("/");
  };

  const handleGuestLogin = () => {
    saveSession({ mode: "guest", userId: "guest", name: "Guest" });
    router.push("/");
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Login</h1>
      <p className="mt-1 text-sm text-slate-600">Login with your account or continue as guest.</p>

      <form onSubmit={handleLogin} className="mt-4 space-y-3">
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="w-full rounded-md border border-slate-300 px-3 py-2" required />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full rounded-md border border-slate-300 px-3 py-2" required />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button type="submit" className="w-full rounded-md bg-slate-900 py-2 text-white hover:bg-slate-700">
          Login
        </button>
      </form>

      <button type="button" onClick={handleGuestLogin} className="mt-3 w-full rounded-md border border-slate-300 py-2 text-slate-700 hover:bg-slate-100">
        Continue as Guest
      </button>

      <p className="mt-4 text-sm text-slate-600">
        New user?{" "}
        <Link href="/signup" className="text-blue-600 hover:underline">
          Create account
        </Link>
      </p>
    </section>
  );
}
