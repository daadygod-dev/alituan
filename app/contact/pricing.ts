// Shared data and calculation logic for the Contact page's pricing
// estimator and service-request form.

export interface FeaturePill {
    id: string;
    label: string;
}

export interface ProjectType {
    id: string;
    name: string;
    icon: string; // Gravity UI icon name, resolved in price-estimator.tsx
    priceMin: number; // RWF
    priceMax: number; // RWF
    description: string;
    features: FeaturePill[];
}

export const projectTypes: ProjectType[] = [
    {
        id: "business-website",
        name: "Business Website",
        icon: "Globe",
        priceMin: 200000,
        priceMax: 650000,
        description:
            "Marketing sites, landing pages, and brochure-style business presence.",
        // DRAFT feature pills — placeholders for user review.
        features: [
            { id: "about-contact", label: "About/Contact Pages" },
            { id: "blog-cms", label: "Blog/CMS" },
            { id: "seo", label: "SEO Setup" },
            { id: "contact-forms", label: "Contact Forms" },
            { id: "analytics", label: "Analytics" },
        ],
    },
    {
        id: "fintech-platform",
        name: "Fintech Platform",
        icon: "Wallet",
        priceMin: 700000,
        priceMax: 2000000,
        description:
            "Financial tools, payment platforms, and compliance-aware systems.",
        // DRAFT feature pills — placeholders for user review.
        features: [
            { id: "payments", label: "Payment Processing" },
            { id: "kyc", label: "KYC/Verification" },
            { id: "tx-dashboard", label: "Transaction Dashboard" },
            { id: "security-hooks", label: "Security Audit Hooks" },
            { id: "roles", label: "Role-Based Access" },
        ],
    },
    {
        id: "education-tech",
        name: "Education Tech",
        icon: "GraduationCap",
        priceMin: 550000,
        priceMax: 1600000,
        description:
            "Learning platforms, course delivery, and student management tools.",
        // DRAFT feature pills — placeholders for user review.
        features: [
            { id: "course-builder", label: "Course Builder" },
            { id: "student-portal", label: "Student Portal" },
            { id: "quizzes", label: "Quizzes/Assessments" },
            { id: "progress-tracking", label: "Progress Tracking" },
            { id: "instructor-dashboard", label: "Instructor Dashboard" },
        ],
    },
    {
        id: "real-estate-site",
        name: "Real Estate Site",
        icon: "House",
        priceMin: 450000,
        priceMax: 1350000,
        description:
            "Property listings, search/filter tools, and agent-facing dashboards.",
        // DRAFT feature pills — placeholders for user review.
        features: [
            { id: "property-listings", label: "Property Listings" },
            { id: "search-filters", label: "Search & Filters" },
            { id: "map-integration", label: "Map Integration" },
            { id: "agent-dashboard", label: "Agent Dashboard" },
            { id: "inquiry-forms", label: "Inquiry Forms" },
        ],
    },
    {
        id: "commerce-marketplace",
        name: "E-commerce",
        icon: "ShoppingCart",
        priceMin: 700000,
        priceMax: 1950000,
        description:
            "Catalogs, carts, checkout, vendor views, and delivery-oriented flows.",
        // Fixed from the reference — do not change these labels.
        features: [
            { id: "catalog", label: "Product Catalog" },
            { id: "cart-checkout", label: "Cart & Checkout" },
            { id: "payment", label: "Payment Integration" },
            { id: "vendor-portal", label: "Vendor Portal" },
            { id: "delivery", label: "Delivery Workflow" },
            { id: "admin-dashboard", label: "Admin Dashboard" },
        ],
    },
    {
        id: "ai-services",
        name: "AI Services",
        icon: "Sparkles",
        priceMin: 50000,
        priceMax: 300000,
        description:
            "AI-powered content, video production, and product integrations.",
        // DRAFT feature pills — placeholders for user review.
        features: [
            { id: "ai-video", label: "AI Video Production" },
            { id: "content-generation", label: "Content Generation" },
            { id: "product-ai", label: "Product AI Integration" },
            { id: "model-tuning", label: "Custom Model Tuning" },
            { id: "chat-assistant", label: "Chat Assistant" },
        ],
    },
];

// PLACEHOLDER LOGIC: the +5% per selected feature is an invented formula.
// The real relationship between feature count and price has not been
// confirmed by the user.
export function calculateEstimateRange(
    projectType: ProjectType,
    selectedFeatureIds: string[]
): { min: number; max: number } {
    const featureCount = selectedFeatureIds.length;
    const featureMultiplier = 1 + featureCount * 0.05;

    return {
        min: Math.round(projectType.priceMin * featureMultiplier),
        max: Math.round(projectType.priceMax * featureMultiplier),
    };
}

// Fixed/manual rates only. No live exchange-rate API and no IP-based
// geolocation are used, by request.
export const exchangeRates = {
    RWF: { symbol: "RWF", rate: 1 },
    USD: { symbol: "$", rate: 1 / 1300 }, // PLACEHOLDER — user must supply real rate
} satisfies Record<string, { symbol: string; rate: number }>;

export type CurrencyCode = keyof typeof exchangeRates;

// Services.tsx links to /contact?service=<encodeURIComponent(title)> using
// these exact titles. Mapping reviewed for the new 6-category taxonomy:
// there is no clean category for IT support / virtual assistant work, so
// those fall back to the broadest category (Business Website).
const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
    "Web & App Development": "business-website",
    "Dashboards": "fintech-platform",
    "APIs & Payments": "fintech-platform",
    "AI-Powered Content & Video Production": "ai-services",
    "IT Infrastructure & Technical Support": "business-website",
    "AI-Assisted Product Development": "ai-services",
    "Virtual Assistant / Remote Technical Support": "business-website",
};

export function resolveProjectTypeFromService(
    service?: string | null
): string | null {
    if (!service) return null;

    const value = service.trim();
    const exact = SERVICE_TO_PROJECT_TYPE[value];
    if (exact) return exact;

    const normalized = value.toLowerCase();
    const byIdOrName = projectTypes.find(
        (type) =>
            type.id === normalized || type.name.toLowerCase() === normalized
    );
    if (byIdOrName) return byIdOrName.id;

    // Fallback for partial or unknown service strings.
    if (/(ai|video|content|model)/.test(normalized)) return "ai-services";
    if (/(estate|property|real)/.test(normalized)) return "real-estate-site";
    if (/(school|education|course|student)/.test(normalized)) {
        return "education-tech";
    }
    if (/(shop|store|commerce|marketplace|cart)/.test(normalized)) {
        return "commerce-marketplace";
    }
    if (/(finance|fintech|payment|bank|wallet)/.test(normalized)) {
        return "fintech-platform";
    }
    if (/(web|site|dashboard|app|support|infrastructure|assistant)/.test(normalized)) {
        return "business-website";
    }

    return null;
}
