import heroMaintenanceImg from "../../../assets/maintenance-support/hero-maintenance.jpg";
import overviewMaintenanceImg from "../../../assets/maintenance-support/overview-maintenance.jpg";
import benefitsMaintenanceImg from "../../../assets/maintenance-support/benefits-maintenance.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const MAINTENANCE_SERVICE_CONFIG = {
  serviceName: "Maintenance & Support",
  contactSubject: "Maintenance & Support",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Maintenance & Support", to: null },
    ],
    kicker: "TRAINING & SUPPORT",
    titlePrefix: "Keep Your Applications",
    titleHighlight: "Running at Their Best.",
    description:
      "Building an application is only the beginning. Regular maintenance, timely updates and reliable technical support help keep it running smoothly. At PIRNAV, we help businesses manage their existing applications, resolve technical issues and improve performance as their needs change.",
    primaryCtaLabel: "Discuss Your Requirements",
    secondaryCtaLabel: "Explore Our Services",
    image: {
      src: heroMaintenanceImg,
      alt: "IT support engineers monitoring application health and resolving technical issues in a modern office",
    },
    badges: ["activity", "wrench", "shield", "server", "headphones"],
  },
  overview: {
    heading: "Reliable Support Beyond Development",
    description: [
      "Applications need regular attention to remain secure, stable and useful. Whether it is fixing an unexpected issue, updating an existing feature or improving system performance, our team helps businesses maintain their applications without unnecessary disruption.",
      "We work with your existing systems, understand how they operate and provide support based on your business requirements.",
    ],
    image: {
      src: overviewMaintenanceImg,
      alt: "Software engineer and technical lead reviewing system diagnostics and application architecture",
    },
    pillars: [
      { id: "monitoring", label: "Application Monitoring", iconKey: "activity" },
      { id: "bug-fixes", label: "Timely Bug Fixes", iconKey: "wrench" },
      { id: "security", label: "Security Updates", iconKey: "shield" },
      { id: "support", label: "Dedicated Support", iconKey: "headphones" },
    ],
  },
  capabilitiesHeading: "Our Maintenance & Support Services",
  capabilitiesDescription:
    "Practical maintenance and technical support services designed to keep your business applications stable, secure and responsive.",
  capabilities: [
    {
      id: "application-monitoring",
      title: "Application Monitoring",
      description:
        "We monitor application health and identify potential issues before they affect everyday business operations.",
      iconKey: "activity",
    },
    {
      id: "bug-fixes-patches",
      title: "Bug Fixes & Patches",
      description:
        "We investigate reported issues, fix application errors and apply necessary patches to keep systems working properly.",
      iconKey: "wrench",
    },
    {
      id: "performance-optimization",
      title: "Performance Optimization",
      description:
        "We identify slow processes, improve response times and address performance issues that affect the user experience.",
      iconKey: "trending",
    },
    {
      id: "security-updates",
      title: "Security Updates",
      description:
        "We help maintain application security through regular updates, dependency reviews and necessary security patches.",
      iconKey: "shield",
    },
    {
      id: "application-enhancements",
      title: "Application Enhancements",
      description:
        "We improve existing features and make practical changes as business requirements evolve.",
      iconKey: "sliders",
    },
    {
      id: "technical-support",
      title: "Technical Support",
      description:
        "Our team helps investigate technical problems, resolve incidents and provide ongoing assistance based on agreed support requirements.",
      iconKey: "headphones",
    },
  ],
  processKicker: "OUR MAINTENANCE & SUPPORT APPROACH",
  processHeading: "How We Keep Your Systems Running",
  processSteps: [
    {
      step: "01",
      title: "Understand",
      description:
        "We review your existing application, technical environment and current support requirements.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Monitor",
      description:
        "We track application health and identify issues that need attention.",
      iconKey: "activity",
    },
    {
      step: "03",
      title: "Resolve",
      description:
        "We investigate problems, apply suitable fixes and verify that the affected functionality works correctly.",
      iconKey: "wrench",
    },
    {
      step: "04",
      title: "Improve",
      description:
        "We review recurring issues and recommend practical improvements to maintain long-term application stability.",
      iconKey: "trending",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "Consistent maintenance and timely technical support help protect your software investment and keep daily operations running smoothly as your business grows.",
    image: {
      src: benefitsMaintenanceImg,
      alt: "IT specialists reviewing application stability and performance metrics",
    },
    items: [
      "Reduced application downtime.",
      "Timely resolution of technical issues.",
      "Better application performance and stability.",
      "Regular security and dependency updates.",
      "Continued support after application deployment.",
      "Maintenance aligned with changing business needs.",
    ],
  },
  technologiesDescription:
    "We support and maintain applications built on modern web, backend, database and cloud technologies used across PIRNAV projects.",
  technologies: [
    { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
    { id: "angular", name: "Angular", color: "#dd0031", iconKey: "angular" },
    { id: "dotnet", name: "Microsoft .NET", color: "#512bd4", iconKey: "dotnet" },
    { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
    { id: "javascript", name: "JavaScript", color: "#eab308", iconKey: "javascript" },
    { id: "typescript", name: "TypeScript", color: "#3178c6", iconKey: "typescript" },
    { id: "azure", name: "Microsoft Azure", color: "#0078d4", iconKey: "azure" },
    { id: "aws", name: "Amazon Web Services (AWS)", color: "#ff9900", iconKey: "aws" },
  ],
  faqs: [
    {
      id: "what-is-maintenance",
      question: "What is application maintenance and support?",
      answer:
        "It involves monitoring, updating and fixing existing applications to keep them secure, stable and working as expected.",
    },
    {
      id: "third-party-apps",
      question: "Can you support applications developed by another company?",
      answer:
        "We can review an existing application, understand its architecture and assess the support required before starting maintenance activities.",
    },
    {
      id: "post-deployment",
      question: "Do you provide support after application deployment?",
      answer:
        "Yes, ongoing maintenance and technical support can be provided based on the agreed project and support requirements.",
    },
    {
      id: "improve-performance",
      question: "Can you improve the performance of an existing application?",
      answer:
        "We can review application performance, identify bottlenecks and recommend suitable improvements.",
    },
    {
      id: "security-and-bugs",
      question: "Do you provide security updates and bug fixes?",
      answer:
        "Security patches, dependency updates and bug fixes can be included as part of the agreed maintenance scope.",
    },
    {
      id: "maintenance-cost",
      question: "How much does application maintenance cost?",
      answer:
        "The cost depends on the application size, complexity, support requirements and the level of maintenance needed.",
    },
    {
      id: "support-hours",
      question: "Is round-the-clock technical support available?",
      answer:
        "Support hours and response times depend on the agreed service-level requirements.",
    },
  ],
  relatedServices: [
    {
      id: "software-development",
      title: "Software Development",
      description: "Custom software, enterprise applications and business automation.",
      to: "/services/application-development",
      image: {
        src: relatedSoftwareImg,
        alt: "Software development engineering workstation",
      },
    },
    {
      id: "cloud-solutions",
      title: "Cloud Solutions",
      description: "Cloud migration, infrastructure management and security.",
      to: "/services/cloud-solutions",
      image: {
        src: relatedCloudImg,
        alt: "Cloud infrastructure engineering and deployment",
      },
    },
    {
      id: "software-testing-qa",
      title: "Software Testing & QA",
      description: "Manual testing, automation testing and performance QA.",
      to: "/services/testing-automation",
      image: {
        src: relatedQaImg,
        alt: "Software testing and quality assurance dashboard",
      },
    },
  ],
  cta: {
    iconKey: "headphones",
    heading: "Need Support for Your Existing Application?",
    description:
      "Whether you need help resolving an ongoing issue or are looking for long-term application maintenance, our team is here to discuss your requirements.",
    buttonLabel: "Talk to Our Team",
  },
};
