import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/SignOutButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BarChart3, User } from "lucide-react";
import { Logo } from "@/components/Logo";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b2227] flex flex-col text-gray-900 dark:text-[#e2f5ee]">
      {/* Unified Single Student Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b2227]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <Logo href="/student" size="md" subtitle="Student Portal" />

          {/* Nav items */}
          <nav className="flex items-center gap-5 text-xs font-medium text-gray-600 dark:text-slate-300">
            <Link href="/student" className="hover:text-[#006f73] dark:hover:text-emerald-400 transition-colors">
              Dashboard
            </Link>
            <Link href="/student/results" className="hover:text-[#006f73] dark:hover:text-emerald-400 transition-colors flex items-center gap-1">
              <BarChart3 className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
              Scorecard
            </Link>
          </nav>

          {/* Right actions: ThemeToggle + Student Info + Logout */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-100 dark:bg-[#143a41] border border-gray-200 dark:border-slate-800 text-xs">
              <User className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
              <span className="font-medium text-gray-800 dark:text-slate-200">{session.user.name}</span>
            </div>

            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}