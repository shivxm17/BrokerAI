import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Plus, Search, MessageSquare, Star } from "lucide-react";

export default async function LeadsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const leads = await prisma.lead.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      property: true,
      activities: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white">Leads Management</h2>
          <p className="text-sm text-slate-400">
            Track and prioritize your pipeline
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 self-start transition-colors">
          <Plus className="w-4 h-4" /> Add Lead
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-800/50">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search leads..."
              className="bg-slate-900 border border-slate-700 text-sm text-white rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-blue-500 w-64"
            />
          </div>
          <div className="text-sm text-slate-400">
            Total Leads:{" "}
            <span className="text-white font-medium">{leads.length}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Name / Contact</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">AI Score</th>
                <th className="px-6 py-4 font-medium">Property Interest</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500">
                    No leads found. Start by adding a new lead!
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">
                        {lead.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {lead.phone} • Via {lead.source}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                        {lead.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className={`flex items-center gap-1.5 font-bold ${lead.score >= 70 ? "text-amber-500" : "text-blue-400"}`}
                      >
                        <Star
                          className={`w-4 h-4 ${lead.score >= 70 ? "fill-amber-500" : "fill-blue-400"}`}
                        />
                        {lead.score}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {lead.property ? (
                        <div className="text-slate-300">
                          {lead.property.title}
                        </div>
                      ) : (
                        <span className="text-slate-500 text-xs italic">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-400 hover:text-blue-300 text-xs font-medium bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded flex items-center gap-1.5 ml-auto transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" /> AI Generate
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
