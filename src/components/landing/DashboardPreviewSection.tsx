import { CheckCircle } from "lucide-react";
import Image from "next/image";

const highlights = [
  "Real-time lead tracking from WhatsApp to Dashboard",
  "Smart deal pipeline with drag-and-drop stages",
  "Auto reminders for 'Hot' and 'Warm' intent buyers",
  "Centralized property inventory database",
];

export default function DashboardPreviewSection() {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Everything You Need to Close,
            <span className="block text-blue-400 mt-2">
              In One Powerful Screen
            </span>
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Say goodbye to messy spreadsheets and chaotic chat apps. BrokerAI
            gives you absolute clarity on your entire sales pipeline.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-16">
            {highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50"
              >
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-sm text-slate-300 font-medium">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Mockup Component */}
        <div className="relative mx-auto max-w-6xl">
          {/* Decorative Glow */}
          <div
            className="absolute inset-x-0 -top-20 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
            aria-hidden="true"
          >
            <div
              className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-20"
              style={{
                clipPath:
                  "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
              }}
            ></div>
          </div>

          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-2 md:p-4 ring-1 ring-white/10 backdrop-blur-2xl">
            <div className="rounded-xl overflow-hidden shadow-2xl bg-slate-800 relative aspect-video flex items-center justify-center">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                alt="BrokerAI interface"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-slate-900/40"></div>

              {/* Overlay elements representing UI */}
              <div className="absolute top-4 left-4 right-4 bottom-4 flex gap-4">
                {/* Sidebar */}
                <div className="w-48 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700 hidden md:block p-4 space-y-4">
                  <div className="h-6 w-24 bg-blue-500/20 rounded"></div>
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-8 w-full bg-slate-800 rounded"
                      ></div>
                    ))}
                  </div>
                </div>
                {/* Main Canvas */}
                <div className="flex-1 flex flex-col gap-4">
                  <div className="h-16 w-full bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700 flex items-center justify-between px-4">
                    <div className="h-6 w-32 bg-slate-800 rounded"></div>
                    <div className="flex gap-2">
                      <div className="h-8 w-24 bg-blue-600 rounded"></div>
                      <div className="h-8 w-8 bg-slate-700 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1 flex gap-4">
                    {[...Array(4)].map((_, colIdx) => (
                      <div
                        key={colIdx}
                        className="flex-1 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700 p-3 flex flex-col gap-3"
                      >
                        <div className="h-4 w-20 bg-slate-700 rounded"></div>
                        {[
                          ...Array(colIdx === 0 ? 3 : colIdx === 1 ? 2 : 4),
                        ].map((_, cardIdx) => (
                          <div
                            key={cardIdx}
                            className="h-24 w-full bg-slate-800 rounded border border-slate-700/50 p-2 flex flex-col justify-between cursor-pointer hover:border-blue-500/50 transition-colors"
                          >
                            <div className="h-3 w-3/4 bg-slate-600 rounded"></div>
                            <div className="flex justify-between">
                              <div className="h-3 w-1/3 bg-slate-700 rounded"></div>
                              <div className="h-4 w-4 bg-blue-500/20 rounded-full"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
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
