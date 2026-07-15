import { Navbar } from "@/components/layout/Navbar";
import {
  BlogPreview,
  ComparisonTable,
  ComplianceFocus,
  DashboardShowcase,
  FaqSection,
  FeatureOverview,
  FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  ImpactMetrics,
  IndustrySolutions,
  RoleBenefits,
  TrustBar,
} from "@/components/sections";

export function LandingPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <FeatureOverview />
        <IndustrySolutions />
        <DashboardShowcase />
        <HowItWorks />
        <ComparisonTable />
        <ComplianceFocus />
        <RoleBenefits />
        <ImpactMetrics />
        <BlogPreview />
        <FaqSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
