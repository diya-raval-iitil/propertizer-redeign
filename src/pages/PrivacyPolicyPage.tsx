import { LegalDocument } from "@/components/sections/LegalDocument";
import { privacyPolicyContent } from "@/content/legal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { LegalPageShell } from "@/pages/LegalPageShell";

export function PrivacyPolicyPage() {
  usePageMeta(privacyPolicyContent.metaTitle, privacyPolicyContent.metaDescription);

  return (
    <LegalPageShell>
      <LegalDocument content={privacyPolicyContent} />
    </LegalPageShell>
  );
}
