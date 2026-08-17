import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/about-us-hero-img.svg";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import { Footer, Hero } from "@/components/sections";
import { BuyersProperty } from "@/components/sections/BuyersProperty";
import { PropertySearch } from "@/components/sections/PropertySearch";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import {
  aboutUsHeroContent,
  aboutUsSearchContent,
  principlesContent,
} from "@/content";
import aboutUsImage from "@/assets/images/about-us-img-1.svg";
import { AboutUsSection } from "@/components/sections/AboutUs";
import { RealEstateSimplified } from "@/components/sections/RealEstateSimplified";

export function AboutUsPage() {
  // console.log("about us")
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero
            heroContent={aboutUsHeroContent}
            heroImage={heroImage}
            trendIcon={trendIcon}
          />
          <RealEstateSimplified />
          <AboutUsSection />
          <BuyersProperty
            {...principlesContent}
            backgroundColor="var(--color-primary-navy)"
          />
          <PropertySearch
            title={aboutUsSearchContent.title}
            description={aboutUsSearchContent.description}
            image={aboutUsImage}
            buttonLabel={aboutUsSearchContent.buttonLabel}
            href="/contact"
          />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
