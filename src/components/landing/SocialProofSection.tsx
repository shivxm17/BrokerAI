import { Star } from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Brokers Onboarded", value: "500+" },
  { label: "Leads Managed", value: "10,000+" },
  { label: "Property Value Tracked", value: "₹50 Cr+" },
];

const testimonials = [
  {
    quote:
      "BrokerAI completely changed how I work. Instead of scrolling through WhatsApp all night, I just log in and see exactly who I need to call today. My closing rate easily went up by 40%.",
    name: "Vikram S.",
    role: "Independent Broker, Mumbai",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    quote:
      "The lead scoring is magic. Before, I was showing ₹5Cr properties to people with ₹1Cr budgets. Now the AI tells me exactly who is a hot buyer and who is just window shopping.",
    name: "Neha Patel",
    role: "Agency Owner, Ahmedabad",
    avatar: "https://i.pravatar.cc/150?img=9",
  },
  {
    quote:
      "Tracking follow-ups was my biggest headache. With BrokerAI's smart reminders, I never miss a callback. The UI is simple enough that my completely non-technical staff uses it easily.",
    name: "Rajiv Menon",
    role: "Real Estate Consultant, Bangalore",
    avatar: "https://i.pravatar.cc/150?img=14",
  },
];

export default function SocialProofSection() {
  return (
    <section className="py-24 bg-slate-950 border-t border-b border-slate-900">
      <div className="container mx-auto px-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center py-4">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Trusted by Top Brokers in India
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl flex flex-col h-full relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 flex-1">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="rounded-full bg-slate-800"
                />
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-sm">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
