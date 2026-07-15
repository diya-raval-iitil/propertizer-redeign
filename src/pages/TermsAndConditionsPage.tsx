import { LegalDocument } from "@/components/sections/LegalDocument";
import { termsAndConditionsContent } from "@/content/legal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { LegalPageShell } from "@/pages/LegalPageShell";

export function TermsAndConditionsPage() {
  usePageMeta(
    termsAndConditionsContent.metaTitle,
    termsAndConditionsContent.metaDescription,
  );

  return (
    <LegalPageShell>
      <LegalDocument content={termsAndConditionsContent} />
    </LegalPageShell>
  );
}
