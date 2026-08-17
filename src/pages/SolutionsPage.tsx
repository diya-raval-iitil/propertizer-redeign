import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/solutions-hero-img.svg";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import { Footer, Hero } from "@/components/sections";
import { BuyersProperty } from "@/components/sections/BuyersProperty";
import { PropertySearch } from "@/components/sections/PropertySearch";
import { SellersProperty } from "@/components/sections/SellersProperty/SellersProperty";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { buyersPropertyExploreContent, growBusinessContent, solutionHeroContent, solutionSearchContent } from "@/content";
import solutionSoonImage from "@/assets/images/solution-img-2.svg";

export function SolutionsPage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero
            heroContent={solutionHeroContent}
            heroImage={heroImage}
            trendIcon={trendIcon}
          />
          <BuyersProperty {...buyersPropertyExploreContent} />
          <SellersProperty />
          <BuyersProperty {...growBusinessContent}/>
          <PropertySearch
            title={solutionSearchContent.title}
            description={solutionSearchContent.description}
            image={solutionSoonImage}
            buttonLabel={solutionSearchContent.buttonLabel}
            href="#/contact"
          />
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
