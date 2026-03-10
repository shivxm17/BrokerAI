import { ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-blue-600"></div>
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-assets/Grid_3_exnjm8.svg')] bg-center opacity-20 mask-[linear-gradient(180deg,white,rgba(255,255,255,0))] mix-blend-overlay"></div>

      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl -z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-950/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Start Closing More Deals Today
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Join 500+ top Indian real estate brokers who have already switched
            to BrokerAI. Set up your account in under 3 minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 hover:bg-blue-50 focus:ring-4 focus:ring-white/20 rounded-xl font-bold transition-all shadow-xl flex items-center justify-center gap-2 text-lg"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/demo"
              className="w-full sm:w-auto px-8 py-4 bg-blue-700/50 hover:bg-blue-700 text-white border border-blue-400/50 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-lg backdrop-blur-sm"
            >
              <PlayCircle className="w-5 h-5 text-blue-300" /> Schedule Demo
            </Link>
          </div>

          <p className="mt-8 text-sm text-blue-200 font-medium">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
