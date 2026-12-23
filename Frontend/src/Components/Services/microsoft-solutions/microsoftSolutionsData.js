import heroMicrosoftImg from "../../../assets/hero/enterprise-hero-extracted.jpg";
import overviewMicrosoftImg from "../../../assets/cloud-solutions/overview-cloud.jpg";
import benefitsMicrosoftImg from "../../../assets/software-development/benefits-dashboard.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedMaintenanceImg from "../../../assets/maintenance-support/hero-maintenance.jpg";

export const MICROSOFT_SERVICE_CONFIG = {
  serviceName: "Microsoft Solutions",
  contactSubject: "Microsoft Solutions",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Microsoft Solutions", to: null },
    ],
    kicker: "CLOUD & ENTERPRISE",
    titlePrefix: "Build Better Business Solutions with",
    titleHighlight: "Microsoft Technologies.",
    description:
      "At PIRNAV, we help businesses make better use of Microsoft technologies to manage applications, improve team collaboration and simplify everyday operations. From Azure cloud services and .NET development to Microsoft 365 and business automation, we provide solutions based on your business requirements.",
    primaryCtaLabel: "Discuss Your Requirements",
    secondaryCtaLabel: "Explore Our Services",
    image: {
      src: heroMicrosoftImg,
      alt: "Modern enterprise technology workspace representing Microsoft cloud, .NET development and analytics",
    },
    badges: ["azure", "dotnet", "users", "analytics", "shield"],
  },
  overview: {
    heading: "Microsoft Technologies for Everyday Business Needs",
    description: [
      "Microsoft provides a wide range of technologies that help organizations develop applications, manage infrastructure, collaborate and work with business data.",
      "At PIRNAV, we help businesses choose and implement Microsoft solutions that fit their existing systems and operational needs. Whether you are developing a new application, moving workloads to Azure or improving internal business processes, our approach focuses on practical implementation and long-term maintainability.",
    ],
    image: {
      src: overviewMicrosoftImg,
      alt: "Enterprise team collaborating on cloud infrastructure and business application workflows",
    },
    pillars: [
      { id: "azure-cloud", label: "Azure Cloud & Hosting", iconKey: "cloud" },
      { id: "dotnet-apps", label: ".NET Enterprise Apps", iconKey: "code" },
      { id: "m365-sharepoint", label: "Microsoft 365 & SharePoint", iconKey: "users" },
      { id: "power-bi-automation", label: "Power BI & Automation", iconKey: "analytics" },
    ],
  },
  capabilitiesHeading: "How We Can Help",
  capabilitiesDescription:
    "Explore our Microsoft services across Azure cloud infrastructure, .NET development, Microsoft 365, SharePoint, Power Platform and Power BI.",
  capabilities: [
    {
      id: "microsoft-azure-solutions",
      title: "Microsoft Azure Solutions",
      description:
        "We help businesses plan, deploy and manage applications and infrastructure on Microsoft Azure, based on their performance, security and operational requirements.",
      iconKey: "cloud",
    },
    {
      id: "dotnet-application-development",
      title: ".NET Application Development",
      description:
        "We develop web applications, enterprise software and APIs using .NET technologies, with a focus on performance, maintainability and business functionality.",
      iconKey: "code",
    },
    {
      id: "microsoft-365-solutions",
      title: "Microsoft 365 Solutions",
      description:
        "We help organizations configure and use Microsoft 365 tools to improve communication, document management and everyday team collaboration.",
      iconKey: "users",
    },
    {
      id: "sharepoint-solutions",
      title: "SharePoint Solutions",
      description:
        "We assist businesses in creating SharePoint-based document management systems, internal portals and collaboration environments that make information easier to organize and access.",
      iconKey: "layers",
    },
    {
      id: "power-platform-solutions",
      title: "Power Platform Solutions",
      description:
        "We help businesses simplify repetitive tasks and improve internal workflows using suitable tools such as Power Apps and Power Automate.",
      iconKey: "sliders",
    },
    {
      id: "power-bi-analytics",
      title: "Power BI & Business Analytics",
      description:
        "We help organizations turn business data into understandable reports and dashboards, making it easier for teams to monitor performance and make informed decisions.",
      iconKey: "analytics",
    },
    {
      id: "application-modernization",
      title: "Application Modernization",
      description:
        "We review existing applications and help businesses update older systems using suitable Microsoft technologies without unnecessarily disrupting current operations.",
      iconKey: "refresh",
    },
    {
      id: "microsoft-integration-support",
      title: "Microsoft Integration & Support",
      description:
        "We assist with connecting Microsoft applications to existing business systems and provide technical support based on agreed project requirements.",
      iconKey: "headphones",
    },
  ],
  processKicker: "OUR IMPLEMENTATION APPROACH",
  processHeading: "From Understanding Your Needs to Delivering the Solution",
  processSteps: [
    {
      step: "01",
      title: "Understand",
      description:
        "We review your existing systems, business requirements and operational challenges to understand what needs to be improved.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "We identify suitable Microsoft technologies and prepare an implementation plan that aligns with your business priorities.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Develop & Implement",
      description:
        "We develop, configure and integrate the required applications, cloud services or business tools.",
      iconKey: "code",
    },
    {
      step: "04",
      title: "Test & Deploy",
      description:
        "We test functionality, review performance and deploy the solution according to the agreed project requirements.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Maintain & Improve",
      description:
        "We provide ongoing technical assistance, address issues and recommend improvements as your business requirements change.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "We focus on practical Microsoft implementations that support everyday collaboration, dependable application hosting and clearer visibility into business data.",
    image: {
      src: benefitsMicrosoftImg,
      alt: "Enterprise analytics dashboard displaying business performance reports and operational charts",
    },
    items: [
      {
        title: "Improved Business Productivity",
        description:
          "Help teams reduce repetitive manual work and manage everyday activities more efficiently.",
      },
      {
        title: "Reliable Cloud Infrastructure",
        description:
          "Use suitable Azure services to support application hosting, storage and infrastructure requirements.",
      },
      {
        title: "Better Team Collaboration",
        description:
          "Make communication, document sharing and information access easier with Microsoft 365 and SharePoint.",
      },
      {
        title: "Improved Business Visibility",
        description:
          "Understand business performance through relevant Power BI reports and dashboards.",
      },
      {
        title: "Easier Application Maintenance",
        description:
          "Develop and modernize applications with maintainability and future improvements in mind.",
      },
      {
        title: "Connected Business Systems",
        description:
          "Improve information flow between applications through suitable integrations and automation.",
      },
    ],
  },
  technologiesHeading: "Technologies & Platforms",
  technologiesDescription:
    "We work with established Microsoft cloud, application development, collaboration and analytics platforms supported across PIRNAV projects.",
  // Verified from servicePageData.js, cloudSolutionsData.js, softwareDevelopmentData.js, projectManagementData.js & AdminJobs.jsx
  technologies: [
    { id: "microsoft-azure", name: "Microsoft Azure", color: "#0078d4", iconKey: "azure" },
    { id: "dotnet", name: ".NET", color: "#512bd4", iconKey: "dotnet" },
    { id: "aspnet-core", name: "ASP.NET Core", color: "#0078d4", iconKey: "code" },
    { id: "sql-server", name: "Microsoft SQL Server", color: "#0078d4", iconKey: "database" },
    { id: "azure-devops", name: "Azure DevOps", color: "#0078d7", iconKey: "cloud" },
    { id: "microsoft-365", name: "Microsoft 365", color: "#0078d4", iconKey: "users" },
    { id: "sharepoint", name: "Microsoft SharePoint", color: "#0369a1", iconKey: "layers" },
    { id: "teams", name: "Microsoft Teams", color: "#4f46e5", iconKey: "users" },
    { id: "power-bi", name: "Power BI", color: "#d97706", iconKey: "analytics" },
    { id: "power-platform", name: "Power Platform", color: "#0078d4", iconKey: "sliders" },
  ],
  faqs: [
    {
      id: "microsoft-services-provided",
      question: "What Microsoft services does PIRNAV provide?",
      answer:
        "We assist businesses with Azure cloud solutions, .NET application development, Microsoft 365, SharePoint, Power Platform, Power BI and application modernization, depending on their requirements.",
    },
    {
      id: "migrate-to-azure",
      question: "Can you help migrate our existing applications to Microsoft Azure?",
      answer:
        "Yes. We can review your current applications and infrastructure, identify suitable Azure services and prepare a migration plan based on your business and technical requirements.",
    },
    {
      id: "custom-dotnet-apps",
      question: "Do you develop custom applications using .NET?",
      answer:
        "Yes. We develop custom web applications, enterprise software and APIs using suitable .NET technologies based on project requirements.",
    },
    {
      id: "modernize-dotnet",
      question: "Can you modernize our existing .NET applications?",
      answer:
        "We can review your existing applications and recommend suitable improvements, including framework upgrades, architecture changes and cloud migration where appropriate.",
    },
    {
      id: "m365-business-help",
      question: "How can Microsoft 365 help our business?",
      answer:
        "Microsoft 365 provides tools for communication, document sharing, meetings and team collaboration. We help businesses configure these tools according to their operational needs.",
    },
    {
      id: "power-platform-use",
      question: "What is Microsoft Power Platform used for?",
      answer:
        "Power Platform helps businesses build applications, automate repetitive workflows and work with business data using low-code tools.",
    },
    {
      id: "power-bi-dashboards",
      question: "Can you create customized Power BI dashboards?",
      answer:
        "Yes. We can help create reports and dashboards based on your available data sources, reporting requirements and business metrics.",
    },
    {
      id: "microsoft-integration",
      question: "Can Microsoft applications be integrated with our existing software?",
      answer:
        "Yes. Depending on the available APIs and system architecture, Microsoft applications can be integrated with existing enterprise software and third-party platforms.",
    },
    {
      id: "microsoft-cost",
      question: "How much does a Microsoft Solutions project cost?",
      answer:
        "The cost depends on the selected technologies, licensing requirements, project complexity, integrations and ongoing support needs. We assess these requirements before estimating the project.",
    },
    {
      id: "microsoft-ongoing-support",
      question: "Do you provide ongoing Microsoft application support?",
      answer:
        "Ongoing maintenance, issue resolution and technical assistance can be provided based on the agreed support requirements.",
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
    iconKey: "azure",
    heading: "Make the Most of Microsoft Technologies",
    description:
      "Whether you are planning to develop a new application, move your infrastructure to Azure or improve your existing business processes, our team can help you identify suitable Microsoft solutions and plan your next steps.",
    buttonLabel: "Talk to Our Team",
    secondaryButtonLabel: "Explore Other Services",
    secondaryButtonTo: "/services",
  },
};
