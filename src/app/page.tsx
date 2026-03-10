import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import SolutionSection from "@/components/landing/SolutionSection";
import DashboardPreviewSection from "@/components/landing/DashboardPreviewSection";
import SocialProofSection from "@/components/landing/SocialProofSection";
import PricingSection from "@/components/landing/PricingSection";
import CtaSection from "@/components/landing/CtaSection";
import FooterSection from "@/components/landing/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col font-sans selection:bg-blue-500/30">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <DashboardPreviewSection />
      <SocialProofSection />
      <PricingSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
