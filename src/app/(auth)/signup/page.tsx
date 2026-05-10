"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createUser, saveSession } from "@/utils/localStorage";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const user = createUser(name.trim(), email.trim(), password);

    if (!user) {
      setError("Email already exists");
      return;
    }

    saveSession({ mode: "user", userId: user.id, name: user.name });
    router.push("/");
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Sign Up</h1>
      <p className="mt-1 text-sm text-slate-600">Create an account and keep your tasks synced locally.</p>

      <form onSubmit={handleSignup} className="mt-4 space-y-3">
        <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" className="w-full rounded-md border border-slate-300 px-3 py-2" required />
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="w-full rounded-md border border-slate-300 px-3 py-2" required />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full rounded-md border border-slate-300 px-3 py-2" required minLength={4} />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button type="submit" className="w-full rounded-md bg-slate-900 py-2 text-white hover:bg-slate-700">
          Create Account
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        Already registered?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </section>
  );
}
