import { AdminAccessNotice } from "./AdminAccessNotice";
import { ApplicationForm } from "./ApplicationForm";
import { BenefitsSection } from "./BenefitsSection";
import { EarlyDesignerSection } from "./EarlyDesignerSection";
import { FAQSection } from "./FAQSection";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ProblemSection } from "./ProblemSection";
import { SolutionSection } from "./SolutionSection";

export function CreavaLanding() {
  return (
    <div className="creava-landing min-h-screen bg-white text-zinc-950">
      <AdminAccessNotice />
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <BenefitsSection />
        <EarlyDesignerSection />
        <ApplicationForm />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
