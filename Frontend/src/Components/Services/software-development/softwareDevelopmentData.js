import heroWorkspaceImg from "../../../assets/software-development/hero-workspace.jpg";
import overviewTeamImg from "../../../assets/software-development/overview-team.jpg";
import benefitsDashboardImg from "../../../assets/software-development/benefits-dashboard.jpg";
import relatedWebImg from "../../../assets/software-development/related-web.jpg";
import relatedMobileImg from "../../../assets/software-development/related-mobile.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const SD_SECTION_NAV = [
  { id: "sd-overview", label: "Overview", iconKey: "overview" },
  { id: "sd-capabilities", label: "Capabilities", iconKey: "capabilities" },
  { id: "sd-process", label: "Process", iconKey: "process" },
  { id: "sd-technologies", label: "Technologies", iconKey: "technologies" },
  { id: "sd-benefits", label: "Benefits", iconKey: "benefits" },
  { id: "sd-faqs", label: "FAQs", iconKey: "faqs" },
];

export const SD_HERO_CONTENT = {
  breadcrumb: [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Software Development", to: null },
  ],
  kicker: "SOFTWARE DEVELOPMENT SERVICES",
  titlePrefix: "Build Reliable Software for",
  titleHighlight: "Your Business",
  description:
    "We design and develop custom software solutions that simplify business operations, improve productivity, and support long-term growth. From enterprise applications to workflow automation, our solutions are tailored to your business requirements. We focus on building reliable, scalable, secure, and user-friendly applications that integrate seamlessly with your existing systems.",
  primaryCtaLabel: "Discuss Your Project",
  secondaryCtaLabel: "Explore Our Capabilities",
  image: {
    src: heroWorkspaceImg,
    alt: "Modern software engineering workstation displaying code editor with navy and teal lighting",
  },
};

export const SD_OVERVIEW_CONTENT = {
  kicker: "SERVICE OVERVIEW",
  heading: "Software built around your business.",
  description:
    "Our software development services help businesses replace manual processes, modernize existing applications, and build dependable digital solutions. We understand your business objectives and develop software that aligns with your operational requirements. Our approach covers the complete software development lifecycle, including planning, architecture, design, development, testing, deployment, and maintenance. We focus on creating flexible solutions that improve productivity and support evolving business needs. Whether you require a new application or enhancements to an existing system, we aim to deliver practical and maintainable software solutions.",
  image: {
    src: overviewTeamImg,
    alt: "Software engineers collaborating in a modern development workspace",
  },
  pillars: [
    { id: "efficiency", label: "Business Efficiency", iconKey: "rocket" },
    { id: "scalable", label: "Scalable Solutions", iconKey: "layers" },
    { id: "secure", label: "Secure & Reliable", iconKey: "shield" },
    { id: "support", label: "End-to-End Support", iconKey: "support" },
  ],
};

export const SD_CAPABILITIES = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    description:
      "Tailored software applications designed around your unique business requirements, operational workflows, and organizational objectives.",
    iconKey: "code",
  },
  {
    id: "enterprise-apps",
    title: "Enterprise Applications",
    description:
      "Scalable business applications that connect departments, centralize information, and support efficient enterprise operations.",
    iconKey: "layers",
  },
  {
    id: "business-automation",
    title: "Business Automation",
    description:
      "Automate repetitive tasks, reduce manual workloads, and streamline everyday business processes through practical software solutions.",
    iconKey: "settings",
  },
  {
    id: "api-integration",
    title: "API & System Integration",
    description:
      "Connect existing applications, third-party platforms, and business systems to enable reliable communication and seamless data exchange.",
    iconKey: "plug",
  },
  {
    id: "app-modernization",
    title: "Application Modernization",
    description:
      "Upgrade existing software applications with modern architecture, improved performance, enhanced usability, and better maintainability.",
    iconKey: "refresh",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    description:
      "Support existing applications through ongoing enhancements, issue resolution, software updates, and technical maintenance.",
    iconKey: "headphones",
  },
];

export const SD_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand business objectives, challenges, user expectations, and functional requirements.",
    iconKey: "search",
  },
  {
    step: "02",
    title: "Planning & Solution Design",
    description:
      "Define the solution architecture, technology stack, project scope, and user experience.",
    iconKey: "clipboard",
  },
  {
    step: "03",
    title: "Development & Integration",
    description:
      "Build the software application and integrate the required systems and business functionalities.",
    iconKey: "code",
  },
  {
    step: "04",
    title: "Testing & Quality Assurance",
    description:
      "Validate application functionality, usability, performance, and reliability before deployment.",
    iconKey: "qa",
  },
  {
    step: "05",
    title: "Deployment & Launch",
    description:
      "Prepare the production environment and release the application for business use.",
    iconKey: "rocket",
  },
  {
    step: "06",
    title: "Maintenance & Continuous Improvement",
    description:
      "Provide ongoing technical assistance, enhancements, and application improvements based on project requirements.",
    iconKey: "headphones",
  },
];

export const SD_BENEFITS_CONTENT = {
  kicker: "BUSINESS BENEFITS",
  heading: "Delivering real business value.",
  description:
    "Our software solutions are designed to help organizations improve operational efficiency, simplify complex workflows, and establish dependable digital systems that support sustainable growth.",
  image: {
    src: benefitsDashboardImg,
    alt: "Enterprise software analytics dashboard displaying charts and operational metrics",
  },
  items: [
    "Improved operational efficiency",
    "Reduced manual workloads",
    "Scalable business applications",
    "Better system integration",
    "Long-term maintainability",
    "Enhanced user experience",
  ],
};

// Verified technologies from existing PIRNAV service & platform capabilities
export const SD_TECHNOLOGIES = [
  { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
  { id: "dotnet", name: "Microsoft .NET", color: "#512bd4", iconKey: "dotnet" },
  { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
  { id: "javascript", name: "JavaScript", color: "#eab308", iconKey: "javascript" },
  { id: "typescript", name: "TypeScript", color: "#3178c6", iconKey: "typescript" },
  { id: "sqlserver", name: "SQL Server", color: "#cc2927", iconKey: "sqlserver" },
  { id: "postgresql", name: "PostgreSQL", color: "#336791", iconKey: "postgresql" },
  { id: "azure", name: "Azure", color: "#0078d4", iconKey: "azure" },
];

export const SD_FAQS = [
  {
    id: "custom-software",
    question: "Do you develop custom software for businesses?",
    answer:
      "Yes. Software solutions can be designed around specific business requirements, operational workflows, and organizational objectives.",
  },
  {
    id: "existing-integration",
    question: "Can you integrate with our existing applications?",
    answer:
      "Integration requirements can be evaluated during the discovery and planning stage to determine suitable approaches for connecting existing applications and business systems.",
  },
  {
    id: "timeline",
    question: "How long does software development take?",
    answer:
      "Development timelines depend on project scope, complexity, functionality, integration requirements, and testing needs.",
  },
  {
    id: "post-support",
    question: "Do you provide post-development support?",
    answer:
      "Application maintenance, technical assistance, and ongoing enhancements can be included based on the agreed project requirements.",
  },
];

export const SD_RELATED_SERVICES = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Corporate websites, web applications, and digital portals.",
    to: "/services/web-development",
    image: {
      src: relatedWebImg,
      alt: "Web development service showcasing a modern web application interface",
    },
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    description: "Android, iOS, and cross-platform mobile applications.",
    to: "/services/mobile-app-development",
    image: {
      src: relatedMobileImg,
      alt: "Mobile application development showcasing a modern smartphone UI",
    },
  },
  {
    id: "software-testing-qa",
    title: "Software Testing & QA",
    description: "Manual testing, automation testing, and performance QA.",
    to: "/services/testing-automation",
    image: {
      src: relatedQaImg,
      alt: "Software testing and quality assurance dashboard showing passing checks",
    },
  },
];
