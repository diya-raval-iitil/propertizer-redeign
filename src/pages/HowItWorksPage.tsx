import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import {
  BlogPreview,
  // ComparisonTable,
  ComplianceFocus,
  DashboardShowcase,
  FeatureOverview,
  // FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  ImpactMetrics,
  IndustrySolutions,
  RoleBenefits,
} from "@/components/sections";
import { heroContent } from "@/content";
import heroImage from "@/assets/images/hero-property.jpg";
import trendIcon from "@/assets/icons/icon-trend.svg";

export function HowItWorksPage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero
            heroContent={heroContent}
            heroImage={heroImage}
            trendIcon={trendIcon}
          />
          <FeatureOverview />
          <DashboardShowcase />
          <IndustrySolutions />
          <HowItWorks />
          {/* <ComparisonTable /> */}
          <ComplianceFocus />
          <RoleBenefits />
          <ImpactMetrics />
          <BlogPreview />
          {/* <FinalCTA /> */}
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
