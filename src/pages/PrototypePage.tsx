import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/prototype-hero-img.svg";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import { Footer, Hero } from "@/components/sections";
import { BusinessSpaces } from "@/components/sections/BusinessSpaces";
import { PropertySearch } from "@/components/sections/PropertySearch";
import { PropertyTypes } from "@/components/sections/PropertyTypes/PropertyTypes";
import { Residential } from "@/components/sections/Residential";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { propertySearchContent, prototypeHeroContent } from "@/content";
import porpertySoonImage from "@/assets/images/property-soon.svg";

export function PrototypePage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero
            heroContent={prototypeHeroContent}
            heroImage={heroImage}
            trendIcon={trendIcon}
          />
          <PropertyTypes />
          <BusinessSpaces />
          <Residential />
          <PropertyTypes />
          <PropertySearch
            title={propertySearchContent.title}
            description={propertySearchContent.description}
            image={porpertySoonImage}
            buttonLabel={propertySearchContent.buttonLabel}
            href="#contact"
          />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
