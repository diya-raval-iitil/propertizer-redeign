import realEstate from "@/assets/images/real-estate-deal.svg";
import { roleBenefitsContent } from "@/content";
import { memo } from "react";
import { ContentSplitSection } from "../../ui/ContentSplitSection";

function RoleBenefitsComponent() {
  return (
    <ContentSplitSection
      title={roleBenefitsContent.title}
      titleId="role-benefits-heading"
      items={roleBenefitsContent.roles}
      image={realEstate}
      imageAlt="Real estate professional holding a property model"
    />
  );
}

export const RoleBenefits = memo(RoleBenefitsComponent);
