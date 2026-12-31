export const siteConfig = {
  name: "Zoiko Surplus",
  description: "Zoiko Surplus - a global surplus commerce and disposition platform.",
  email: "hello@zoikogroup.com",
};

export type NavItem = {
  label: string;
  href: string;
  // Items with a chevron in the design.
  menu?: boolean;
};

// Header navigation. Add a page here and it shows up in the header automatically.
export const navItems: NavItem[] = [
  { label: "Solutions", href: "#", menu: true },
  { label: "How It Works", href: "/how-the-platform-works" },
  { label: "Categories", href: "#", menu: true },
  { label: "Trust & Safety", href: "/trust-and-safety", menu: true },
  { label: "Resources", href: "#", menu: true },
  { label: "Company", href: "#", menu: true },
];

export const headerCta = { label: "Request Enterprise Demo", href: "/request-enterprise-demo" };

export const utilityLinks = [
  { label: "Help", href: "/help-center" },
  { label: "Accessibility", href: "#" },
];

export const categoryMenu = {
  hero: {
    icon: "/images/header/categories/categories-hero-icon.svg",
    title: "Categories",
    descriptionLines: [
      "Eligible surplus",
      "across industries,",
      "organized by a",
      "single taxonomy.",
    ],
    link: {
      label: "All categories",
      href: "/category-eligibility",
    },
  },
  groups: [
    {
      titleLines: ["Consumer & retail"],
      icon: "/images/header/categories/consumer-retail-icon.svg",
      descriptionLines: ["Everyday goods with clear", "condition definitions."],
      links: [
        {
          titleLines: ["Electronics &", "Technology"],
          icon: "/images/header/categories/electronics-technology-icon.svg",
          href: "/categories-consumer-electronics",
        },
        {
          titleLines: ["Apparel & Footwear"],
          icon: "/images/header/categories/apparel-footwear-icon.svg",
          href: "/categories-apparel-footwear",
        },
        {
          titleLines: ["Home & Furniture"],
          icon: "/images/header/categories/home-furniture-icon.svg",
          href: "/home-lifestyle",
        },
        {
          titleLines: ["Consumer Goods &", "General Merchandise"],
          icon: "/images/header/categories/consumer-goods-icon.svg",
          href: "/category-eligibility",
        },
      ],
    },
    {
      titleLines: ["Industrial & built", "environment"],
      icon: "/images/header/categories/industrial-built-icon.svg",
      descriptionLines: ["Equipment and materials, with specs and location."],
      links: [
        {
          titleLines: ["Industrial Machinery", "& Equipment"],
          icon: "/images/header/categories/industrial-machinery-icon.svg",
          href: "/industries-served",
        },
        {
          titleLines: ["Construction &", "Materials"],
          icon: "/images/header/categories/construction-materials-icon.svg",
          href: "/industries-served",
        },
        {
          titleLines: ["Energy &", "Infrastructure"],
          icon: "/images/header/categories/energy-infrastructure-icon.svg",
          href: "/industries-served",
        },
        {
          titleLines: ["Agriculture &", "Equipment"],
          icon: "/images/header/categories/agriculture-equipment-icon.svg",
          href: "/industries-served",
        },
      ],
    },
    {
      titleLines: ["Mobility &", "regulated"],
      icon: "/images/header/categories/mobility-regulated-icon.svg",
      descriptionLines: ["Goods that need title,", "regulatory checks."],
      links: [
        {
          titleLines: ["Automotive &", "Transportation"],
          icon: "/images/header/categories/automotive-transportation-icon.svg",
          href: "/industries-served",
        },
        {
          titleLines: ["Healthcare & Life", "Sciences"],
          icon: "/images/header/categories/healthcare-life-sciences-icon.svg",
          href: "/product-safety",
        },
      ],
    },
    {
      titleLines: ["Perishables &", "other"],
      icon: "/images/header/categories/perishables-other-icon.svg",
      descriptionLines: ["Expiry and lot traceability", "where they apply."],
      links: [
        {
          titleLines: ["Food & Beverage"],
          icon: "/images/header/categories/food-beverage-icon.svg",
          href: "/product-safety",
        },
        {
          titleLines: ["Other Eligible", "Surplus"],
          icon: "/images/header/categories/other-eligible-surplus-icon.svg",
          href: "/category-eligibility",
        },
      ],
    },
  ],
  promo: {
    image: "/images/header/categories/categories-promo-banner.webp",
    alt: "Warehouse storage racks filled with surplus boxes and crates",
    ctaLabel: "Search Inventory",
    ctaHref: "/for-verified-buyers",
  },
  footer: {
    note: "Category availability varies by country and region.",
    links: [
      { label: "Explore All Categories", href: "/category-eligibility" },
      { label: "Search Eligible Inventory", href: "/for-verified-buyers" },
    ],
  },
} as const;

export const companyMenu = {
  hero: {
    icon: "/images/header/company/company-hero-icon.svg",
    title: "Company",
    descriptionLines: [
      "Who we are, how",
      "we operate and",
      "how to reach us.",
    ],
    link: {
      label: "About us",
      href: "/about",
    },
  },
  groups: [
    {
      title: "About",
      icon: "/images/header/company/about-icon.svg",
      descriptionLines: ["What we do and the thinking behind", "it."],
      links: [
        {
          title: "About Zoiko Surplus",
          icon: "/images/header/company/about-zoiko-surplus-icon.svg",
          href: "/about",
        },
        {
          title: "Mission & Vision",
          icon: "/images/header/company/mission-vision-icon.svg",
          href: "/our-approach",
        },
        {
          title: "Our Operating Model",
          icon: "/images/header/company/operating-model-icon.svg",
          href: "/how-the-model-works",
        },
        {
          title: "Sustainability Approach",
          icon: "/images/header/company/sustainability-approach-icon.svg",
          href: "/our-approach",
        },
      ],
    },
    {
      title: "Corporate",
      icon: "/images/header/company/corporate-icon.svg",
      descriptionLines: ["Group relationship, governance", "and company details."],
      links: [
        {
          title: "Zoiko Supply Group",
          icon: "/images/header/company/zoiko-supply-group-icon.svg",
          href: "/company-corporate-information",
        },
        {
          title: "Corporate Information",
          icon: "/images/header/company/corporate-information-icon.svg",
          href: "/company-corporate-information",
        },
        {
          title: "Global Presence",
          icon: "/images/header/company/global-presence-icon.svg",
          href: "/where-we-operate",
        },
        {
          title: "Governance",
          icon: "/images/header/company/governance-icon.svg",
          href: "/legal-center",
        },
      ],
    },
    {
      title: "Engage",
      icon: "/images/header/company/engage-icon.svg",
      descriptionLines: ["Work with us, join us or get in", "touch."],
      links: [
        {
          title: "Partners & Alliances",
          icon: "/images/header/company/partners-alliances-icon.svg",
          href: "/for-partners",
        },
        {
          title: "Careers",
          icon: "/images/header/company/careers-icon.svg",
          href: "/company-corporate-information",
        },
        {
          title: "Newsroom",
          icon: "/images/header/company/newsroom-icon.svg",
          href: "/knowledge-center",
        },
        {
          title: "Contact Us",
          icon: "/images/header/company/contact-us-icon.svg",
          href: "/contact",
        },
      ],
    },
  ],
  promo: {
    image: "/images/header/company/company-promo-banner.webp",
    alt: "Logistics operator moving palletized surplus stock in warehouse",
    ctaLabel: "Our Operating Model",
    ctaHref: "/how-the-model-works",
  },
} as const;

export const trustSafetyMenu = {
  hero: {
    icon: "/images/header/trust-safety/trust-safety-hero-icon.svg",
    titleLines: ["Trust &", "Safety"],
    descriptionLines: [
      "How participation,",
      "seller controls and",
      "evidence work on",
      "the platform.",
    ],
    link: {
      label: "Overview",
      href: "/trust-and-safety",
    },
  },
  groups: [
    {
      titleLines: ["Participation"],
      icon: "/images/header/trust-safety/participation-icon.svg",
      descriptionLines: ["Who can take part, and how", "access is decided."],
      links: [
        {
          titleLines: ["Identity & Business", "Verification"],
          icon: "/images/header/trust-safety/identity-verification-icon.svg",
          href: "/business-verification",
        },
        {
          titleLines: ["Buyer Eligibility"],
          icon: "/images/header/trust-safety/buyer-eligibility-icon.svg",
          href: "/buyer-qualification",
        },
        {
          titleLines: ["Partner Qualification"],
          icon: "/images/header/trust-safety/partner-qualification-icon.svg",
          href: "/partner-participation",
        },
      ],
    },
    {
      titleLines: ["Seller governance"],
      icon: "/images/header/trust-safety/seller-governance-icon.svg",
      descriptionLines: ["What sellers authorize and", "what is not allowed."],
      links: [
        {
          titleLines: ["Seller-Controlled", "Visibility"],
          icon: "/images/header/trust-safety/seller-visibility-icon.svg",
          href: "/solution-private-marketplaces",
        },
        {
          titleLines: ["Disposition Policies"],
          icon: "/images/header/trust-safety/disposition-policies-icon.svg",
          href: "/brand-protection",
        },
        {
          titleLines: ["Product Restrictions"],
          icon: "/images/header/trust-safety/product-restrictions-icon.svg",
          href: "/product-safety",
        },
      ],
    },
    {
      titleLines: ["Transactions &", "evidence"],
      icon: "/images/header/trust-safety/transactions-evidence-icon.svg",
      descriptionLines: ["The controls and records", "behind a transaction."],
      links: [
        {
          titleLines: ["Transaction", "Protection"],
          icon: "/images/header/trust-safety/transaction-protection-icon.svg",
          href: "/solution-offers-and-transactions",
        },
        {
          titleLines: ["Chain of Custody &", "Evidence"],
          icon: "/images/header/trust-safety/chain-of-custody-icon.svg",
          href: "/recovery-guide",
        },
        {
          titleLines: ["Disputes &", "Resolution"],
          icon: "/images/header/trust-safety/disputes-resolution-icon.svg",
          href: "/report-an-issue",
        },
      ],
    },
    {
      titleLines: ["Platform security"],
      icon: "/images/header/trust-safety/platform-security-icon.svg",
      descriptionLines: ["How data is handled and", "which rules apply."],
      links: [
        {
          titleLines: ["Privacy & Data", "Protection"],
          icon: "/images/header/trust-safety/privacy-data-icon.svg",
          href: "/privacy-notice",
        },
        {
          titleLines: ["Security Practices"],
          icon: "/images/header/trust-safety/security-practices-icon.svg",
          href: "/trust-and-safety",
        },
        {
          titleLines: ["Compliance", "Overview"],
          icon: "/images/header/trust-safety/compliance-overview-icon.svg",
          href: "/legal-center",
        },
      ],
    },
  ],
  promo: {
    image: "/images/header/trust-safety/trust-safety-promo-banner.webp",
    alt: "Warehouse operations specialist overseeing surplus inventory compliance",
    ctaLabel: "See How",
    ctaHref: "/trust-and-safety",
  },
} as const;

export const resourcesMenu = {
  hero: {
    icon: "/images/header/resources/resources-hero-icon.svg",
    title: "Resources",
    descriptionLines: [
      "Guides and help",
      "for every side of a",
      "surplus",
      "transaction.",
    ],
    link: {
      label: "All guides",
      href: "/knowledge-center",
    },
  },
  groups: [
    {
      title: "Start here",
      icon: "/images/header/resources/start-here-icon.svg",
      descriptionLines: ["The basics of the platform and its terms."],
      links: [
        {
          titleLines: ["Resource Center"],
          icon: "/images/header/resources/resource-center-icon.svg",
          href: "/knowledge-center",
        },
        {
          titleLines: ["How It Works"],
          icon: "/images/header/resources/how-it-works-icon.svg",
          href: "/how-the-platform-works",
        },
        {
          titleLines: ["Frequently Asked", "Questions"],
          icon: "/images/header/resources/faq-icon.svg",
          href: "/frequently-asked-questions",
        },
        {
          titleLines: ["Platform Glossary"],
          icon: "/images/header/resources/platform-glossary-icon.svg",
          href: "/access-explained",
        },
      ],
    },
    {
      title: "For sellers",
      icon: "/images/header/resources/for-sellers-icon.svg",
      descriptionLines: ["Prepare, qualify and place", "excess inventory."],
      links: [
        {
          titleLines: ["Seller Guide"],
          icon: "/images/header/resources/seller-guide-icon.svg",
          href: "/seller-overview",
        },
        {
          titleLines: ["Inventory", "Preparation"],
          icon: "/images/header/resources/inventory-preparation-icon.svg",
          href: "/seller-readiness-guide",
        },
        {
          titleLines: ["Disposition", "Playbooks"],
          icon: "/images/header/resources/disposition-playbooks-icon.svg",
          href: "/recovery-guide",
        },
        {
          titleLines: ["Enterprise", "Onboarding"],
          icon: "/images/header/resources/enterprise-onboarding-icon.svg",
          href: "/for-enterprise-sellers",
        },
      ],
    },
    {
      title: "For buyers",
      icon: "/images/header/resources/for-buyers-icon.svg",
      descriptionLines: ["Get verified and understand", "what you buy."],
      links: [
        {
          titleLines: ["Buyer Guide"],
          icon: "/images/header/resources/buyer-guide-icon.svg",
          href: "/buyer-qualification",
        },
        {
          titleLines: ["Verification Guide"],
          icon: "/images/header/resources/verification-guide-icon.svg",
          href: "/business-verification",
        },
        {
          titleLines: ["Inventory Condition", "Standards"],
          icon: "/images/header/resources/inventory-condition-icon.svg",
          href: "/category-eligibility",
        },
        {
          titleLines: ["Collection &", "Logistics"],
          icon: "/images/header/resources/collection-logistics-icon.svg",
          href: "/logistics-coordination",
        },
      ],
    },
    {
      title: "Help & insight",
      icon: "/images/header/resources/help-insight-icon.svg",
      descriptionLines: ["Support, market reading and", "updates."],
      links: [
        {
          titleLines: ["Help Center"],
          icon: "/images/header/resources/help-center-icon.svg",
          href: "/help-center",
        },
        {
          titleLines: ["Support Contact"],
          icon: "/images/header/resources/support-contact-icon.svg",
          href: "/contact",
        },
        {
          titleLines: ["Industry Insights"],
          icon: "/images/header/resources/industry-insights-icon.svg",
          href: "/industries-served",
        },
        {
          titleLines: ["News & Updates"],
          icon: "/images/header/resources/news-updates-icon.svg",
          href: "/knowledge-center",
        },
      ],
    },
  ],
  promo: {
    image: "/images/header/resources/resources-promo-banner.webp",
    alt: "Apparel buyer inspecting surplus garments on racks",
    ctaLabel: "Start Here",
    ctaHref: "/how-it-works",
  },
} as const;

export const solutionsMenu = {
  hero: {
    icon: "/images/header/solutions/solutions-hero-icon.svg",
    title: "Solutions",
    descriptionLines: [
      "End-to-end surplus",
      "inventory solutions",
      "for sellers, buyers",
      "and partners.",
    ],
    link: {
      label: "All solutions",
      href: "/enterprise-overview",
    },
  },
  groups: [
    {
      title: "For Sellers",
      icon: "/images/header/solutions/for-sellers-icon.svg",
      descriptionLines: ["Recover value from excess inventory", "with control and compliance."],
      links: [
        {
          titleLines: ["Surplus Enterprise"],
          icon: "/images/header/solutions/surplus-enterprise-icon.svg",
          href: "/enterprise-overview",
        },
        {
          titleLines: ["Inventory Qualification"],
          icon: "/images/header/solutions/inventory-qualification-icon.svg",
          href: "/category-eligibility",
        },
        {
          titleLines: ["Seller-Controlled Markets"],
          icon: "/images/header/solutions/seller-controlled-markets-icon.svg",
          href: "/solution-private-marketplaces",
        },
        {
          titleLines: ["Disposition Governance"],
          icon: "/images/header/solutions/disposition-governance-icon.svg",
          href: "/brand-protection",
        },
      ],
    },
    {
      title: "For Buyers",
      icon: "/images/header/solutions/for-buyers-icon.svg",
      descriptionLines: ["Access eligible surplus inventory", "across multiple industries."],
      links: [
        {
          titleLines: ["Surplus Exchange"],
          icon: "/images/header/solutions/surplus-exchange-icon.svg",
          href: "/solution-surplus-exchange",
        },
        {
          titleLines: ["Become a Verified", "Buyer"],
          icon: "/images/header/solutions/verified-buyer-icon.svg",
          href: "/become-a-verified-buyer",
        },
        {
          titleLines: ["Private Market Access"],
          icon: "/images/header/solutions/private-market-access-icon.svg",
          href: "/buyer-access",
        },
        {
          titleLines: ["Browse Eligible", "Inventory"],
          icon: "/images/header/solutions/browse-inventory-icon.svg",
          href: "/for-verified-buyers",
        },
      ],
    },
    {
      title: "For Partners",
      icon: "/images/header/solutions/for-partners-icon.svg",
      descriptionLines: ["Expand recovery, logistics and", "redistribution opportunities."],
      links: [
        {
          titleLines: ["Surplus Network"],
          icon: "/images/header/solutions/surplus-network-icon.svg",
          href: "/solution-surplus-network",
        },
        {
          titleLines: ["Logistics & Collection"],
          icon: "/images/header/solutions/logistics-collection-icon.svg",
          href: "/logistics-coordination",
        },
        {
          titleLines: ["Redistribution &", "Recovery"],
          icon: "/images/header/solutions/redistribution-recovery-icon.svg",
          href: "/recovery-guide",
        },
        {
          titleLines: ["Apply as a Partner"],
          icon: "/images/header/solutions/apply-partner-icon.svg",
          href: "/join-partner-network",
        },
      ],
    },
  ],
  promo: {
    image: "/images/header/solutions/solutions-promo-banner.webp",
    alt: "Warehouse inventory team reviewing surplus stock on shelves",
    ctaLabel: "Explore the Platform",
    ctaHref: "/how-the-platform-works",
  },
} as const;
