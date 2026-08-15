import { memo } from "react";

import aboutUsImg from "@/assets/images/about-us-img-2.svg";
import { ContentSplitSection } from "@/components/ui/ContentSplitSection";
import { aboutUsSectionContent } from "@/content";

function AboutUsSectionComponent() {
  return (
    <ContentSplitSection
      title={aboutUsSectionContent.title}
      titleId="sellers-property-heading"
      items={aboutUsSectionContent.roles}
      image={aboutUsImg}
      imageAlt="Real estate professional holding a property model"
    />
  );
}

export const AboutUsSection = memo(AboutUsSectionComponent);
