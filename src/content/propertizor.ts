/**
 * Single source of truth for Propertizor landing marketing copy.
 * Components must consume from here — no hardcoded marketing strings.
 */
export const site = {
  name: "Propertizor",
  tagline: "Your Properties, Finally Under One Roof.",
  url: "https://www.propertizor.com",
  description:
    "Propertizor verifies every listing and matches people to the properties that actually fit—for buyers, sellers, and agents.",
  locale: "en_US",
  twitterHandle: "@propertizor",
  themeColor: "#001842",
} as const;

export const navLinks = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "features", label: "Features", href: "/#features" },
  { id: "solutions", label: "Solutions", href: "/#solutions" },
  { id: "how-it-works", label: "How It Works", href: "/#how-it-works" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const navCtas = {
  getStarted: "Get Started",
} as const;

export const comingSoonContent = {
  title: "Coming Soon",
  body: "Getting ready to serve you soon.",
  confirm: "Okay",
} as const;

export const heroContent = {
  titleLine1: "Searching for 2 BHK flat in Mumbai",
  titleAccent: "a home?",
  body: "Finding the right property or the right buyer shouldn't take months of scrolling through outdated listings. Propertizor verifies every listing and matches people to the properties that actually fit.",
  chips: [
    { label: "Property Valuation Frameworks", icon: "maintenance" as const },
    { label: "Tenant Management", icon: "compliance" as const },
  ],
  primaryCta: "Explore the Platform",
  secondaryCta: "Request a Demo",
  stats: {
    properties: {
      label: "Total Properties",
      value: "24",
      trend: "12% this month",
    },
    requests: {
      label: "Open Requests",
      value: "8",
      link: "View all requests",
    },
  },
} as const;

export const trustContent = {
  message: ["Trusted by property owners", "and managers nationwide."],
  partners: [
    { name: "Fortune", src: "fortune" },
    { name: "Realty", src: "realty" },
    { name: "Estate+", src: "estate-plus" },
    { name: "Metro", src: "metro" },
  ],
} as const;

export const featureOverviewContent = {
  title: "Smarter Tools for Every Stage of the Deal",
  description:
    "Say goodbye to scattered and outdated details. Propertizor brings verified listings, valuation insights, tenant workflows, and deal tracking into one clear workspace so every decision is faster and grounded in current data.",
  features: [
    {
      id: "maintenance",
      title: "Verified Listing Intelligence",
      description:
        "Browse listings that are checked for accuracy, ownership signals, and freshness—so you spend time on real opportunities, not ghost ads.",
      iconTone: "lavender" as const,
    },
    {
      id: "compliance",
      title: "Property Valuation Frameworks",
      description:
        "Benchmark asking prices against structured valuation models, locality trends, and comparable deals before you negotiate.",
      iconTone: "lavenderAlt" as const,
    },
    {
      id: "ownership",
      title: "Tenant & Occupancy Tools",
      description:
        "Coordinate tenant details, move-ins, and communications in one place when a deal becomes an occupied asset.",
      iconTone: "mint" as const,
    },
    {
      id: "control",
      title: "Deal Progress Visibility",
      description:
        "Track buyer interest, agent handoffs, and closing milestones with real-time status—so nothing slips between WhatsApp threads.",
      iconTone: "navy" as const,
    },
  ],
} as const;

export const industrySolutionsContent = {
  title: "One Platform for Every Property Type",
  industries: [
    {
      id: "residential",
      title: "Residential",
      description:
        "Apartments, villas, and housing societies—search, shortlist, and close with verified residential inventory built for how people actually live.",
    },
    {
      id: "commercial",
      title: "Commercial",
      description:
        "Offices, retail, and mixed-use spaces with clearer lease context, compliance cues, and deal collaboration for business occupancy.",
    },
    {
      id: "industrial",
      title: "Industrial",
      description:
        "Warehouses and manufacturing sites with the operational detail teams need—access, utilities, and asset readiness—before site visits.",
    },
  ],
} as const;

export const dashboardShowcaseContent = {
  title: "Built for Buyers, Sellers & Agents.",
  description:
    "Buyers, sellers, and agents all want the same thing: clarity without the chaos. Propertizor brings each side onto one platform so matching, messaging, and deal progress stay visible from first shortlist to closing.",
  checklist: [
    "Shared workspace for every side of the deal",
    "Verified listings matched to real requirements",
    "Transparent status from inquiry to handover",
    "Tools that scale from one flat to a full book of clients",
  ],
} as const;

export const howItWorksContent = {
  title: "A Simpler Path to Closing",
  steps: [
    {
      id: "step-1",
      number: "01",
      badge: "1",
      title: "Share What You Need",
      description:
        "Tell Propertizor what you're buying, selling, or representing—budget, locality, configuration, and must-haves. We turn that into a clear search or listing profile in minutes.",
      checklist: ["Requirement or listing capture", "Location and budget filters"],
      imageAlt: "Share property requirements or list a home on Propertizor",
      layout: "image-left" as const,
    },
    {
      id: "step-2",
      number: "02",
      badge: "2",
      title: "Match & Engage",
      description:
        "Get matched to verified opportunities and the right counterparties. Message, schedule visits, and keep every conversation attached to the property—not lost in a chat archive.",
      checklist: ["Smart buyer–seller–agent matching", "Visit and follow-up tracking"],
      imageAlt: "Match with verified listings and engage counterparties",
      layout: "image-right" as const,
    },
    {
      id: "step-3",
      number: "03",
      badge: "3",
      title: "Negotiate & Close",
      description:
        "Move from interest to agreement with shared status, documents, and next steps in one place—so closing feels coordinated instead of improvised.",
      checklist: ["Deal milestones in one view", "Handover-ready document trail"],
      imageAlt: "Negotiate and close the property deal with clear milestones",
      layout: "image-left" as const,
    },
  ],
} as const;

export type ComparisonValue = "check" | "cross" | "dash" | "manual";

export const comparisonContent = {
  title: "Why Choose Propertizor?",
  description: "See how we stack up against traditional methods.",
  columns: ["Features", "Propertizor", "Traditional Agencies", "Spreadsheets"] as const,
  rows: [
    {
      feature: "Real-time Dashboard",
      values: ["check", "cross", "cross"] as ComparisonValue[],
    },
    {
      feature: "Automated Rent Reminders",
      values: ["check", "dash", "cross"] as ComparisonValue[],
    },
    {
      feature: "Compliance Tracking",
      values: ["check", "manual", "cross"] as ComparisonValue[],
    },
    {
      feature: "Maintenance Portal",
      values: ["check", "check", "cross"] as ComparisonValue[],
    },
  ],
} as const;

export const complianceContent = {
  title: "Your Data, Protected at Every Step",
  description:
    "Listings, conversations, and documents stay encrypted and access-controlled. Role permissions, audit trails, and expiry alerts keep sensitive deal data protected as it moves from inquiry to close.",
  items: [
    {
      id: "storage",
      title: "Encrypted Deal Vault",
      description: "Secure storage for agreements, IDs, and property files.",
    },
    {
      id: "alerts",
      title: "Access Alerts",
      description: "Know when critical documents are viewed or shared.",
    },
    {
      id: "audit",
      title: "Full Audit Trails",
      description: "A clear history of who changed what—and when.",
    },
    {
      id: "encryption",
      title: "Bank-Grade Encryption",
      description: "Enterprise encryption across records and messaging.",
    },
  ],
  illustrationAlt:
    "Propertizor Secure Vault illustration with encrypted data trails",
} as const;

export const roleBenefitsContent = {
  title: "For Every Side of the Deal",
  learnMore: "Learn More",
  roles: [
    {
      id: "owners",
      title: "Property Sellers",
      description:
        "List with confidence, reach serious seekers faster, and keep every inquiry organized until the right offer lands.",
      href: "#contact",
      iconTone: "lavender" as const,
      featured: false,
    },
    {
      id: "managers",
      title: "Property Seekers",
      description:
        "Skip outdated listings. Get matched to verified homes that fit your budget, locality, and lifestyle—without endless scrolling.",
      href: "#contact",
      iconTone: "lavenderAlt" as const,
      featured: true,
    },
    {
      id: "agents",
      title: "Real Estate Agents",
      description:
        "Manage clients and inventory in one place, close loops faster, and give both sides a transparent path from showing to signature.",
      href: "#contact",
      iconTone: "mint" as const,
      featured: false,
    },
  ],
} as const;

export const impactMetricsContent = {
  metrics: [
    { id: "properties", value: 24, suffix: "k+", label: "Total Properties" },
    { id: "tenants", value: 32, suffix: "k+", label: "Active Tenants" },
    { id: "growth", value: 12, suffix: "%", label: "Avg. Growth" },
    { id: "satisfaction", value: 99, suffix: "%", label: "Client Satisfaction" },
  ],
} as const;

export const blogPreviewContent = {
  title: "Property Management Insights",
  viewAll: { label: "View All Articles", href: "#" },
  readMore: "Read More",
  articles: [
    {
      id: "roi",
      category: "Strategy",
      title: "10 Ways to Increase Your Rental ROI in 2025",
      excerpt:
        "Discover how smart automation and energy-efficient upgrades can significantly boost your bottom line.",
      href: "#",
      imageAlt: "Model house and keys on architectural blueprints",
    },
    {
      id: "laws",
      category: "Compliance",
      title: "Navigating New Tenant Laws: A Guide for Owners",
      excerpt:
        "Stay ahead of the curve with our comprehensive guide to the latest legislative changes in property management.",
      href: "#",
      imageAlt: "Modern villa with pool surrounded by palms",
    },
    {
      id: "ai",
      category: "Technology",
      title: "How AI is Reshaping Maintenance Operations",
      excerpt:
        "Predictive maintenance is no longer a luxury. Learn how to use data to prevent costly repairs before they happen.",
      href: "#",
      imageAlt: "Luxury estate exterior with manicured lawn",
    },
  ],
} as const;

export const faqContent = {
  title: "Frequently Asked Questions",
  items: [
    {
      id: "automation",
      question: "How does matching work on Propertizor?",
      answer:
        "You share requirements or listing details once. Propertizor verifies inventory signals and surfaces the strongest buyer–seller–agent fits based on budget, locality, configuration, and intent—so shortlists stay relevant instead of noisy.",
    },
    {
      id: "security",
      question: "Are listings and documents secure?",
      answer:
        "Yes. Sensitive files and conversations are encrypted with role-based access and audit trails. You control who can view deal materials, and access alerts help you stay informed as documents move through the transaction.",
    },
    {
      id: "multiple",
      question: "Can agents manage multiple clients and listings?",
      answer:
        "Absolutely. Agents can run an entire book of clients and inventory from one dashboard—track showings, follow-ups, and closing steps without juggling spreadsheets and scattered chats.",
    },
  ],
} as const;

export const finalCtaContent = {
  title: "Your Properties, Finally Under One Roof.",
  body: "Join property owners who've traded spreadsheets and phone calls for one simple platform.",
  primaryCta: "Try Propertizor for Free",
  imageAlt:
    "Hand holding a phone showing the Propertizor portfolio and listings dashboard",
} as const;

export const landingContact = {
  id: "contact",
  heading: "How can we help you today?",
  supporting:
    "Tell us about your business. We'll show you how Orgatry fits.",
  submitLabel: "Submit",
  fields: {
    firstName: {
      label: "First Name*",
      placeholder: "Enter your first name",
    },
    lastName: {
      label: "Last Name*",
      placeholder: "Enter your last name",
    },
    email: {
      label: "Email",
      placeholder: "Enter your email",
    },
    subject: {
      label: "Subject",
      placeholder: "Enter your subject",
    },
    description: {
      label: "Description",
      placeholder: "Please describe what you need",
    },
  },
} as const;


export const landingContactInfo = [
  {
    id: "email",
    label: "Email",
    value: "hello@orgatry.com",
    href: "mailto:hello@orgatry.com",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 1234567890",
    href: "tel:+911234567890",
  },
  {
    id: "office",
    label: "Office",
    value: "Sattva Knowledge City, Hi-Tec City, Hyderabad.",
    href: undefined,
  },
] as const;

export const footerContent = {
  brand: {
    name: "Propertizor",
    description:
      "An integrated property platform designed to verify listings and connect buyers, sellers, and agents end to end.",
  },
  product: {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Solutions", href: "/#solutions" },
      { label: "Updates", href: "/" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/" },
      { label: "Careers", href: "/" },
      { label: "Blog", href: "/" },
      { label: "Contact Us", href: "/#contact" },
    ],
  },
  bottom: {
    copyright: "© 2026 Propertizor. All rights reserved.",
    links: [
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
        external: true,
      },
      {
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
        external: true,
      },
    ],
  },
} as const;
