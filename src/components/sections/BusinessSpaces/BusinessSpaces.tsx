import { memo } from "react";

import { ContentSplitSection } from "@/components/ui/ContentSplitSection";
// import businessSpacesImage from "@/assets/images/business-spaces.svg";
import businessSpacesImage from "@/assets/images/real-estate-deal.svg";
import { businessSpacesContent } from "@/content";

function BusinessSpacesComponent() {
  return (
    <ContentSplitSection
      title={businessSpacesContent.title}
      titleId="business-spaces-heading"
      items={businessSpacesContent.roles}
      image={businessSpacesImage}
      imageAlt="Modern commercial buildings and business spaces"
    />
  );
}

export const BusinessSpaces = memo(BusinessSpacesComponent);
