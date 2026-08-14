import { memo } from "react";

import realEstate from "@/assets/images/real-estate-deal.svg";
import { ContentSplitSection } from "@/components/ui/ContentSplitSection";
import { sellersPropertyContent } from "@/content";

function SellersPropertyComponent() {
  return (
    <ContentSplitSection
      eyebrow={sellersPropertyContent.eyebrow}
      title={sellersPropertyContent.title}
      titleId="sellers-property-heading"
      items={sellersPropertyContent.roles}
      image={realEstate}
      imageAlt="Real estate professional holding a property model"
      variant="dark"
      cta={sellersPropertyContent.cta}
    />
  );
}

export const SellersProperty = memo(SellersPropertyComponent);
