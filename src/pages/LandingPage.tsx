import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import {
  BlogPreview,
  ComplianceFocus,
  DashboardShowcase,
  FeatureOverview,
  Footer,
  Hero,
  HowItWorks,
  ImpactMetrics,
  IndustrySolutions,
  RoleBenefits,
} from "@/components/sections";

import { heroContent } from "@/content";
import heroImage from "@/assets/images/home-hero-img.svg";
import trendIcon from "@/assets/icons/icon-trend.svg";
export function LandingPage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          {/* <Hero /> */}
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
