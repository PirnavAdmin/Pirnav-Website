import heroCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import overviewCloudImg from "../../../assets/cloud-solutions/overview-cloud.jpg";
import benefitsCloudImg from "../../../assets/cloud-solutions/benefits-cloud.jpg";
import heroSapImg from "../../../assets/sap-solutions/hero-sap.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const CLOUD_SERVICE_CONFIG = {
  serviceName: "Cloud Solutions",
  contactSubject: "Cloud Solutions",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Cloud Solutions", to: null },
    ],
    kicker: "CLOUD SOLUTIONS",
    titlePrefix: "Scale Your Business with",
    titleHighlight: "Cloud Solutions",
    description:
      "Enable flexibility, scalability and reliable performance with our cloud solutions. We help businesses migrate, modernize, deploy and manage applications across suitable cloud environments. Our services focus on improving infrastructure efficiency, simplifying operations, strengthening security and supporting business continuity. From initial cloud planning to ongoing management, we help businesses build cloud environments aligned with their operational needs.",
    image: {
      src: heroCloudImg,
      alt: "Connected cloud computing infrastructure with servers and monitoring dashboards",
    },
    badges: ["database", "shield", "analytics", "network", "cloud"],
  },
  overview: {
    heading: "Modern, secure and scalable cloud solutions.",
    description:
      "Our cloud solutions help businesses establish flexible and reliable technology environments that support changing operational requirements. We assist organizations with cloud strategy, migration, deployment, infrastructure management and optimization. Our approach focuses on selecting appropriate cloud resources, improving application availability and managing infrastructure efficiently. Whether businesses are adopting cloud technology for the first time or improving existing environments, we help them plan and manage their cloud journey.",
    image: {
      src: overviewCloudImg,
      alt: "Connected cloud data center infrastructure with fiber-optic server network",
    },
    pillars: [
      { id: "agility", label: "Business Agility", iconKey: "rocket" },
      { id: "scalable", label: "Scalable Infrastructure", iconKey: "layers" },
      { id: "security", label: "Security-Focused Solutions", iconKey: "shield" },
      { id: "support", label: "End-to-End Cloud Support", iconKey: "refresh" },
    ],
  },
  capabilitiesDescription:
    "A comprehensive range of cloud capabilities to migrate, deploy, secure, and manage your infrastructure efficiently.",
  capabilities: [
    {
      id: "cloud-migration",
      title: "Cloud Migration",
      description:
        "Support the migration of applications, databases and workloads to suitable cloud environments. Plan migration activities to reduce operational disruption and maintain data consistency.",
      iconKey: "cloudUpload",
    },
    {
      id: "cloud-deployment",
      title: "Cloud Deployment",
      description:
        "Design, configure and deploy cloud infrastructure based on application requirements. Establish environments that support reliable application delivery and future scalability.",
      iconKey: "layers",
    },
    {
      id: "cloud-management",
      title: "Cloud Management",
      description:
        "Provide ongoing infrastructure monitoring, administration, maintenance and resource management to support stable cloud operations.",
      iconKey: "settings",
    },
    {
      id: "cloud-security",
      title: "Cloud Security & Compliance",
      description:
        "Support cloud security through access management, secure configurations, monitoring and appropriate data protection practices aligned with business requirements.",
      iconKey: "shield",
    },
    {
      id: "cloud-optimization",
      title: "Cloud Optimization",
      description:
        "Evaluate cloud resource utilization, application performance and infrastructure costs. Identify opportunities to improve efficiency and reduce unnecessary resource consumption.",
      iconKey: "sliders",
    },
    {
      id: "hybrid-multicloud",
      title: "Hybrid & Multi-Cloud Solutions",
      description:
        "Support infrastructure architectures that combine on-premises systems with public or private cloud environments according to business and application requirements.",
      iconKey: "cloud",
    },
  ],
  processHeading: "Our Cloud Implementation Process",
  processSteps: [
    {
      step: "01",
      title: "Assessment & Planning",
      description:
        "Evaluate existing infrastructure, workloads, dependencies, and cloud readiness.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Strategy & Solution Design",
      description:
        "Define cloud architecture, security controls, and a practical migration roadmap.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Migration & Implementation",
      description:
        "Migrate workloads, provision cloud resources, and configure deployment pipelines.",
      iconKey: "cloudUpload",
    },
    {
      step: "04",
      title: "Testing & Validation",
      description:
        "Verify application performance, failover readiness, security, and operational stability.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Go-Live & Optimization",
      description:
        "Transition workloads into production and tune capacity for efficiency and reliability.",
      iconKey: "rocket",
    },
    {
      step: "06",
      title: "Ongoing Support & Management",
      description:
        "Deliver continuous monitoring, backups, updates, and infrastructure administration.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    description:
      "Our cloud solutions help organizations establish resilient infrastructure, adapt capacity to demand, and maintain strong operational control over cloud workloads.",
    image: {
      src: benefitsCloudImg,
      alt: "Cloud monitoring dashboard showing infrastructure health and resource utilization",
    },
    items: [
      "Improved infrastructure scalability",
      "Better resource utilization",
      "Improved business continuity",
      "Enhanced security controls",
      "Flexible infrastructure management",
      "Opportunities for cost optimization",
    ],
  },
  technologiesDescription:
    "We utilize proven cloud platforms, containerization, and DevOps tooling aligned to your workload, security, and operational requirements.",
  // Verified from servicesCatalog.js, Dashboard.jsx & servicePageData.js
  technologies: [
    { id: "aws", name: "Amazon Web Services (AWS)", color: "#ff9900", iconKey: "aws" },
    { id: "azure", name: "Microsoft Azure", color: "#0078d4", iconKey: "azure" },
    { id: "kubernetes", name: "Kubernetes", color: "#326ce5", iconKey: "kubernetes" },
    { id: "docker", name: "Docker", color: "#2496ed", iconKey: "docker" },
    { id: "azure-devops", name: "Azure DevOps", color: "#0078d7", iconKey: "cloud" },
  ],
  faqs: [
    {
      id: "cloud-platforms",
      question: "What cloud platforms do you work with?",
      answer:
        "We work with Microsoft Azure, Amazon Web Services (AWS), and hybrid cloud architectures, alongside container and CI/CD platforms such as Docker, Kubernetes, and Azure DevOps.",
    },
    {
      id: "cloud-migrate",
      question: "Can you migrate our existing applications to the cloud?",
      answer:
        "Yes. We assess your current applications and databases, plan a phased migration approach to minimize disruption, and validate performance after cutover.",
    },
    {
      id: "cloud-security-faq",
      question: "How do you approach cloud security and data protection?",
      answer:
        "We focus on access management, secure network and environment configurations, monitoring, and backup practices aligned with your organizational requirements.",
    },
    {
      id: "cloud-cost",
      question: "Can you help optimize cloud infrastructure costs?",
      answer:
        "Yes. We review resource utilization, right-size workloads, and identify ways to improve efficiency and reduce unnecessary cloud spend.",
    },
    {
      id: "cloud-support",
      question: "Do you provide ongoing cloud support and management?",
      answer:
        "Yes. Ongoing monitoring, administration, backup governance, and maintenance can be included based on your operational needs.",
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
      id: "sap-solutions",
      title: "SAP Solutions",
      description: "SAP S/4HANA implementation, Fiori modernization, and BTP integration.",
      to: "/services/sap-solutions",
      image: {
        src: heroSapImg,
        alt: "SAP S/4HANA enterprise ERP dashboard",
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
    iconKey: "cloud",
    heading: "Ready to move your business to the cloud?",
    description:
      "Tell us about your infrastructure and business requirements. Let's explore a scalable and efficient cloud solution for your organization.",
  },
};
