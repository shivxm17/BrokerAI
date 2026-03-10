import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-assets/Grid_3_exnjm8.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] -z-10 opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          <div className="flex-1 text-center lg:text-left max-w-3xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              The #1 AI CRM for Indian Real Estate
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Close{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                2x More Real Estate
              </span>{" "}
              Deals with AI
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              BrokerAI automatically captures leads from WhatsApp, prioritizes
              hot prospects using AI, and ensures you never miss a follow-up
              again.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2"
              >
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/demo"
                className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4 text-slate-400" /> Book Demo
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden"
                    >
                      <Image
                        src={`https://i.pravatar.cc/100?img=${i + 10}`}
                        alt="User"
                        width={32}
                        height={32}
                      />
                    </div>
                  ))}
                </div>
                <span>Trusted by 500+ brokers</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700"></div>
              <span>No credit card required</span>
            </div>
          </div>

          <div className="flex-1 w-full max-w-2xl lg:max-w-none relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-indigo-500/0 blur-3xl -z-10 rounded-full"></div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-2 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
              <div className="rounded-xl overflow-hidden relative aspect-[16/10] bg-slate-800">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                  alt="BrokerAI Dashboard showing lead pipeline and AI scoring"
                  fill
                  className="object-cover object-top opacity-90"
                  priority
                />
                {/* Mock UI Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm font-semibold text-white">
                        Hot Leads
                      </div>
                      <div className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                        Action Required
                      </div>
                    </div>
                    <div className="space-y-3">
                      {[
                        {
                          name: "Rahul Sharma",
                          score: 98,
                          intent: "High",
                          time: "10m ago",
                        },
                        {
                          name: "Priya Desai",
                          score: 85,
                          intent: "Medium",
                          time: "1hr ago",
                        },
                        {
                          name: "Amit Patel",
                          score: 92,
                          intent: "High",
                          time: "2hrs ago",
                        },
                      ].map((lead, i) => (
                        <div
                          key={i}
                          className="flex flex-col gap-1 p-3 rounded bg-slate-800 border border-slate-700"
                        >
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-200 font-medium">
                              {lead.name}
                            </span>
                            <span className="text-blue-400 text-xs font-bold">
                              Score: {lead.score}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-slate-400">
                            <span>Intent: {lead.intent}</span>
                            <span>{lead.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
