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
    "PIRNAV helps businesses establish a strong digital presence through search engine optimisation, social media management and targeted online advertising. We focus on understanding your business objectives, identifying relevant audiences and developing marketing strategies that support meaningful customer engagement.",
    "Our approach combines creative communication, structured campaign planning and performance analysis to help businesses make informed marketing decisions.",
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
    "A strong digital presence allows businesses to communicate their value, connect with customers and build lasting brand recognition. Effective digital marketing requires a clear understanding of customer behaviour, market trends and suitable communication channels.",
    "At PIRNAV, we bring together marketing strategy, content planning and performance monitoring to support business objectives. Our services are designed to help organisations maintain a consistent online presence and identify new opportunities for customer engagement.",
    "Whether you are establishing a new brand or improving your existing digital marketing activities, we focus on practical strategies aligned with your business requirements.",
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
      "Improve your website's organic search visibility through keyword research, on-page optimisation, technical improvements and relevant content. Our approach focuses on helping potential customers discover your business through search engines.",
    iconKey: "search",
  },
  {
    id: "social-media",
    title: "Social Media Management",
    description:
      "Build a consistent brand presence across relevant social media platforms. We support content planning, publishing schedules, audience engagement and performance monitoring based on business objectives.",
    iconKey: "share",
  },
  {
    id: "online-advertising",
    title: "Online Advertising",
    description:
      "Reach relevant audiences through structured digital advertising campaigns. Campaigns are planned around target audiences, available budgets and marketing objectives, with ongoing performance monitoring.",
    iconKey: "megaphone",
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    description:
      "Communicate your brand's products, services and expertise through meaningful digital content. Develop consistent messaging that addresses customer interests and supports brand awareness.",
    iconKey: "fileText",
  },
  {
    id: "marketing-strategy",
    title: "Digital Marketing Strategy",
    description:
      "Create a structured marketing roadmap based on business goals, audience requirements, competitor research and suitable digital channels.",
    iconKey: "compass",
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Performance Reporting",
    description:
      "Understand marketing performance through website traffic, audience engagement, campaign metrics and conversion tracking. Use these insights to identify improvement opportunities and support future marketing decisions.",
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
      "Monitor keyword performance, search impressions, and organic traffic trends to guide technical optimisation and content priorities.",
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
      "Coordinate publishing schedules with content calendars, post previews, and audience engagement summaries across active channels.",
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
      "Plan and review targeted advertising campaigns with clear audience segments, budget pacing, and ongoing performance monitoring.",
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
      "Review website traffic sources, engagement trends, and conversion activity in unified reports to support informed marketing decisions.",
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
    title: "Discover",
    description:
      "Understand business requirements, marketing objectives and brand positioning.",
    iconKey: "compass",
  },
  {
    step: "02",
    title: "Research",
    description:
      "Analyse target audiences, competitors, keywords and suitable marketing channels.",
    iconKey: "search",
  },
  {
    step: "03",
    title: "Strategise",
    description:
      "Prepare a structured marketing plan, content calendar and campaign objectives.",
    iconKey: "clipboard",
  },
  {
    step: "04",
    title: "Execute",
    description:
      "Implement approved SEO activities, social media content and advertising campaigns.",
    iconKey: "megaphone",
  },
  {
    step: "05",
    title: "Measure",
    description:
      "Monitor campaign performance, website traffic and audience engagement.",
    iconKey: "barChart",
  },
  {
    step: "06",
    title: "Optimise",
    description:
      "Review performance insights and continuously refine marketing activities.",
    iconKey: "trending",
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
    "Improved online brand visibility",
    "Consistent brand communication",
    "Better understanding of customer behaviour",
    "Targeted audience engagement",
    "Structured advertising campaigns",
    "Data-informed marketing decisions",
    "Better visibility into campaign performance",
    "Opportunities for lead generation and business growth",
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
