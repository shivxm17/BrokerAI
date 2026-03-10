import { CheckCircle2, TrendingUp, Users, Zap } from "lucide-react";
import Image from "next/image";

const features = [
  {
    title: "AI Lead Scoring",
    description:
      "Our AI automatically analyzes incoming messages and queries, scoring them so you instantly know who is ready to buy.",
    icon: Zap,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    title: "WhatsApp Automation",
    description:
      "Capture leads seamlessly. BrokerAI integrates directly with WhatsApp, turning chats into structured CRM data with zero manual entry.",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Smart Follow-up Reminders",
    description:
      "Never drop the ball again. The system predicts the best time to follow up and sends you intelligent push notifications.",
    icon: CheckCircle2,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Property Management Dashboard",
    description:
      "Keep all your listings organized. Match buyer preferences with your inventory instantly using our smart recommendation engine.",
    icon: TrendingUp,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export default function SolutionSection() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -mr-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">
            The BrokerAI Advantage
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Work Smarter, Not Harder
          </h3>
          <p className="text-lg text-slate-400">
            BrokerAI is purpose-built for the Indian real estate market,
            combining powerful AI with the tools you already use every day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 hover:bg-slate-800 transition-all"
            >
              <div
                className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h4 className="text-2xl font-semibold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-400 leading-relaxed text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
