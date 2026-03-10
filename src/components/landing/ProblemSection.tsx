import { AlertCircle, Clock, Smartphone, Target } from "lucide-react";

const problems = [
  {
    title: "Leads Scattered Next to Family Chats",
    description:
      "Mixing high-value client negotiations with personal WhatsApp chats leads to confusion and lost opportunities.",
    icon: Smartphone,
  },
  {
    title: "Missed Follow-Ups & Reminders",
    description:
      "Relying on memory or paper diaries means you inevitably forget to call back that hot lead at the exact right moment.",
    icon: Clock,
  },
  {
    title: "No Lead Prioritization",
    description:
      "Treating a window-shopper the exact same way as a ready buyer wastes your most valuable resource: your time.",
    icon: Target,
  },
  {
    title: "No Centralized Tracking",
    description:
      "When property details, client budgets, and showing schedules are in different places, nothing runs smoothly.",
    icon: AlertCircle,
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Real Estate Brokers Lose <br className="hidden md:block" /> Deals
            Because…
          </h2>
          <p className="text-lg text-slate-400">
            The traditional way of managing buyers and properties is broken. If
            you&apos;re using just an Excel sheet and standard WhatsApp,
            you&apos;re leaving money on the table.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-lg flex items-center justify-center mb-5">
                <problem.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {problem.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
