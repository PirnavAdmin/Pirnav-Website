import heroOracleImg from "../../../assets/oracle-solutions/hero-oracle.jpg";
import overviewOracleImg from "../../../assets/oracle-solutions/overview-oracle.jpg";
import benefitsOracleImg from "../../../assets/oracle-solutions/benefits-oracle.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedSapImg from "../../../assets/sap-solutions/hero-sap.jpg";
import relatedMaintenanceImg from "../../../assets/maintenance-support/hero-maintenance.jpg";

export const ORACLE_SERVICE_CONFIG = {
  serviceName: "Oracle Solutions",
  contactSubject: "Oracle Solutions",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Oracle Solutions", to: null },
    ],
    kicker: "CLOUD & ENTERPRISE",
    titlePrefix: "Simplify Business Operations with",
    titleHighlight: "Oracle Solutions.",
    description:
      "Managing business operations, applications and large volumes of data requires reliable technology. At PIRNAV, we help businesses implement, manage and improve their Oracle environments, from enterprise applications and databases to cloud infrastructure and system integrations.",
    primaryCtaLabel: "Discuss Your Requirements",
    secondaryCtaLabel: "Explore Our Services",
    image: {
      src: heroOracleImg,
      alt: "Enterprise systems architect and database administrator reviewing Oracle ERP and database infrastructure metrics",
    },
    badges: ["oracle", "database", "cloud", "exchange", "shield"],
  },
  overview: {
    heading: "Oracle Solutions That Fit Your Business",
    description: [
      "Every business has different operational and technology requirements. Oracle provides tools that help organizations manage their finances, business processes, applications and data within an integrated environment.",
      "At PIRNAV, we work with businesses to understand their existing systems and identify suitable Oracle solutions. Whether you are planning a new implementation, maintaining an existing database or moving applications to the cloud, we help you manage the process with a practical approach.",
    ],
    image: {
      src: overviewOracleImg,
      alt: "Enterprise technology team reviewing Oracle database architecture and cloud migration plans",
    },
    pillars: [
      { id: "erp-fusion", label: "ERP & Fusion Applications", iconKey: "layers" },
      { id: "database-admin", label: "Database Administration", iconKey: "database" },
      { id: "cloud-migration", label: "Oracle Cloud Migration", iconKey: "cloudUpload" },
      { id: "system-integration", label: "Enterprise Integration", iconKey: "exchange" },
    ],
  },
  capabilitiesHeading: "Our Oracle Services",
  capabilitiesDescription:
    "Practical Oracle implementation, database administration, cloud migration and ongoing support services aligned with your business operations.",
  capabilities: [
    {
      id: "oracle-erp-implementation",
      title: "Oracle ERP Implementation",
      description:
        "We help businesses implement and configure Oracle ERP applications to manage everyday operations, including finance, procurement and other business processes.",
      iconKey: "layers",
    },
    {
      id: "oracle-fusion-applications",
      title: "Oracle Fusion Applications",
      description:
        "We assist organizations with the implementation, configuration and integration of Oracle Fusion applications based on their operational requirements.",
      iconKey: "settings",
    },
    {
      id: "oracle-database-administration",
      title: "Oracle Database Administration",
      description:
        "We help manage Oracle databases through performance monitoring, configuration, backup management and routine maintenance.",
      iconKey: "database",
    },
    {
      id: "oracle-cloud-migration",
      title: "Oracle Cloud Migration",
      description:
        "We assess existing applications and databases, plan migration activities and help businesses move suitable workloads to Oracle Cloud Infrastructure (OCI).",
      iconKey: "cloudUpload",
    },
    {
      id: "oracle-application-integration",
      title: "Oracle Application Integration",
      description:
        "We help connect Oracle applications with existing business systems, reducing manual data handling and improving information flow between departments.",
      iconKey: "exchange",
    },
    {
      id: "oracle-maintenance-support",
      title: "Oracle Maintenance & Support",
      description:
        "We provide ongoing assistance for existing Oracle environments, including issue resolution, performance improvements and necessary system updates.",
      iconKey: "headphones",
    },
  ],
  processKicker: "OUR ORACLE IMPLEMENTATION APPROACH",
  processHeading: "From Planning to Ongoing Support",
  processSteps: [
    {
      step: "01",
      title: "Assess",
      description:
        "We review your current systems, business processes and technical requirements to understand what needs to be improved.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "We identify suitable Oracle solutions and prepare an implementation or migration plan based on your business priorities.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Implement",
      description:
        "We configure applications, integrate systems and carry out the required development or migration activities.",
      iconKey: "code",
    },
    {
      step: "04",
      title: "Validate",
      description:
        "We test the implemented solution, review system performance and verify that it meets the agreed requirements.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Support",
      description:
        "We help maintain the Oracle environment, address technical issues and recommend improvements as business needs evolve.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "We help organizations establish dependable Oracle environments that simplify operational workflows, improve data visibility and support long-term system stability.",
    image: {
      src: benefitsOracleImg,
      alt: "Enterprise IT consultants reviewing Oracle operational efficiency and database performance reports",
    },
    items: [
      "Better management of everyday business operations.",
      "Improved database performance and reliability.",
      "Reduced manual work through system integration.",
      "Better access to business information.",
      "Structured migration to cloud infrastructure.",
      "Ongoing technical assistance for Oracle environments.",
    ],
  },
  technologiesDescription:
    "We work with established Oracle platforms, databases and development tools aligned with PIRNAV's verified enterprise capabilities.",
  // Verified from servicePageData.oracle and servicesCatalog.js
  technologies: [
    { id: "oracle-database", name: "Oracle Database", color: "#c74634", iconKey: "oracle" },
    { id: "oracle-fusion", name: "Oracle Fusion Cloud Applications", color: "#c74634", iconKey: "oracle" },
    { id: "oracle-erp", name: "Oracle ERP", color: "#0f766e", iconKey: "layers" },
    { id: "oracle-oci", name: "Oracle Cloud Infrastructure (OCI)", color: "#c74634", iconKey: "cloud" },
    { id: "oracle-plsql", name: "Oracle SQL & PL/SQL", color: "#0b7286", iconKey: "database" },
    { id: "oracle-integration", name: "Oracle Data Integrator", color: "#0f766e", iconKey: "exchange" },
    { id: "oracle-apex", name: "Oracle APEX", color: "#c74634", iconKey: "code" },
    { id: "oracle-ebs", name: "Oracle E-Business Suite", color: "#0b7286", iconKey: "server" },
  ],
  faqs: [
    {
      id: "oracle-services-provided",
      question: "What Oracle services does PIRNAV provide?",
      answer:
        "We assist businesses with Oracle ERP, Fusion applications, database administration, cloud migration, system integration and ongoing technical support, depending on their requirements.",
    },
    {
      id: "support-existing-oracle",
      question: "Can you support our existing Oracle applications?",
      answer:
        "We can review your current Oracle environment, understand its configuration and assess the maintenance or technical support required.",
    },
    {
      id: "migrate-oracle-cloud",
      question: "Can you help migrate our existing systems to Oracle Cloud?",
      answer:
        "We can assess your existing infrastructure, identify suitable workloads and prepare a migration plan based on your technical and business requirements.",
    },
    {
      id: "what-is-fusion-erp",
      question: "What is Oracle Fusion Cloud ERP?",
      answer:
        "Oracle Fusion Cloud ERP is a cloud-based enterprise application suite that helps organizations manage areas such as finance, procurement and business operations.",
    },
    {
      id: "oracle-integration-faq",
      question: "Can Oracle applications be integrated with other business systems?",
      answer:
        "Yes. Depending on the available interfaces and system architecture, Oracle applications can be connected with other enterprise applications and business platforms.",
    },
    {
      id: "oracle-db-performance",
      question: "Do you provide Oracle database performance optimization?",
      answer:
        "We can review database performance, identify bottlenecks and recommend suitable configuration or query improvements.",
    },
    {
      id: "oracle-backup-recovery",
      question: "Can you help with Oracle database backup and recovery?",
      answer:
        "Backup configuration, recovery planning and database maintenance can be included based on the agreed support requirements.",
    },
    {
      id: "oracle-timeline",
      question: "How long does an Oracle implementation take?",
      answer:
        "The timeline depends on the project scope, application complexity, existing infrastructure, data migration and integration requirements.",
    },
    {
      id: "oracle-cost",
      question: "How much does an Oracle implementation cost?",
      answer:
        "The cost varies depending on the selected Oracle products, implementation scope, licensing requirements, integrations and ongoing support needs.",
    },
    {
      id: "oracle-post-implementation",
      question: "Do you provide support after implementation?",
      answer:
        "Ongoing maintenance and technical assistance can be provided based on the agreed project and support requirements.",
    },
  ],
  relatedServices: [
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
      id: "sap-solutions",
      title: "SAP Solutions",
      description: "SAP implementation, migration, integration and functional support.",
      to: "/services/sap-solutions",
      image: {
        src: relatedSapImg,
        alt: "SAP enterprise systems and business operations",
      },
    },
    {
      id: "maintenance-support",
      title: "Maintenance & Support",
      description: "Application monitoring, bug fixes, updates and ongoing support.",
      to: "/services/maintainance-support",
      image: {
        src: relatedMaintenanceImg,
        alt: "IT support engineers monitoring application health",
      },
    },
  ],
  cta: {
    iconKey: "oracle",
    heading: "Looking for the Right Oracle Solution?",
    description:
      "Whether you are planning an Oracle implementation, improving an existing database or considering a move to the cloud, our team can help you understand the available options and plan your next steps.",
    buttonLabel: "Talk to Our Team",
  },
};
