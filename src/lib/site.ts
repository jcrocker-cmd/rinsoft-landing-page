// ── Central site config: single source of truth for brand, SEO, pricing ──
// Change SITE.url to your real domain before going live.

export const SITE = {
  name: "RinSoft ERP",
  legalName: "RinSoft",
  shortName: "RinSoft ERP",
  // Production domain (used for canonical URLs, OG, sitemap). Apex of your DNS.
  url: "https://rinsoft.cloud",
  demoUrl: "https://demo.erp.rinsoft.cloud/demo",
  locale: "en_PH",
  email: "narbajajc@gmail.com",
  phone: "+63 946 358 8376",
  description:
    "RinSoft ERP is an all-in-one cloud ERP software for Philippine businesses — inventory, accounting, point of sale (POS), HR & payroll, purchasing, and BIR-ready reports in one system.",
  tagline: "The All-in-One Cloud ERP for Growing Philippine Businesses",
  keywords: [
    "ERP",
    "ERP software",
    "ERP Philippines",
    "cloud ERP",
    "ERP system",
    "best ERP software",
    "inventory management software",
    "accounting software Philippines",
    "POS system Philippines",
    "HR and payroll software",
    "BIR compliant accounting",
    "RinSoft ERP",
    "ERP for small business",
    "online ERP",
  ],
} as const;

export type Tier = {
  id: string;
  name: string;
  basePrice: number; // monthly base, PHP
  includedUsers: number;
  perUser: number; // PHP per additional user / month
  includedBranches: number;
  perBranch: number; // PHP per additional branch / month
  maxUsers: number; // cap for the slider / tier ceiling
  highlight?: boolean;
  blurb: string;
  features: string[];
  excludedFeatures?: string[]; // shown with an ✗ (not in this plan)
};

export const TIERS: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    basePrice: 3000,
    includedUsers: 5,
    perUser: 300,
    includedBranches: 1,
    perBranch: 1000,
    maxUsers: 15,
    blurb: "For startups and single-branch shops getting organized.",
    features: [
      "Access to Full Version ERP",
      "Up to 5 system users",
      "+₱300 per additional user",
      "Single branch",
      "+₱1,000 per additional branch",
    ],
    excludedFeatures: ["Audit trail", "AI assistant"],
  },
  {
    id: "standard",
    name: "Standard",
    basePrice: 5000,
    includedUsers: 15,
    perUser: 250,
    includedBranches: 2,
    perBranch: 1000,
    maxUsers: 30,
    highlight: true,
    blurb: "For growing teams running two or more branches.",
    features: [
      "Access to Full Version ERP",
      "Up to 15 system users",
      "+₱250 per additional user",
      "2 branches included",
      "+₱1,000 per additional branch",
      "Audit trail",
      "AI assistant",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    basePrice: 10000,
    includedUsers: 30,
    perUser: 200,
    includedBranches: 5,
    perBranch: 1000,
    maxUsers: 60,
    blurb: "For multi-branch operations that need it all.",
    features: [
      "Access to Full Version ERP",
      "Up to 30 system users",
      "+₱200 per additional user",
      "5 branches included",
      "+₱1,000 per additional branch",
      "Audit trail",
      "AI assistant",
    ],
  },
];

export const ENTERPRISE = {
  id: "enterprise",
  name: "Enterprise",
  blurb: "Custom users, branches, modules, and reports — built around you.",
  features: [
    "Access to Full Version ERP",
    "Custom system users",
    "Custom branches",
    "Custom modules",
    "Custom reports",
    "Audit trail & AI assistant",
    "Dedicated onboarding & support",
  ],
};

export const MODULES = [
  { icon: "boxes", title: "Inventory", desc: "Real-time stock, multi-branch transfers, weighted costing, stock-in/out with GL counterparts." },
  { icon: "calculator", title: "Accounting", desc: "Double-entry GL, journals, AR/AP aging, trial balance, and BIR-ready books of accounts." },
  { icon: "shopping-cart", title: "Sales & Transactions", desc: "POS-style counter sales and invoicing with Senior/PWD discounts, returns, and order slips — built for Philippine retail." },
  { icon: "users", title: "HR & Payroll", desc: "Timekeeping, biometrics import, overtime, leaves, government deductions, and payslips." },
  { icon: "truck", title: "Purchasing", desc: "Purchase orders, receiving, supplier management, partial payments, and EWT handling." },
  { icon: "bar-chart", title: "Reports & Dashboards", desc: "Income statement, balance sheet, sales analytics, and audit trails at a glance." },
  { icon: "contact", title: "Customer Management", desc: "Customer master with contacts, credit limits, balances, AR aging, and statements of account." },
  { icon: "handshake", title: "CRM", desc: "Leads pipeline with drag-and-drop Kanban, activities and follow-ups, lead sources, convert-to-customer, and a CRM dashboard." },
  { icon: "kanban", title: "Project Management", desc: "Per-project Kanban boards with custom columns, drag-to-move tasks, task types, and a workload-by-project dashboard." },
  { icon: "shield", title: "Roles & Permissions", desc: "Role-based access control — granular permissions so each user only sees what they should." },
  { icon: "bot", title: "AI Assistant", desc: "Janot, a built-in AI assistant that answers how-to questions about every module, right in the app." },
];

export const FAQS = [
  {
    q: "What is RinSoft ERP?",
    a: "RinSoft ERP is an all-in-one cloud ERP software for Philippine businesses. It combines inventory, accounting, point of sale, HR & payroll, and purchasing into a single system you can access anywhere.",
  },
  {
    q: "How much does RinSoft ERP cost?",
    a: "Plans start at ₱3,000/month for Basic, ₱5,000/month for Standard, and ₱10,000/month for Premium. Enterprise pricing is custom. Use the pricing calculator to estimate your exact monthly cost based on users and branches.",
  },
  {
    q: "Is RinSoft ERP BIR compliant?",
    a: "Yes. RinSoft ERP produces BIR-ready books of accounts and supports compliant accounting workflows, including VAT and withholding tax handling.",
  },
  {
    q: "Can I add more users or branches later?",
    a: "Absolutely. Every plan scales — add users and branches anytime. Additional users and branches are billed at your plan's add-on rate.",
  },
  {
    q: "Do you offer onboarding and support?",
    a: "Yes. Every plan includes onboarding assistance, and Enterprise customers get dedicated onboarding and priority support.",
  },
];

export const PESO = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});
