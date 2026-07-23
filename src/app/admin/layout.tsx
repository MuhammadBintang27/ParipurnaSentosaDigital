import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-gray-50">
      {session && (
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <nav className="flex items-center gap-4 text-sm font-medium text-gray-700">
            <Link href="/admin">Artikel</Link>
            <Link href="/admin/posts/new">Tulis Baru</Link>
          </nav>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button type="submit" className="text-sm text-gray-500 hover:text-gray-900">
              Keluar
            </button>
          </form>
        </header>
      )}
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
