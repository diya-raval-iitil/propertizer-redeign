import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/property-type-hero-img.svg";

import apartmentsImage from "@/assets/images/property-1.svg";
import villasImage from "@/assets/images/property-2.svg";
import independentHousesImage from "@/assets/images/property-3.svg";
import residentialCommunitiesImage from "@/assets/images/property-4.svg";

import residentialProjectsImage from "@/assets/images/property-5.svg";
import commercialProjectsImage from "@/assets/images/property-6.svg";
import upcomingDevelopmentsImage from "@/assets/images/property-7.svg";
import investmentOpportunitiesImage from "@/assets/images/property-8.svg";

import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import { Footer, Hero } from "@/components/sections";
import { BusinessSpaces } from "@/components/sections/BusinessSpaces";
import { PropertySearch } from "@/components/sections/PropertySearch";
import { PropertyTypes } from "@/components/sections/PropertyTypes/PropertyTypes";
import { Residential } from "@/components/sections/Residential";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";

import {
  propertySearchContent,
  propertyTypeHeroContent,
  propertyTypesContent,
  propertyTypesTwoContent,
} from "@/content";

import porpertySoonImage from "@/assets/images/property-soon.svg";
const propertyTypeImages = {
  apartments: apartmentsImage,
  villas: villasImage,
  independentHouses: independentHousesImage,
  residentialCommunities: residentialCommunitiesImage,

  residential_projects: residentialProjectsImage,
  commerical_projects: commercialProjectsImage,
  upcoming_developments: upcomingDevelopmentsImage,
  investment_opportunities: investmentOpportunitiesImage,
};

export function PropertyTypePage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero
            heroContent={propertyTypeHeroContent}
            heroImage={heroImage}
            trendIcon={trendIcon}
          />

          <PropertyTypes
            id="residential-property-types"
            tone="light"
            content={propertyTypesContent}
            images={propertyTypeImages}
          />

          <BusinessSpaces />

          <Residential />

          <PropertyTypes
            id="business-property-types"
            tone="dark"
            content={propertyTypesTwoContent}
            images={propertyTypeImages}
          />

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
