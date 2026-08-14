import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/contact-us-hero-img.svg";
import { IntroProvider } from "@/components/intro";
import { Navbar } from "@/components/layout/Navbar";
import {
  Contact,
  Footer,
  Hero
} from "@/components/sections";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { contactHeroContent } from "@/content";

export function ContactPage() {
  return (
    <IntroProvider>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <div className="relative">
            <Hero
              heroContent={contactHeroContent}
              heroImage={heroImage}
              trendIcon={trendIcon}
            />
            <Contact />
          </div>
        </main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
