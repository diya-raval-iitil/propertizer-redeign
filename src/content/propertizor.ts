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
  { id: "home", label: "Home", href: "/" },
  { id: "property_type", label: "Property Type", href: "/property-type" },
  { id: "solutions", label: "Solutions", href: "/solutions" },
  { id: "about-us", label: "About Us", href: "/about-us" },
  { id: "contact", label: "Contact", href: "/contact" },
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
  eyebrow: "ONLINE LEGAL SERVICES",

  titleLine1: "Find The Right Property",
  titleLine2: "Without The Hassle",

  body: "Discover verified properties that match your budget and lifestyle with trusted listings and a seamless search experience.",

  primaryCta: "Explore the platform",
  secondaryCta: "Request a demo",

  stats: {
    properties: {
      label: "Total Properties",
      description:
        "Explore thousands of verified properties. Discover premium homes and apartments",
      trend: "12%",
      trendLabel: "this month",
    },
  },
} as const;

export const propertyTypeHeroContent = {
  eyebrow: "Property Discovery",

  titleLine1: "Explore Properties That",
  titleLine2: "Fit Your Needs",

  body: "Whether you're looking for a home, an investment, a commercial space, or land, our platform is being built to help you discover the right opportunities.",

  primaryCta: "Explore Property Types",
  secondaryCta: "Join the Waitlist",
} as const;

export const solutionHeroContent = {
  eyebrow: "REAL ESTATE SOLUTIONS",

  titleLine1: "One Ecosystem for",
  titleLine2: "Every Property Journey",

  body: "We're creating a connected experience for everyone involved in real estate.",

  primaryCta: "Explore Solutions",
} as const;

export const contactHeroContent = {
  titleLine1: "Let's Talk About Your",
  titleLine2: "Next Property Move",

  body: "Have a question, partnership opportunity, or want to know more about what we're building? We'd love to hear from you.",

  contactInfo: {
    text: "Or just wanna say hi?",
    email: "hello@Propertizer.com",
  },
} as const;

export const aboutUsHeroContent = {
  eyebrow: "About Us",

  titleLine1: "Building a Better Way to",
  titleLine2: "Experience Real Estate",

  body: "We're building a technology-driven real estate ecosystem designed to make property discovery, connections, and decision-making simpler and more transparent",

  primaryCta: "Explore Our Story",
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
  eyebrow: "Features",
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

export const realEstateSimplifiedContent = {
   eyebrow: "Our Story",
  title: "Building A Better Way To Experience Real Estate",
  card: {
    heading: "Real Estate Should Be Simpler",
    paragraphs: [
      "Finding the right property can often feel complicated. Information is scattered across different sources, connecting with the right people can take time, and making a confident decision requires navigating countless details.",
      "We believe there should be a better way.",
      "We're building a connected digital experience that brings properties, people, and opportunities closer together. Our goal is to simplify the journey for everyone involved in real estate — from people searching for their next home to sellers, agents, and developers looking to connect with the right audience.",
    ],
  },
} as const;

export const residentialContent = {
  title: "Find the Land for Your Next Move",
  description:
    "Explore verified land opportunities for building, business, development, and long-term investment—all in one place.",
  features: [
    {
      id: "maintenance",
      title: "Residential Plots",
      description:
        "Find residential plots in promising locations, ideal for building your dream home or securing a future-ready property.",
    },
    {
      id: "compliance",
      title: "Commercial Plots",
      description:
        "Discover commercial plots in high-potential locations, suited for businesses, offices, retail spaces, & commercial projects.",
    },
    {
      id: "ownership",
      title: "Development Land",
      description:
        "Explore development-ready land with the potential to support residential, commercial, or mixed-use projects.",
    },
    {
      id: "control",
      title: "Investment Land",
      description:
        "Discover land with strong growth potential and make informed investment decisions based on location, demand, & opportunity.",
    },
  ],
} as const;

export const buyersPropertyContent = {
  eyebrow: "",
  title: "Smarter Tools for Every Stage of the Deal",
  description:
    "Say goodbye to scattered and outdated details. Propertizor brings verified listings, valuation insights, tenant workflows, and deal tracking into one clear workspace so every decision is faster and grounded in current data.",
  features: [
    {
      id: "maintenance",
      title: "Verified Listing Intelligence",
      description:
        "Browse listings that are checked for accuracy, ownership signals, and freshness—so you spend time on real opportunities, not ghost ads.",
    },
    {
      id: "compliance",
      title: "Property Valuation Frameworks",
      description:
        "Benchmark asking prices against structured valuation models, locality trends, and comparable deals before you negotiate.",
    },
    {
      id: "ownership",
      title: "Tenant & Occupancy Tools",
      description:
        "Coordinate tenant details, move-ins, and communications in one place when a deal becomes an occupied asset.",
    },
    {
      id: "control",
      title: "Deal Progress Visibility",
      description:
        "Track buyer interest, agent handoffs, and closing milestones with real-time status—so nothing slips between WhatsApp threads.",
    },
  ],
} as const;

export const principlesContent = {
  eyebrow: "",
  title: "Principles That Shape Everything We Build",
  description:
    "Our approach is guided by a simple belief: technology should make real estate easier, not more complicated.",
  features: [
    {
      id: "transparency",
      title: "Transparency",
      description:
        "We believe people should have access to clear and meaningful information throughout their property journey.",
    },
    {
      id: "trust",
      title: "Trust",
      description:
        "We aim to create experiences that encourage meaningful, reliable connections between people.",
    },
    {
      id: "simplicity",
      title: "Simplicity",
      description:
        "We focus on creating straightforward experiences that help users move forward with confidence.",
    },
    {
      id: "innovation",
      title: "Innovation",
      description:
        "We continuously look for new ways technology can improve the real estate experience.",
    },
    {
      id: "people-first",
      title: "People First",
      description:
        "Every experience we build starts with understanding the needs of the people using it.",
    },
  ],
} as const;

export const buyersPropertyExploreContent = {
  eyebrow: "For Buyers",
  title: "Your Search for the Right Property Starts Here",
  description:
    "Discover properties that match your needs, preferences, budget, and desired location, and make confident decisions with clear comparisons.",
  buttonLabel: "Explore for Buyers",
  buttonHref: "/contact",
  features: [
    {
      id: "discover",
      title: "Discover properties",
      description:
        "Find properties that match your needs, preferences, budget, and desired location.",
    },
    {
      id: "shortlist",
      title: "Shortlist options",
      description:
        "Save your preferred properties and easily revisit your top choices anytime.",
    },
    {
      id: "compare",
      title: "Compare properties",
      description:
        "Compare property features, pricing, locations, and amenities side by side.",
    },
    {
      id: "review",
      title: "Review property details",
      description:
        "Review important property details to understand which options best suit you.",
    },
    {
      id: "decisions",
      title: "Make informed decisions",
      description:
        "Choose the right property confidently using clear details and comparisons.",
    },
  ],
} as const;

export const growBusinessContent = {
  title: "Grow Your Real Estate Business With Us",
  buttonLabel: "Join as an Agent",
  buttonHref: "/contact",
  features: [
    {
      id: "discover",
      title: "Build professional presence",
      description:
        "Create a trusted professional profile that highlights your expertise, services, and property portfolio.",
    },
    {
      id: "shortlist",
      title: "Showcase properties",
      description:
        "Present your listings with rich visuals, detailed information, and compelling property highlights.",
    },
    {
      id: "compare",
      title: "Connect with clients",
      description:
        "Reach relevant buyers and sellers, manage enquiries, and build stronger client relationships.",
    },
    {
      id: "review",
      title: "Grow opportunities",
      description:
        "Expand your network, generate more opportunities, and turn property connections into successful deals.",
    }
  ],
} as const;

export const propertySearchContent = {
  title: "Your Property Search Is About To Get Smarter",
  description: "Explaining that the complete property platform is coming soon.",
  buttonLabel: "Join the Waitlist",
};

export const solutionSearchContent = {
  title: "Connecting Every Side of Real Estate",
  description: "Buyer ↔ Agent ↔ Seller ↔ Developer",
  buttonLabel: "Register Now",
};

export const aboutUsSearchContent = {
  title: "The Future of Real Estate Starts With Better Connections",
  description:
    "We’re building something designed to make property discovery and real estate connections simpler for everyone. ",
  buttonLabel: "Talk To Our Team",
};

export const industrySolutionsContent = {
  eyebrow: "Solutions",
  title: "One Platform for Every Property Type",
  description:
    "Say goodbye to outdated listings. Propertizor brings verified properties, valuation insights, and deal tracking into one trusted platform.",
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
    "A smarter way to navigate real estate. Propertizor brings buyers, sellers, and agents together on one connected platform, making every step—from discovering the right property to closing the deal—clearer, faster, and more seamless.",
  stats: [
    {
      value: "92%+",
      label: "Client Satisfaction",
      description:
        "Trusted by clients for a smoother, more transparent real estate experience.",
    },
    {
      value: "10+",
      label: "Years of Experience",
      description:
        "Expertise built around understanding the needs of buyers, sellers, and agents.",
    },
    {
      value: "18K+",
      label: "Happy Clients",
      description:
        "Thousands of clients have found the right property with the support they need.",
    },
  ],
} as const;

export const howItWorksContent = {
  eyebrow: "How it works",
  title: "A Smarter Way To Close Your Property Deal",
  description:
    "From defining your requirements to finding the right match and completing the deal, manage every step in one seamless flow faster, clearer, and with less back-and-forth.",
  steps: [
    {
      id: "step-1",
      number: "01",
      badge: "1",
      title: "Share What You Need",
      description:
        "Tell Propertizor what you're buying, selling, or representing—budget, locality, configuration, and must-haves. We turn that into a clear search or listing profile in minutes.",
      checklist: [
        "Requirement or listing capture",
        "Location and budget filters",
      ],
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
      checklist: [
        "Smart buyer–seller–agent matching",
        "Visit and follow-up tracking",
      ],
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
      checklist: [
        "Deal milestones in one view",
        "Handover-ready document trail",
      ],
      imageAlt: "Negotiate and close the property deal with clear milestones",
      layout: "image-left" as const,
    },
  ],
} as const;

export type ComparisonValue = "check" | "cross" | "dash" | "manual";

export const comparisonContent = {
  title: "Why Choose Propertizor?",
  description: "See how we stack up against traditional methods.",
  columns: [
    "Features",
    "Propertizor",
    "Traditional Agencies",
    "Spreadsheets",
  ] as const,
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
  title: "Your Data, Protected At Every Step",
  description:
    "Listings, conversations, and documents stay encrypted and access-controlled. Role permissions, audit trails, and expiry alerts keep sensitive deal data protected as it moves from inquiry to close.",
  items: [
    {
      id: "storage",
      title: "Verified Listings You Can Trust",
      description:
        "Browse listings checked for accuracy, ownership signals, & freshness, so you can focus on real opportunities instead of outdated or misleading ads.",
      iconTone: "lavender" as const,
    },
    {
      id: "alerts",
      title: "Smarter Valuations For Better Decisions",
      description:
        "Compare asking prices with valuation models, local market trends, and comparable deals to make informed decisions and negotiate with confidence.",
      iconTone: "lavenderAlt" as const,
    },
    {
      id: "audit",
      title: "One Place For Deal Management",
      description:
        "Coordinate tenant details, move-ins, documents, & communications in one place as every deal progresses from opportunity to occupied asset.",
      iconTone: "mint" as const,
    },
    {
      id: "encryption",
      title: "Real Time Deal Progress Visibility",
      description:
        "Track buyer interest, agent handoffs, and closing milestones in real time, so nothing gets missed across deal stages.",
      iconTone: "navy" as const,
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
      href: "#/contact",
      iconTone: "lavender" as const,
      featured: false,
    },
    {
      id: "managers",
      title: "Property Seekers",
      description:
        "Skip outdated listings. Get matched to verified homes that fit your budget, locality, and lifestyle—without endless scrolling.",
      href: "#/contact",
      iconTone: "lavenderAlt" as const,
      featured: false,
    },
    {
      id: "agents",
      title: "Real Estate Agents",
      description:
        "Manage clients and inventory in one place, close loops faster, and give both sides a transparent path from showing to signature.",
      href: "#/contact",
      iconTone: "mint" as const,
      featured: false,
    },
  ],
} as const;

export const businessSpacesContent = {
  title: "Find Spaces Built for Business",
  learnMore: "Learn More",
  roles: [
    {
      id: "owners",
      title: "Office Spaces",
      description:
        "List office spaces with confidence, connect with serious prospects faster, and manage every inquiry from first contact to final deal.",
      href: "#/contact",
      iconTone: "lavender" as const,
      featured: false,
    },
    {
      id: "managers",
      title: "Retail Spaces",
      description:
        "Find verified retail spaces that match your budget, location, and business needs without wasting time on outdated listings.",
      href: "#/contact",
      iconTone: "lavenderAlt" as const,
      featured: false,
    },
    {
      id: "agents",
      title: "Warehouses",
      description:
        "Discover warehouses that fit your operational needs, manage inquiries efficiently, and move from property search to deal closure faster.",
      href: "#/contact",
      iconTone: "mint" as const,
      featured: false,
    },
    {
      id: "",
      title: "Commercial Buildings",
      description:
        "Explore commercial buildings that match your business requirements, connect with the right one, & manage the entire deal journey seamlessly.",
      href: "",
      featured: false,
    },
  ],
} as const;

export const sellersPropertyContent = {
  eyebrow: "FOR SELLERS",
  title: "Put Your Property In Front Of The Right Audience",

  cta: {
    label: "Register Your Interest",
    href: "#/contact",
  },

  roles: [
    {
      id: "showcase-properties",
      title: "Showcase properties",
      description:
        "Present your properties with compelling visuals and key details that capture attention and build buyer interest.",
      featured: false,
    },
    {
      id: "increase-visibility",
      title: "Increase visibility",
      description:
        "Get your listings in front of more relevant audiences and increase your chances of attracting the right buyers.",
      featured: false,
    },
    {
      id: "reach-potential-buyers",
      title: "Reach potential buyers",
      description:
        "Connect directly with serious buyers actively searching for properties that match your listing.",
      featured: false,
    },
    {
      id: "generate-enquiries",
      title: "Generate enquiries",
      description:
        "Turn property interest into genuine enquiries and meaningful conversations that move deals forward.",
      featured: true,
    },
  ],
} as const;

export const aboutUsSectionContent = {
  title: "What We're Building",
  roles: [
    {
      eyebrow: "Our Vision",
      id: "showcase-properties",
      title: "Creating a More Connected Real Estate Ecosystem",
      description:
        "Our vision goes beyond property listings. We’re creating an ecosystem where buyers, sellers, agents, & developers can discover opportunities, build meaningful connections, and move forward with greater confidence. By bringing technology & real estate together, we aim to create an experience that is more accessible, transparent, and convenient for everyone.",
      featured: false,
    },
    {
      eyebrow: "Our Mision",
      id: "reach-potential-buyers",
      title: "Making Every Property Journey More Meaningful",
      description:
        "Our mission is to simplify the way people discover, explore, and connect around real estate. We’re focused on creating technology that reduces complexity, improves access to relevant information, and helps people make better property decisions while giving real estate professionals better ways to showcase their properties and connect with potential customers.",
      featured: false,
    },
  ],
} as const;

export const propertyTypesContent = {
  eyebrow: "Residential",
  title: "Find a Place That Feels Like Home",
  description:
    "Say goodbye to outdated listings. Propertyizor brings verified properties, valuation insights, and deal tracking into one trusted platform.",
  propertyTypes: [
    {
      id: "apartments",
      title: "Apartments",
      description: "",
    },
    {
      id: "villas",
      title: "Villas",
      description: "",
    },
    {
      id: "independentHouses",
      title: "Independent Houses",
      description: "",
    },
    {
      id: "residentialCommunities",
      title: "Residential Communities",
      description: "",
    },
  ],
} as const;

export const propertyTypesTwoContent = {
  eyebrow: "Solutions",
  title: "Discover What's Coming Next",
  description:
    "Say goodbye to outdated listings. Propertyizor brings verified properties, valuation insights, and deal tracking into one trusted platform.",
  propertyTypes: [
    {
      id: "residential_projects",
      title: "Residential Projects",
      description: "",
    },
    {
      id: "commerical_projects",
      title: "Commercial Projects",
      description: "",
    },
    {
      id: "upcoming_developments",
      title: "Upcoming Developments",
      description: "",
    },
    {
      id: "investment_opportunities",
      title: "Investment Opportunities",
      description: "",
    },
  ],
} as const;

export const impactMetricsContent = {
  metrics: [
    { id: "properties", value: 24, suffix: "k+", label: "Total Properties" },
    { id: "tenants", value: 32, suffix: "k+", label: "Active Tenants" },
    { id: "growth", value: 12, suffix: "%", label: "Avg. Growth" },
    {
      id: "satisfaction",
      value: 99,
      suffix: "%",
      label: "Client Satisfaction",
    },
  ],
} as const;

export const blogPreviewContent = {
  eyebrow: "Insights",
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
      id: "ai",
      category: "Technology",
      title: "How AI is Reshaping Maintenance Operations",
      excerpt:
        "Predictive maintenance is no longer a luxury. Learn how to use data to prevent costly repairs before they happen.",
      href: "#",
      imageAlt: "Luxury estate exterior with manicured lawn",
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
  supporting: "Tell us about your business. We'll show you how Orgatry fits.",
  submitLabel: "Send Enquiry",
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
      { label: "Updates", href: "/contact" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Careers", href: "/contact" },
      { label: "Blog", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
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
