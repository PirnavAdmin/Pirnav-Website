import heroMarketingImg from "../../../assets/digital-marketing/hero-marketing.jpg";
import approachMarketingImg from "../../../assets/digital-marketing/approach-marketing.jpg";
import benefitsMarketingImg from "../../../assets/digital-marketing/benefits-marketing.jpg";
import analyticsDashboardImg from "../../../assets/software-development/benefits-dashboard.jpg";

export const DM_SECTION_NAV = [
  { id: "dm-overview", label: "Overview", iconKey: "overview" },
  { id: "dm-capabilities", label: "Capabilities", iconKey: "capabilities" },
  { id: "dm-showcase", label: "Showcase", iconKey: "showcase" },
  { id: "dm-process", label: "Process", iconKey: "process" },
  { id: "dm-benefits", label: "Benefits", iconKey: "benefits" },
  { id: "dm-faqs", label: "FAQs", iconKey: "faqs" },
];

export const DM_HERO_CONTENT = {
  breadcrumb: [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Digital Marketing", to: null },
  ],
  kicker: "DIGITAL MARKETING SERVICES",
  title: "Build Your Brand. Reach the Right Audience.",
  paragraphs: [
    "We help businesses improve online visibility and connect with relevant audiences through search optimisation, social media and online advertising. Our work aligns channel and campaign choices with business objectives.",
  ],
  primaryCtaLabel: "Discuss Your Marketing Goals",
  secondaryCtaLabel: "Explore Our Services",
  image: {
    src: heroMarketingImg,
    alt: "Marketing strategist workstation displaying campaign analytics and social media content planner",
  },
};

export const DM_INTRO_CONTENT = {
  kicker: "OUR APPROACH",
  heading: "Helping Businesses Grow in the Digital World",
  paragraphs: [
    "Effective marketing starts with understanding your audience, objectives and channels. PIRNAV combines content planning and performance review to support consistent communication and informed campaign decisions.",
  ],
  image: {
    src: approachMarketingImg,
    alt: "Digital marketing team collaborating on SEO keyword strategy and content calendar",
  },
};

export const DM_CAPABILITIES = [
  {
    id: "seo",
    title: "Search Engine Optimisation (SEO)",
    description:
      "Improve organic search visibility through keyword research, on-page optimisation and relevant content.",
    iconKey: "search",
  },
  {
    id: "social-media",
    title: "Social Media Management",
    description:
      "Plan content, publishing schedules and audience engagement for relevant social platforms.",
    iconKey: "share",
  },
  {
    id: "online-advertising",
    title: "Online Advertising",
    description:
      "Plan digital advertising around target audiences, available budgets and marketing objectives.",
    iconKey: "megaphone",
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    description:
      "Develop consistent digital content that communicates your products, services and expertise.",
    iconKey: "fileText",
  },
  {
    id: "marketing-strategy",
    title: "Digital Marketing Strategy",
    description:
      "Set a practical marketing direction based on goals, audiences and suitable digital channels.",
    iconKey: "compass",
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Performance Reporting",
    description:
      "Review traffic, engagement and campaign measures to identify opportunities for improvement.",
    iconKey: "barChart",
  },
];

export const DM_SHOWCASE_TABS = [
  {
    id: "seo-visibility",
    tabLabel: "SEO & Search Visibility",
    badge: "Illustrative Dashboard",
    title: "SEO & Search Visibility",
    description:
      "Review search visibility and organic traffic trends to guide content and optimisation priorities.",
    points: [
      "Keyword ranking and search impression tracking",
      "On-page health and organic traffic trend analysis",
    ],
    image: {
      src: approachMarketingImg,
      alt: "Illustrative SEO keyword performance and organic search visibility dashboard",
    },
  },
  {
    id: "social-campaigns",
    tabLabel: "Social Media Campaigns",
    badge: "Illustrative Concept",
    title: "Social Media Campaigns",
    description:
      "Coordinate publishing schedules and review audience engagement across active channels.",
    points: [
      "Structured content calendar and campaign scheduling",
      "Post engagement and audience interaction monitoring",
    ],
    image: {
      src: heroMarketingImg,
      alt: "Illustrative social media content calendar and campaign planning view",
    },
  },
  {
    id: "paid-advertising",
    tabLabel: "Paid Advertising",
    badge: "Illustrative Concept",
    title: "Paid Advertising",
    description:
      "Plan targeted campaigns around audience segments, budget and performance monitoring.",
    points: [
      "Audience targeting and campaign structure",
      "Budget pacing and ad performance monitoring",
    ],
    image: {
      src: benefitsMarketingImg,
      alt: "Illustrative paid advertising campaign management and performance review",
    },
  },
  {
    id: "analytics-reporting-tab",
    tabLabel: "Analytics & Reporting",
    badge: "Illustrative Dashboard",
    title: "Analytics & Reporting",
    description:
      "Review traffic sources, engagement and conversion activity to inform marketing decisions.",
    points: [
      "Traffic source and audience behaviour breakdown",
      "Conversion activity and campaign reporting",
    ],
    image: {
      src: analyticsDashboardImg,
      alt: "Illustrative marketing analytics dashboard showing traffic sources and conversion trends",
    },
  },
];

export const DM_PROCESS_STEPS = [
  {
    step: "01",
      title: "Analyse",
    description:
      "Clarify objectives, audiences and brand position.",
    iconKey: "compass",
  },
  {
    step: "02",
      title: "Plan",
    description:
      "Select suitable channels, content and campaign priorities.",
    iconKey: "search",
  },
  {
    step: "03",
      title: "Execute",
    description:
      "Deliver approved content and campaign activities.",
    iconKey: "clipboard",
  },
  {
    step: "04",
      title: "Measure & Refine",
    description:
      "Review performance and adjust activities to support agreed objectives.",
    iconKey: "megaphone",
  },
];

export const DM_BENEFITS_CONTENT = {
  kicker: "BUSINESS VALUE",
  heading: "Supporting Your Business Beyond Visibility",
  image: {
    src: benefitsMarketingImg,
    alt: "Marketing professionals reviewing engagement trends and campaign performance",
  },
  items: [
    "Improved online visibility",
    "Consistent brand communication",
    "Relevant audience engagement",
    "Targeted campaign planning",
    "Performance-informed decisions",
  ],
};

// Verified social platforms present in existing PIRNAV codebase (Footer.jsx)
export const DM_PLATFORMS = [
  { id: "linkedin", name: "LinkedIn", color: "#0a66c2", iconKey: "linkedin" },
  { id: "instagram", name: "Instagram", color: "#e4405f", iconKey: "instagram" },
  { id: "facebook", name: "Facebook", color: "#1877f2", iconKey: "facebook" },
];

export const DM_WHY_ITEMS = [
  {
    id: "business-focused",
    title: "Business-Focused Strategy",
    description:
      "Marketing activities aligned with your business objectives and target audience.",
    iconKey: "target",
  },
  {
    id: "consistent-brand",
    title: "Consistent Brand Communication",
    description:
      "Structured content and messaging across relevant digital channels.",
    iconKey: "fileText",
  },
  {
    id: "performance-monitoring",
    title: "Performance Monitoring",
    description:
      "Regular campaign analysis to identify improvement opportunities.",
    iconKey: "barChart",
  },
  {
    id: "continuous-support",
    title: "Continuous Support",
    description:
      "Ongoing communication, campaign refinement and marketing assistance based on the agreed scope.",
    iconKey: "headphones",
  },
];

export const DM_FAQS = [
  {
    id: "dm-services",
    question: "What digital marketing services does PIRNAV provide?",
    answer:
      "Our core services include search engine optimisation, social media management and online advertising. Additional activities can be planned based on business requirements.",
  },
  {
    id: "seo-timeline",
    question: "How long does SEO take to deliver results?",
    answer:
      "SEO results depend on website condition, competition, content quality and search behaviour. Consistent optimisation and ongoing monitoring are important for long-term improvements.",
  },
  {
    id: "manage-social",
    question: "Can you manage social media accounts for businesses?",
    answer:
      "Social media management can be structured around brand objectives, relevant platforms, content requirements and audience engagement.",
  },
  {
    id: "measure-performance",
    question: "How do you measure campaign performance?",
    answer:
      "Performance can be evaluated using relevant metrics such as website traffic, search visibility, engagement, leads and conversions.",
  },
  {
    id: "improve-strategy",
    question: "Can you improve our existing digital marketing strategy?",
    answer:
      "Existing marketing activities can be reviewed to identify improvement opportunities and align future campaigns with business objectives.",
  },
  {
    id: "guarantee-rankings",
    question: "Do you guarantee search rankings or sales?",
    answer:
      "Marketing outcomes depend on multiple factors, including competition, budget and audience behaviour. Our approach focuses on structured execution, performance monitoring and continuous improvement.",
  },
];

export const DM_CTA_CONTENT = {
  heading: "Ready to Strengthen Your Digital Presence?",
  description:
    "Connect with the right audience, communicate your brand effectively and develop a digital marketing strategy aligned with your business goals.",
  buttonLabel: "Discuss Your Marketing Goals",
};
