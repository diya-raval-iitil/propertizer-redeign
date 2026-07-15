import { memo } from "react";
import { SocialButton } from "@/components/ui/SocialButton";
import { footerContent } from "@/content";
import instagramIcon from "@/assets/icons/social-instagram.svg";
import linkedinIcon from "@/assets/icons/social-linkedin.svg";

const socialIcons = {
  linkedin: linkedinIcon,
  instagram: instagramIcon,
} as const;

function FooterSocialComponent() {
  return (
    <div className="flex gap-4 pt-1">
      {footerContent.social.map((item) => (
        <SocialButton key={item.id} href={item.href} label={item.label}>
          <img
            src={socialIcons[item.id]}
            alt=""
            className="max-h-[11px] w-auto"
            aria-hidden
          />
        </SocialButton>
      ))}
    </div>
  );
}

export const FooterSocial = memo(FooterSocialComponent);
