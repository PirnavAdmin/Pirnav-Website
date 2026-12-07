import heroUiUxImg from "../../../assets/ui-ux-design/hero-uiux.jpg";
import overviewUiUxImg from "../../../assets/ui-ux-design/overview-uiux.jpg";
import benefitsUiUxImg from "../../../assets/ui-ux-design/benefits-uiux.jpg";
import showcaseWebImg from "../../../assets/web-development/benefits-web.jpg";
import showcaseDashboardImg from "../../../assets/software-development/benefits-dashboard.jpg";
import showcaseMobileImg from "../../../assets/mobile-development/hero-mobile.jpg";

export const UIUX_SECTION_NAV = [
  { id: "uiux-overview", label: "Overview", iconKey: "overview" },
  { id: "uiux-capabilities", label: "Capabilities", iconKey: "capabilities" },
  { id: "uiux-process", label: "Process", iconKey: "process" },
  { id: "uiux-showcase", label: "Showcase", iconKey: "showcase" },
  { id: "uiux-benefits", label: "Benefits", iconKey: "benefits" },
  { id: "uiux-faqs", label: "FAQs", iconKey: "faqs" },
];

export const UIUX_HERO_CONTENT = {
  breadcrumb: [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "UI/UX Design", to: null },
  ],
  kicker: "UI/UX DESIGN SERVICES",
  title: "Designing Digital Experiences That Work for People",
  description:
    "We design intuitive, accessible and visually engaging digital experiences that connect business objectives with user needs. From research and wireframing to interface design and interactive prototypes, our approach focuses on making websites and applications easier to use, understand and navigate.",
  primaryCtaLabel: "Discuss Your Project",
  secondaryCtaLabel: "Explore Our Capabilities",
  image: {
    src: heroUiUxImg,
    alt: "UI/UX design studio desk displaying wireframes, design systems, and desktop and mobile layouts",
  },
};

export const UIUX_INTRO_CONTENT = {
  kicker: "DESIGN WITH PURPOSE",
  heading: "Creating Experiences That Make a Difference",
  paragraphs: [
    "Effective digital design goes beyond visual appearance. It requires an understanding of how people interact with technology, what they expect from a product and how design can simplify their everyday tasks.",
    "At PIRNAV, we bring together user research, interaction design and visual design to create digital products that are practical, consistent and easy to use. Our design approach supports businesses in improving customer engagement, simplifying workflows and delivering better digital experiences across devices.",
  ],
  image: {
    src: overviewUiUxImg,
    alt: "UX designer reviewing wireframe sketches, user flows, and interface layouts",
  },
};

export const UIUX_CAPABILITIES = [
  {
    id: "website-design",
    title: "Website Design",
    description:
      "We design professional, responsive websites that communicate your brand clearly and help visitors find the information they need. Our approach focuses on navigation, visual hierarchy, accessibility and consistent experiences across screen sizes.",
    iconKey: "monitor",
  },
  {
    id: "application-design",
    title: "Application Design",
    description:
      "We create intuitive interfaces for web applications, mobile applications and enterprise software. Our designs simplify complex workflows and help users complete their tasks efficiently.",
    iconKey: "layout",
  },
  {
    id: "wireframing-prototyping",
    title: "Wireframing & Prototyping",
    description:
      "We transform business requirements into structured wireframes and interactive prototypes. This allows stakeholders to review user journeys, validate ideas and identify usability improvements before development begins.",
    iconKey: "pen",
  },
  {
    id: "user-research",
    title: "User Research & Experience Design",
    description:
      "We study user requirements, behaviours and challenges to understand how people interact with digital products. These insights help guide design decisions and create experiences aligned with real user needs.",
    iconKey: "search",
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description:
      "We develop reusable interface components, typography guidelines, colour systems and interaction patterns to maintain consistency across digital products and support efficient development.",
    iconKey: "layers",
  },
  {
    id: "uiux-redesign",
    title: "UI/UX Redesign & Usability Improvement",
    description:
      "We evaluate existing websites and applications to identify usability issues, inconsistent interfaces and navigation challenges. Our redesign approach focuses on improving clarity, accessibility and overall user experience.",
    iconKey: "refresh",
  },
];

export const UIUX_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand business objectives, product requirements, target users and existing challenges.",
    iconKey: "compass",
  },
  {
    step: "02",
    title: "Research",
    description:
      "Analyse user behaviour, customer journeys and relevant market design patterns.",
    iconKey: "search",
  },
  {
    step: "03",
    title: "Wireframe",
    description:
      "Define information architecture, page layouts, navigation and user flows.",
    iconKey: "layout",
  },
  {
    step: "04",
    title: "Design",
    description:
      "Create detailed visual interfaces with consistent branding, typography and reusable components.",
    iconKey: "palette",
  },
  {
    step: "05",
    title: "Prototype & Validate",
    description:
      "Develop interactive prototypes, gather feedback and refine the experience.",
    iconKey: "mouse",
  },
  {
    step: "06",
    title: "Deliver & Support",
    description:
      "Prepare design specifications and assets for development and support implementation.",
    iconKey: "check",
  },
];

export const UIUX_SHOWCASE_ITEMS = [
  {
    id: "corporate-websites",
    label: "Illustrative Design Concept",
    title: "Corporate websites and customer portals",
    description:
      "Responsive layouts designed for clear information hierarchy, accessible navigation, and consistent presentation across desktop, tablet, and mobile screens.",
    image: {
      src: showcaseWebImg,
      alt: "Illustrative multi-device corporate website concept across laptop, tablet, and smartphone",
    },
  },
  {
    id: "enterprise-dashboards",
    label: "Illustrative Design Concept",
    title: "Enterprise dashboards and web applications",
    description:
      "Structured data views, clear status indicators, and streamlined workflows built to reduce cognitive load in daily operational tools.",
    image: {
      src: showcaseDashboardImg,
      alt: "Illustrative enterprise analytics dashboard interface concept on a laptop",
    },
  },
  {
    id: "mobile-applications",
    label: "Illustrative Design Concept",
    title: "Mobile applications",
    description:
      "Touch-friendly mobile interfaces crafted around concise user journeys, legible typography, and consistent component patterns.",
    image: {
      src: showcaseMobileImg,
      alt: "Illustrative mobile application interface concept across modern smartphones",
    },
  },
];

export const UIUX_BENEFITS_CONTENT = {
  heading: "Good Design. Better Business Outcomes.",
  image: {
    src: benefitsUiUxImg,
    alt: "UI/UX design team reviewing application interfaces and user flows together",
  },
  items: [
    "Improved usability and customer engagement",
    "Simplified navigation and user journeys",
    "Consistent brand experience across devices",
    "Accessible and responsive digital interfaces",
    "Reduced design inconsistencies during development",
    "Reusable components that support future scalability",
  ],
};

// Verified against existing PIRNAV codebase (servicePageData.js & Dashboard.jsx)
export const UIUX_TOOLS = [
  { id: "figma", name: "Figma", color: "#a259ff", iconKey: "figma" },
  { id: "html5", name: "HTML5", color: "#e34f26", iconKey: "html5" },
  { id: "css3", name: "CSS3", color: "#1572b6", iconKey: "css3" },
  { id: "tailwind", name: "Tailwind CSS", color: "#06b6d4", iconKey: "tailwind" },
  { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
];

export const UIUX_FAQS = [
  {
    id: "ui-vs-ux",
    question: "What is the difference between UI and UX design?",
    answer:
      "UI design focuses on the visual appearance and interactive elements of a digital product, while UX design focuses on the overall experience, usability and how users accomplish their goals.",
  },
  {
    id: "redesign-existing",
    question: "Can you redesign an existing website or application?",
    answer:
      "We can evaluate existing interfaces, identify usability challenges and propose improvements aligned with business requirements and user expectations.",
  },
  {
    id: "interactive-prototypes",
    question: "Do you provide interactive prototypes before development?",
    answer:
      "Interactive prototypes help stakeholders understand the proposed design, review user flows and provide feedback before development begins.",
  },
  {
    id: "responsive-devices",
    question: "Will the designs be responsive across devices?",
    answer:
      "Our design approach considers desktop, tablet and mobile experiences to maintain usability and visual consistency across different screen sizes.",
  },
  {
    id: "design-handover",
    question: "Do you provide design handover for development teams?",
    answer:
      "Design handover can include interface specifications, reusable components, visual assets and interaction guidelines to support implementation.",
  },
];

export const UIUX_CTA_CONTENT = {
  heading: "Let's Create a Better Digital Experience",
  description:
    "Whether you are building a new digital product or improving an existing application, we can help you create an experience that puts your users first.",
  buttonLabel: "Discuss Your Design Project",
};
