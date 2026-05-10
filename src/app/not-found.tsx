import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rounded-xl bg-white p-8 text-center shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">404 - Page Not Found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-5 inline-block rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
        Go Home
      </Link>
    </section>
  );
}
