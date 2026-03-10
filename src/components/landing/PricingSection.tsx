import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "999",
    description: "Perfect for independent brokers just starting out.",
    features: [
      "Up to 500 Active Leads",
      "Basic WhatsApp Integration",
      "Manual Pipeline Management",
      "Email Support",
    ],
    buttonText: "Start Free Trial",
    popular: false,
    ctaColor: "bg-slate-800 hover:bg-slate-700 text-white",
  },
  {
    name: "Growth",
    price: "2,499",
    description: "Ideal for growing brokers who need AI horsepower.",
    features: [
      "Unlimited Leads",
      "Full WhatsApp Automation",
      "AI Lead Scoring (Hot/Warm)",
      "Smart Follow-up Reminders",
      "Unlimited Property Listings",
      "Priority WhatsApp Support",
    ],
    buttonText: "Start 14-Day Free Trial",
    popular: true,
    ctaColor: "bg-blue-600 hover:bg-blue-500 text-white",
  },
  {
    name: "Pro",
    price: "4,999",
    description: "For small teams and boutique agencies.",
    features: [
      "Everything in Growth",
      "Up to 5 Team Members",
      "Team Performance Dashboard",
      "Custom Lead Sources (Facebook/Google Ads)",
      "Role-based Access Control",
      "Dedicated Account Manager",
    ],
    buttonText: "Contact Sales",
    popular: false,
    ctaColor: "bg-slate-800 hover:bg-slate-700 text-white",
  },
];

export default function PricingSection() {
  return (
    <section
      className="py-24 bg-slate-900 overflow-hidden relative"
      id="pricing"
    >
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-slate-400">
            Start closing more deals for less than the cost of your monthly
            petrol bill. Switch plains or cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-slate-900 rounded-3xl p-8 xl:p-10 border ${
                plan.popular
                  ? "border-blue-500 shadow-2xl shadow-blue-500/20 md:-translate-y-4"
                  : "border-slate-800"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-400 text-sm h-10">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">
                  ₹{plan.price}
                </span>
                <span className="text-slate-400 font-medium">/mo</span>
              </div>

              <button
                className={`w-full py-3.5 px-4 rounded-xl font-semibold transition-all mb-8 ${plan.ctaColor}`}
              >
                {plan.buttonText}
              </button>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">
                  What&apos;s included
                </div>
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex gap-3">
                    <Check className="w-5 h-5 text-blue-500 shrink-0" />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
