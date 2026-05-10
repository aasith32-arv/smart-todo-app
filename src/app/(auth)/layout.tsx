export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="mx-auto max-w-md">{children}</div>;
}
