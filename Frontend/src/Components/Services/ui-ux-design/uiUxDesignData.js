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
    "We create intuitive digital experiences that combine usability, functionality and consistent design. Our UI/UX services help businesses deliver accessible websites and applications.",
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
    "Effective design starts with understanding user needs and business requirements. We translate them into practical digital interfaces through visual, interaction and responsive design.",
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
      "Create responsive website interfaces with clear navigation, strong visual hierarchy and consistent brand presentation.",
    iconKey: "monitor",
  },
  {
    id: "application-design",
    title: "Application Design",
    description:
      "Design web and mobile application interfaces that make everyday workflows easier to follow.",
    iconKey: "layout",
  },
  {
    id: "wireframing-prototyping",
    title: "Wireframing & Prototyping",
    description:
      "Use wireframes and interactive prototypes to review user journeys and refine ideas before development.",
    iconKey: "pen",
  },
  {
    id: "user-research",
    title: "User Research & Experience Design",
    description:
      "Understand user needs and challenges to guide navigation, information structure and usability decisions.",
    iconKey: "search",
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description:
      "Define reusable interface components and visual patterns for consistency across products.",
    iconKey: "layers",
  },
  {
    id: "uiux-redesign",
    title: "UI/UX Redesign & Usability Improvement",
    description:
      "Review existing interfaces to identify usability and navigation issues and improve clarity and accessibility.",
    iconKey: "refresh",
  },
];

export const UIUX_PROCESS_STEPS = [
  {
    step: "01",
      title: "Understand",
    description:
      "Clarify business goals, user needs and product requirements.",
    iconKey: "compass",
  },
  {
    step: "02",
      title: "Design",
    description:
      "Shape information, navigation and interface patterns around user tasks.",
    iconKey: "search",
  },
  {
    step: "03",
      title: "Prototype",
    description:
      "Build wireframes and interactive prototypes to review key journeys.",
    iconKey: "layout",
  },
  {
    step: "04",
      title: "Refine & Deliver",
    description:
      "Refine the interface with feedback and prepare design specifications for implementation.",
    iconKey: "palette",
  },
  {
    step: "05",
      title: "Review",
      description: "Gather stakeholder feedback and confirm the proposed experience.",
      iconKey: "check",
  },
];

export const UIUX_SHOWCASE_ITEMS = [
  {
    id: "corporate-websites",
    label: "Illustrative Design Concept",
    title: "Corporate websites and customer portals",
    description:
      "Responsive layouts with clear hierarchy and consistent navigation across screen sizes.",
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
      "Structured data views and status indicators for everyday operational workflows.",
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
      "Touch-friendly interfaces with concise journeys and readable typography.",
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
    "Improved usability",
    "Simplified navigation",
    "Consistent brand experience",
    "Accessible responsive interfaces",
    "Reusable design components",
  ],
};

export const UIUX_TOOLS = [
  { id: "figma", name: "Figma", color: "#a259ff", iconKey: "figma" },
  { id: "html5", name: "HTML5", color: "#e34f26", iconKey: "html5" },
  { id: "css3", name: "CSS3", color: "#1572b6", iconKey: "css3" },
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
