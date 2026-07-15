/** Privacy Policy & Terms content — Crediple legal copy as specified. */

export type LegalContactField = {
  label: string;
  value: string;
};

export type LegalSection = {
  id: string;
  title: string;
  /** Body paragraphs */
  paragraphs: readonly string[];
  /** Optional labeled fields (contact blocks) */
  fields?: readonly LegalContactField[];
};

export type LegalPageContent = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  intro: string;
  sections: readonly LegalSection[];
};

export const privacyPolicyContent: LegalPageContent = {
  path: "/privacy-policy",
  metaTitle: "Privacy Policy | Propertizor",
  metaDescription:
    "Learn how Propertizor collects, uses, stores, and protects your personal information.",
  badge: "Legal",
  title: "Privacy Policy",
  subtitle:
    "Your privacy matters to us. This policy explains how we collect, use and protect your information.",
  lastUpdated: "June 2, 2026",
  intro:
    "This Privacy Policy describes how Crediple India Private Limited collects, uses, and protects your personal information when you use our website, services, or technology solutions.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "Name and contact details, including phone, email, and identity information where required.",
        "Financially related data, device data, transactional data, and communication records.",
      ],
    },
    {
      id: "purpose-of-data-collection",
      title: "Purpose of Data Collection",
      paragraphs: [
        "Service delivery, credit analysis support, platform improvement, and legal compliance.",
        "Operational communication related to Crediple services and digital solutions.",
      ],
    },
    {
      id: "data-sharing-and-security",
      title: "Data Sharing and Security",
      paragraphs: [
        "We may share data with authorised lending partners, financial institutions, technology service providers, or regulatory authorities when required.",
        "We do not sell personal data to unauthorised third parties.",
        "We use encryption, secure servers, access controls, and authentication procedures, while recognising that no digital environment can be guaranteed absolutely secure.",
      ],
    },
    {
      id: "user-rights-and-retention",
      title: "User Rights and Retention",
      paragraphs: [
        "You may request access, correction, deletion subject to legal obligations, or withdrawal of consent where applicable.",
        "Data is retained only as long as necessary for service fulfilment, legal compliance, and dispute resolution.",
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      paragraphs: [],
      fields: [
        { label: "Company Name", value: "Crediple India Private Limited" },
        { label: "Email", value: "contact@crediple.com" },
        {
          label: "Address",
          value:
            "Sattva Knowledge City, Hi-Tech City, Hyderabad 500081, Telangana, India",
        },
        { label: "Last Updated", value: "June 2, 2026" },
      ],
    },
  ],
} as const;

export const termsAndConditionsContent: LegalPageContent = {
  path: "/terms-and-conditions",
  metaTitle: "Terms & Conditions | Propertizor",
  metaDescription:
    "Read the terms and conditions governing the use of Propertizor's services and platform.",
  badge: "Legal",
  title: "Terms of Service",
  subtitle:
    "These terms govern your use of Crediple's website, platforms, and technology services.",
  lastUpdated: "June 2, 2026",
  intro:
    "By accessing or using Crediple's website, platforms, or services, you agree to these Terms of Service. If you do not agree, you must not use the services.",
  sections: [
    {
      id: "nature-of-services",
      title: "Nature of Services",
      paragraphs: [
        "Crediple provides structured services including creditworthiness facilitation, credit analysis support, financial awareness services, and technology-driven solutions.",
        "Crediple does not lend directly, act as a bank or NBFC, or guarantee credit approval or score improvement.",
      ],
    },
    {
      id: "user-responsibilities",
      title: "User Responsibilities",
      paragraphs: [
        "Users must be legally competent to contract under Indian law and provide accurate, complete information.",
        "Users must not misuse the platform, submit false or misleading data, attempt unauthorised access, or use services unlawfully.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property and Service Changes",
      paragraphs: [
        "The Crediple brand name, logos, software, designs, processes, frameworks, and methodologies are the property of Crediple India Private Limited or its licensors.",
        "Crediple may modify, suspend, or discontinue services at any time without prior notice.",
      ],
    },
    {
      id: "disclaimers-and-jurisdiction",
      title: "Disclaimers and Jurisdiction",
      paragraphs: [
        'Services are provided on an "as-is" and "as-available" basis without warranties of any kind.',
        "These terms are governed by Indian law and fall under the exclusive jurisdiction of courts in India.",
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      paragraphs: [],
      fields: [
        { label: "Company Name", value: "Crediple India Private Limited" },
        { label: "Email", value: "contact@crediple.com" },
        {
          label: "Address",
          value:
            "Sattva Knowledge City, Hi-Tech City, Hyderabad 500081, Telangana, India",
        },
        { label: "Last Updated", value: "June 2, 2026" },
      ],
    },
  ],
} as const;
