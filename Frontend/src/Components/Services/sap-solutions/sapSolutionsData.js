import heroSapImg from "../../../assets/sap-solutions/hero-sap.jpg";
import overviewSapImg from "../../../assets/sap-solutions/overview-sap.jpg";
import benefitsSapImg from "../../../assets/sap-solutions/benefits-sap.jpg";
import heroCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const SAP_SERVICE_CONFIG = {
  serviceName: "SAP Solutions",
  contactSubject: "SAP Solutions",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "SAP Solutions", to: null },
    ],
    kicker: "SAP SOLUTIONS",
    titlePrefix: "Transform Your Business with",
    titleHighlight: "SAP Solutions",
    description:
      "We help businesses implement, customize, integrate and optimize SAP solutions to streamline operations, improve efficiency and support sustainable growth. From SAP S/4HANA implementation to system modernization and ongoing support, we deliver enterprise solutions aligned with your business requirements. Our approach helps organizations connect business processes, improve operational visibility and simplify complex enterprise workflows.",
    image: {
      src: heroSapImg,
      alt: "Enterprise SAP S/4HANA dashboard across desktop and laptop workstations",
    },
    badges: ["sap", "analytics", "cloud", "settings", "exchange"],
  },
  overview: {
    heading: "End-to-end SAP solutions for a connected enterprise.",
    description:
      "Our SAP solutions help organizations integrate business processes and improve visibility across departments. We support businesses throughout their SAP journey, from requirement analysis and implementation to customization, migration and ongoing maintenance. Our approach focuses on simplifying enterprise operations, improving data consistency and supporting informed business decisions. Whether you are implementing a new SAP environment or modernizing an existing system, we help align technology with your operational requirements.",
    image: {
      src: overviewSapImg,
      alt: "Enterprise consultants collaborating on an SAP implementation project",
    },
    pillars: [
      { id: "integrated", label: "Integrated Business Processes", iconKey: "settings" },
      { id: "visibility", label: "Real-time Business Visibility", iconKey: "layers" },
      { id: "reliable", label: "Reliable Enterprise Solutions", iconKey: "shield" },
      { id: "support", label: "End-to-End SAP Support", iconKey: "refresh" },
    ],
  },
  capabilitiesDescription:
    "A comprehensive range of SAP capabilities to implement, enhance, and optimize your enterprise operations.",
  capabilities: [
    {
      id: "sap-implementation",
      title: "SAP Implementation",
      description:
        "Support SAP implementation projects through business requirement analysis, system configuration, process alignment and deployment planning. Help organizations establish an enterprise platform that supports their operational requirements.",
      iconKey: "sap",
    },
    {
      id: "sap-customization",
      title: "Customization & Development",
      description:
        "Customize SAP applications and workflows according to business requirements. Develop enhancements, reports, extensions and interfaces that improve functionality and usability.",
      iconKey: "settings",
    },
    {
      id: "sap-integration",
      title: "SAP Integration",
      description:
        "Connect SAP systems with third-party applications, enterprise platforms and external services. Enable consistent data exchange and coordinated business processes across connected systems.",
      iconKey: "network",
    },
    {
      id: "sap-data-migration",
      title: "Data Migration",
      description:
        "Support structured migration of business data from legacy applications into SAP environments. Include data mapping, cleansing, validation and migration planning.",
      iconKey: "database",
    },
    {
      id: "sap-upgrade",
      title: "Upgrade & Transformation",
      description:
        "Help businesses modernize existing SAP environments, improve system capabilities and transition toward suitable SAP platforms and technologies.",
      iconKey: "cloudUpload",
    },
    {
      id: "sap-ams",
      title: "Support & AMS",
      description:
        "Provide ongoing application maintenance, issue resolution, performance monitoring and functional improvements to support reliable SAP operations.",
      iconKey: "headphones",
    },
  ],
  processHeading: "Our SAP Implementation Process",
  processSteps: [
    {
      step: "01",
      title: "Assessment & Requirement Analysis",
      description:
        "Understand business goals, existing systems, operational gaps, and SAP requirements.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Solution Design & Planning",
      description:
        "Define solution scope, architecture, process blueprints, and implementation roadmap.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Configuration & Development",
      description:
        "Configure SAP modules, build ABAP or Fiori enhancements, and set up integrations.",
      iconKey: "settings",
    },
    {
      step: "04",
      title: "Testing & Validation",
      description:
        "Validate end-to-end workflows, data migration accuracy, security, and business readiness.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Go-Live & Deployment",
      description:
        "Execute cutover activities and transition the SAP solution smoothly into production.",
      iconKey: "rocket",
    },
    {
      step: "06",
      title: "Post Go-Live Support & Optimization",
      description:
        "Provide ongoing AMS support, monitoring, and continuous process improvements.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    description:
      "Our SAP solutions help organizations streamline core enterprise operations, connect departments, and gain reliable operational visibility across finance, supply chain, and business workflows.",
    image: {
      src: benefitsSapImg,
      alt: "SAP enterprise analytics dashboard displaying operational KPIs and charts",
    },
    items: [
      "Improved operational efficiency",
      "Integrated business processes",
      "Greater process visibility",
      "Better data-driven decision-making",
      "Scalable enterprise operations",
      "Improved data consistency and control",
    ],
  },
  technologiesDescription:
    "We work with core SAP technologies and platforms to deliver maintainable, integrated, and business-aligned enterprise solutions.",
  // Verified from servicePageData.sap & servicesCatalog.js
  technologies: [
    { id: "sap-s4hana", name: "SAP S/4HANA", color: "#0070f2", iconKey: "sap" },
    { id: "sap-fiori", name: "SAP Fiori", color: "#0b7286", iconKey: "layout" },
    { id: "sap-btp", name: "SAP BTP", color: "#0353a4", iconKey: "cloud" },
    { id: "sap-integration-suite", name: "SAP Integration Suite", color: "#0d9488", iconKey: "network" },
    { id: "abap", name: "ABAP", color: "#1e3a5f", iconKey: "code" },
  ],
  faqs: [
    {
      id: "sap-supported",
      question: "What SAP solutions do you support?",
      answer:
        "We support SAP S/4HANA, SAP Fiori, SAP BTP, SAP Integration Suite, SAP BW/4HANA, ABAP development, and SAP Basis operational support aligned to your enterprise requirements.",
    },
    {
      id: "sap-migrate",
      question: "Can you help migrate existing systems to SAP?",
      answer:
        "Yes. We assist with structured data migration planning, data mapping, cleansing, validation, and transition from legacy applications into SAP environments.",
    },
    {
      id: "sap-custom",
      question: "Do you provide SAP customization and enhancements?",
      answer:
        "Yes. We deliver module customizations, ABAP enhancements, reports, Fiori user experiences, and custom interfaces tailored to your business processes.",
    },
    {
      id: "sap-timeline",
      question: "How long does an SAP implementation take?",
      answer:
        "Implementation timelines vary based on project scope, module complexity, data migration volume, integration requirements, and organizational readiness. We establish a clear schedule after requirement analysis.",
    },
    {
      id: "sap-ams-support",
      question: "Do you provide ongoing SAP support after go-live?",
      answer:
        "Yes. Application Management Services (AMS), issue resolution, performance monitoring, and functional enhancements can be included after go-live.",
    },
  ],
  relatedServices: [
    {
      id: "software-development",
      title: "Software Development",
      description: "Custom software, enterprise applications, and business automation.",
      to: "/services/application-development",
      image: {
        src: relatedSoftwareImg,
        alt: "Software development engineering workstation",
      },
    },
    {
      id: "cloud-solutions",
      title: "Cloud Solutions",
      description: "Cloud migration, deployment, hosting and management.",
      to: "/services/cloud-solutions",
      image: {
        src: heroCloudImg,
        alt: "Cloud computing infrastructure and monitoring environment",
      },
    },
    {
      id: "software-testing-qa",
      title: "Software Testing & QA",
      description: "Manual testing, automation testing, and performance QA.",
      to: "/services/testing-automation",
      image: {
        src: relatedQaImg,
        alt: "Software testing and quality assurance dashboard",
      },
    },
  ],
  cta: {
    iconKey: "laptop",
    heading: "Ready to optimize your business with SAP?",
    description:
      "Tell us about your business requirements. Let's explore the right SAP solution for your organization.",
  },
};
