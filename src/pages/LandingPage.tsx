import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { IntroProvider } from "@/components/intro";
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
  Contact,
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
          <Contact />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
