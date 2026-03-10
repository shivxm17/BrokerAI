// src/app/dashboard/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  Users,
  TrendingUp,
  RefreshCw,
  CheckCircle,
  BarChart3,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return null;
  }

  const userId = session.user.id;

  // Fetch some aggregate data
  // Note: We're doing standard prisma counts
  const totalLeadsCount = await prisma.lead.count({ where: { userId } });

  const hotLeadsCount = await prisma.lead.count({
    where: {
      userId,
      score: { gte: 70 },
    },
  });

  const closedDealsCount = await prisma.lead.count({
    where: {
      userId,
      status: "closed",
    },
  });

  // Calculate follow-ups today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const followUpsToday = await prisma.activity.count({
    where: {
      lead: { userId },
      nextFollowUpDate: {
        gte: today,
        lt: tomorrow,
      },
    },
  });

  const kpis = [
    {
      label: "Total Leads",
      value: totalLeadsCount,
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Hot Leads (Score 70+)",
      value: hotLeadsCount,
      icon: TrendingUp,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      label: "Follow-ups Today",
      value: followUpsToday,
      icon: RefreshCw,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Closed Deals",
      value: closedDealsCount,
      icon: CheckCircle,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">
          Welcome back, {session.user.name?.split(" ")[0] || "Broker"}!
        </h2>
        <p className="text-slate-400">
          Here&apos;s what&apos;s happening with your pipeline today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-lg ${kpi.bg} flex items-center justify-center`}
              >
                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-1">
                {kpi.value}
              </div>
              <div className="text-sm font-medium text-slate-400">
                {kpi.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue / Pipeline Mock Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 h-96 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">
            Pipeline Value Forecast
          </h3>
          <div className="flex-1 flex items-center justify-center border border-dashed border-slate-700/50 rounded-lg bg-slate-800/20">
            <div className="text-center">
              <BarChart3 className="w-10 h-10 text-slate-500 mb-3 mx-auto" />
              <p className="text-slate-500 text-sm">
                Revenue chart logic goes here.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Top Properties
          </h3>
          <div className="space-y-4">
            <p className="text-slate-500 text-sm">
              Add properties to see performance statistics here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
