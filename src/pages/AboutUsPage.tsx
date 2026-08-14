import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/about-us-hero-img.svg";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import { Footer, Hero } from "@/components/sections";
import { BuyersProperty } from "@/components/sections/BuyersProperty";
import { PropertySearch } from "@/components/sections/PropertySearch";
import { SellersProperty } from "@/components/sections/SellersProperty/SellersProperty";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import {
  aboutUsHeroContent,
  aboutUsSearchContent,
} from "@/content";
import porpertySoonImage from "@/assets/images/property-soon.svg";

export function AboutUsPage() {
  // console.log("about")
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
          <BuyersProperty />
          <SellersProperty />
          <PropertySearch
            title={aboutUsSearchContent.title}
            description={aboutUsSearchContent.description}
            image={porpertySoonImage}
            buttonLabel={aboutUsSearchContent.buttonLabel}
            href="#contact"
          />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
