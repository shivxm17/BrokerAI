import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { CheckCircle } from "lucide-react";

export default async function BillingPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const currentPlan = session.user.subscriptionStatus;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="pb-4 border-b border-slate-800 text-center md:text-left">
        <h2 className="text-2xl font-bold text-white">
          Billing & Subscription
        </h2>
        <p className="text-sm text-slate-400">Manage your BrokerAI plan</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">
            Current Status
          </div>
          <div className="flex items-center gap-3">
            <h3 className="text-3xl font-bold text-white capitalize">
              {currentPlan.replace("_", " ")}
            </h3>
            {currentPlan === "active" && (
              <CheckCircle className="w-6 h-6 text-green-500" />
            )}
          </div>
          {currentPlan !== "active" && (
            <p className="text-sm text-slate-400 mt-2 max-w-md">
              Upgrade now to unlock AI Follow-Up Generation, Smart Lead Scoring,
              and Unlimited Pipeline capacity.
            </p>
          )}
        </div>
        {currentPlan === "active" ? (
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shrink-0">
            Manage Billing Details
          </button>
        ) : (
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-colors shrink-0">
            Upgrade to PRO
          </button>
        )}
      </div>

      {currentPlan !== "active" && (
        <div className="grid md:grid-cols-2 gap-6 pt-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-slate-700 transition-colors">
            <h4 className="text-xl font-bold text-white mb-2">Growth</h4>
            <div className="text-3xl font-extrabold text-blue-400 mb-6">
              ₹2,499
              <span className="text-sm text-slate-500 font-medium">/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" />{" "}
                Unlimited Leads
              </li>
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" /> AI
                Lead Scoring
              </li>
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" /> Smart
                Follow-up Reminders
              </li>
            </ul>
            <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-colors">
              Select Growth
            </button>
          </div>
          <div className="bg-slate-900 border border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)] rounded-xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-bl-lg">
              Recommended
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Pro</h4>
            <div className="text-3xl font-extrabold text-blue-400 mb-6">
              ₹4,999
              <span className="text-sm text-slate-500 font-medium">/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" />{" "}
                Everything in Growth
              </li>
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" /> AI
                WhatsApp Message Generator
              </li>
              <li className="flex gap-2 text-slate-300 text-sm">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" /> Up to
                5 Team Members
              </li>
            </ul>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors">
              Select Pro
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
