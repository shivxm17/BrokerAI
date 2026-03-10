import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Home,
  LogOut,
  ChevronRight,
} from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const isSubscribed =
    session.user.subscriptionStatus === "active" ||
    session.user.subscriptionStatus === "trialing";

  return (
    <div className="flex bg-slate-950 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col fixed inset-y-0 z-10 transition-transform">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              BrokerAI
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link
            href="/dashboard/leads"
            className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Leads</span>
          </Link>
          <Link
            href="/dashboard/properties"
            className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Properties</span>
          </Link>
        </nav>

        {!isSubscribed && (
          <div className="p-4 mx-4 mb-4 bg-blue-600/10 border border-blue-500/20 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1 w-16 h-16 bg-blue-500/20 rounded-bl-full -z-10 blur-xl"></div>
            <h4 className="text-blue-400 font-semibold mb-1 text-sm">
              Upgrade to Pro
            </h4>
            <p className="text-slate-400 text-xs mb-3">
              Unlock AI scoring, WhatsApp automation, and unlimited leads.
            </p>
            <Link
              href="/dashboard/billing"
              className="block w-full text-center py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              View Plans
            </Link>
          </div>
        )}

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer text-slate-300 hover:text-white">
            <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center font-bold text-sm">
              {session.user.name?.[0]?.toUpperCase() || "B"}
            </div>
            <div className="flex-1 text-left truncate">
              <div className="text-sm font-medium">
                {session.user.name || "Broker"}
              </div>
              <div className="text-xs text-slate-500">{session.user.role}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-white">Workspace</h1>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`px-2 py-1 text-xs font-semibold rounded uppercase tracking-wider ${
                isSubscribed
                  ? "bg-green-500/10 text-green-500"
                  : "bg-amber-500/10 text-amber-500"
              }`}
            >
              {session.user.subscriptionStatus.replace("_", " ")}
            </div>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/api/auth/signout"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </a>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
