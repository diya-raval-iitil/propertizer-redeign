import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { IntroProvider } from "@/components/animations";
import { Navbar } from "@/components/layout/Navbar";
import {
  BlogPreview,
  ComparisonTable,
  ComplianceFocus,
  DashboardShowcase,
  FeatureOverview,
  FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  ImpactMetrics,
  IndustrySolutions,
  RoleBenefits,
} from "@/components/sections";

export function LandingPage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <FeatureOverview />
          <IndustrySolutions />
          <DashboardShowcase />
          <HowItWorks />
          <ComparisonTable />
          <ComplianceFocus />
          <RoleBenefits />
          <ImpactMetrics />
          <BlogPreview />
          <FinalCTA />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
