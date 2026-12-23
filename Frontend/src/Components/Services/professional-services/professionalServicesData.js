import heroProfessionalImg from "../../../assets/software-development/overview-team.jpg";
import overviewProfessionalImg from "../../../assets/about-team.jpg";
import benefitsProfessionalImg from "../../../assets/careers-hero-team.jpg";
import relatedPmImg from "../../../assets/project-management/hero-pm.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedMaintenanceImg from "../../../assets/maintenance-support/hero-maintenance.jpg";

export const PROFESSIONAL_SERVICE_CONFIG = {
  serviceName: "Professional Services",
  contactSubject: "Professional Services",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Professional Services", to: null },
    ],
    kicker: "CONSULTING & MANAGEMENT",
    titlePrefix: "The Right People. The Right Expertise.",
    titleHighlight: "Better Delivery.",
    description:
      "At PIRNAV, we help businesses find the technical expertise they need to move their projects forward. Whether you require additional developers, a dedicated engineering team or guidance from experienced technology professionals, we offer flexible support based on your project requirements and business goals.",
    primaryCtaLabel: "Discuss Your Resource Requirements",
    secondaryCtaLabel: "Explore Our Professional Services",
    image: {
      src: heroProfessionalImg,
      alt: "Software engineers and technical consultants collaborating in a modern office",
    },
    badges: ["users", "code", "layers", "cloud", "qa"],
  },
  overview: {
    heading: "Technical Expertise When Your Business Needs It",
    description: [
      "Finding the right technical professionals can be challenging, especially when project requirements change or internal teams need additional support.",
      "At PIRNAV, we help businesses strengthen their teams by providing technical professionals and flexible engagement options based on their requirements.",
      "Our professional services are designed to support businesses at different stages of project development. From individual technical specialists to dedicated engineering teams, we help organizations access the skills required to manage their technology initiatives.",
      "We begin by understanding your existing team, technical environment, project objectives and resource requirements. This helps us identify a suitable engagement approach that fits your business.",
      "Whether you are starting a new project, expanding an existing team or addressing a specific technical challenge, we help you explore the right combination of people and expertise.",
    ],
    image: {
      src: overviewProfessionalImg,
      alt: "Engineering and consulting team reviewing project plans and technical requirements",
    },
    pillars: [
      { id: "staff-augmentation", label: "IT Staff Augmentation", iconKey: "users" },
      { id: "dedicated-teams", label: "Dedicated Engineering Teams", iconKey: "layers" },
      { id: "technical-consulting", label: "Technical Consulting", iconKey: "search" },
      { id: "flexible-delivery", label: "Flexible Engagement", iconKey: "sliders" },
    ],
  },
  capabilitiesHeading: "Flexible Technical Support for Your Business",
  capabilitiesDescription:
    "Access skilled software engineers, cloud specialists, QA professionals and technical consultants aligned with your delivery requirements.",
  capabilities: [
    {
      id: "it-staff-augmentation",
      title: "IT Staff Augmentation",
      description:
        "Extend your existing development team with technical professionals who can contribute to ongoing projects based on your skill and resource requirements.",
      iconKey: "users",
    },
    {
      id: "dedicated-engineering-teams",
      title: "Dedicated Engineering Teams",
      description:
        "Build a dedicated technical team aligned with your project objectives, development processes and business requirements.",
      iconKey: "layers",
    },
    {
      id: "technical-resource-consulting",
      title: "Technical Resource Consulting",
      description:
        "Identify the technical skills, experience and team structure required to support your existing or upcoming technology projects.",
      iconKey: "search",
    },
    {
      id: "software-development-professionals",
      title: "Software Development Professionals",
      description:
        "Access frontend, backend and full-stack development expertise to support application development, integration and modernization initiatives.",
      iconKey: "code",
    },
    {
      id: "cloud-devops-professionals",
      title: "Cloud & DevOps Professionals",
      description:
        "Support cloud infrastructure, deployment processes and application operations with relevant cloud and DevOps expertise.",
      iconKey: "cloud",
    },
    {
      id: "qa-professionals",
      title: "Quality Assurance Professionals",
      description:
        "Strengthen software testing activities with professionals who can support functional testing, automation testing and application quality assurance.",
      iconKey: "qa",
    },
    {
      id: "technical-architecture-consulting",
      title: "Technical Architecture Consulting",
      description:
        "Review existing application architecture, identify technical challenges and explore suitable approaches for system improvements.",
      iconKey: "network",
    },
    {
      id: "project-based-technical-support",
      title: "Project-Based Technical Support",
      description:
        "Access specialized technical expertise for defined project requirements, development activities or short-term assignments.",
      iconKey: "clipboard",
    },
    {
      id: "long-term-technical-engagement",
      title: "Long-Term Technical Engagement",
      description:
        "Extend your technical capabilities through ongoing resource engagement based on changing business and project requirements.",
      iconKey: "trending",
    },
  ],
  engagementModels: {
    kicker: "FLEXIBLE ENGAGEMENT MODELS",
    heading: "Choose the Right Way to Work with Us",
    description:
      "Compare our engagement arrangements to find the structure that fits your team, project scope and delivery responsibilities.",
    models: [
      {
        id: "staff-augmentation",
        title: "Staff Augmentation",
        iconKey: "users",
        bestSuitedFor: "Businesses with an existing technical team that requires additional expertise.",
        points: [
          "Extend your current development team.",
          "Address specific technical skill gaps.",
          "Retain control over project priorities.",
          "Integrate professionals into existing workflows.",
          "Adjust resource requirements based on agreed terms.",
        ],
      },
      {
        id: "dedicated-team",
        title: "Dedicated Development Team",
        iconKey: "layers",
        bestSuitedFor: "Businesses that require a team focused on a particular project or product.",
        points: [
          "Access a dedicated group of technical professionals.",
          "Align team responsibilities with project requirements.",
          "Maintain consistent communication and collaboration.",
          "Support ongoing product development.",
          "Establish clear delivery responsibilities.",
        ],
      },
      {
        id: "project-based",
        title: "Project-Based Engagement",
        iconKey: "clipboard",
        bestSuitedFor: "Businesses with a defined technical requirement or project scope.",
        points: [
          "Establish clear project objectives.",
          "Define deliverables and responsibilities.",
          "Access relevant technical expertise.",
          "Review progress against agreed milestones.",
          "Support specific development or consulting requirements.",
        ],
      },
      {
        id: "technical-consulting",
        title: "Technical Consulting Engagement",
        iconKey: "search",
        bestSuitedFor: "Businesses that need specialized technical guidance.",
        points: [
          "Review existing technical challenges.",
          "Evaluate architecture and technology decisions.",
          "Identify potential improvement opportunities.",
          "Develop practical technical recommendations.",
          "Support informed project planning.",
        ],
      },
    ],
  },
  useCases: {
    kicker: "TECHNICAL EXPERTISE WE PROVIDE",
    heading: "Professionals Across Key Technology Areas",
    description:
      "Technical specialists across PIRNAV's verified engineering, cloud, QA, data, enterprise and design capabilities.",
    items: [
      {
        id: "frontend-dev",
        title: "Frontend Development",
        description:
          "Professionals experienced in developing responsive, accessible and user-friendly web applications using React, Angular, JavaScript and TypeScript.",
        iconKey: "monitor",
      },
      {
        id: "backend-dev",
        title: "Backend Development",
        description:
          "Professionals who support application logic, API development, system integrations and database-driven applications using .NET, Node.js and Python.",
        iconKey: "server",
      },
      {
        id: "mobile-dev",
        title: "Mobile Application Development",
        description:
          "Professionals who support native and cross-platform mobile application development using Flutter, React Native, Kotlin and Swift.",
        iconKey: "smartphone",
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps",
        description:
          "Professionals who support cloud infrastructure, application deployment, monitoring and development workflows across AWS, Microsoft Azure, Docker and Kubernetes.",
        iconKey: "cloud",
      },
      {
        id: "testing-qa",
        title: "Software Testing & QA",
        description:
          "Professionals who help evaluate application functionality, identify defects and improve software quality across manual, automation, API, performance and regression testing.",
        iconKey: "qa",
      },
      {
        id: "data-analytics",
        title: "Data & Analytics",
        description:
          "Professionals who support data processing, reporting, business intelligence and analytical requirements using SQL, Python, Power BI and Apache Spark.",
        iconKey: "analytics",
      },
      {
        id: "enterprise-specialists",
        title: "Enterprise Application Specialists",
        description:
          "Professionals who support enterprise platforms, business applications and system integration requirements across SAP, Oracle, Microsoft 365 and Power Platform.",
        iconKey: "layers",
      },
      {
        id: "ui-ux-design",
        title: "UI/UX Design",
        description:
          "Professionals who help businesses develop intuitive interfaces, improve user experiences and maintain consistent design systems using user research, wireframing and prototyping.",
        iconKey: "palette",
      },
    ],
  },
  dataJourney: {
    kicker: "TEAM ENGAGEMENT JOURNEY",
    heading: "From Your Requirements to the Right Technical Team",
    description:
      "An illustrative overview of how a professional services engagement progresses from initial requirements to ongoing team collaboration.",
    stages: [
      {
        id: "share-requirements",
        title: "01 — Share Your Requirements",
        iconKey: "clipboard",
        items: [
          "Required technical skills",
          "Experience level & scope",
          "Duration & team structure",
        ],
      },
      {
        id: "identify-professionals",
        title: "02 — Identify Professionals",
        iconKey: "search",
        items: [
          "Review technical expertise",
          "Match project requirements",
          "Shortlist suitable profiles",
        ],
      },
      {
        id: "technical-evaluation",
        title: "03 — Technical Evaluation",
        iconKey: "qa",
        items: [
          "Evaluate technical knowledge",
          "Review relevant experience",
          "Assess role suitability",
        ],
      },
      {
        id: "team-selection",
        title: "04 — Team Selection",
        iconKey: "users",
        items: [
          "Finalize professionals",
          "Align with business needs",
          "Confirm engagement terms",
        ],
      },
      {
        id: "onboarding-integration",
        title: "05 — Onboarding & Integration",
        iconKey: "plug",
        items: [
          "Join project workflows",
          "Set up environments",
          "Align communication",
        ],
      },
      {
        id: "ongoing-collaboration",
        title: "06 — Ongoing Collaboration",
        iconKey: "trending",
        items: [
          "Maintain regular updates",
          "Review delivery progress",
          "Adapt as needs change",
        ],
      },
    ],
  },
  processKicker: "COLLABORATION & DELIVERY PRACTICES",
  processHeading: "Working as an Extension of Your Team",
  processSteps: [
    {
      step: "01",
      title: "Project Communication",
      description:
        "Establish appropriate communication channels, meeting schedules and progress reporting practices.",
      iconKey: "messageSquare",
    },
    {
      step: "02",
      title: "Development Workflows",
      description:
        "Work within agreed development processes, coding standards and project management practices.",
      iconKey: "workflow",
    },
    {
      step: "03",
      title: "Knowledge Sharing",
      description:
        "Support documentation, technical discussions and knowledge transfer where required.",
      iconKey: "fileText",
    },
    {
      step: "04",
      title: "Information Security",
      description:
        "Follow agreed confidentiality requirements, access permissions and information security practices.",
      iconKey: "lock",
    },
    {
      step: "05",
      title: "Progress Reviews",
      description:
        "Review ongoing responsibilities, technical contributions and project requirements through suitable communication processes.",
      iconKey: "qa",
    },
    {
      step: "06",
      title: "Engagement Management",
      description:
        "Maintain clarity regarding resource responsibilities, working arrangements and agreed engagement expectations.",
      iconKey: "settings",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "Flexible access to technical expertise helps your internal teams stay focused on core priorities while maintaining delivery continuity.",
    image: {
      src: benefitsProfessionalImg,
      alt: "Technology team collaborating on software delivery and project milestones",
    },
    items: [
      {
        title: "Access to Relevant Technical Expertise",
        description:
          "Identify professionals with skills aligned to your technology environment and project requirements.",
      },
      {
        title: "Flexible Resource Planning",
        description:
          "Explore engagement options based on project duration, technical requirements and business priorities.",
      },
      {
        title: "Stronger Internal Teams",
        description:
          "Extend existing team capabilities without replacing established development processes or responsibilities.",
      },
      {
        title: "Focus on Core Business Activities",
        description:
          "Allow internal teams to concentrate on key business and technology objectives while receiving additional technical support.",
      },
      {
        title: "Clear Communication",
        description:
          "Establish communication channels, responsibilities and reporting expectations throughout the engagement.",
      },
      {
        title: "Support for Changing Requirements",
        description:
          "Adjust technical resource requirements based on evolving project needs and agreed engagement terms.",
      },
      {
        title: "Reduced Recruitment Effort",
        description:
          "Receive support in identifying suitable technical professionals, helping reduce some of the internal effort involved in resource selection.",
      },
      {
        title: "Consistent Project Collaboration",
        description:
          "Encourage knowledge sharing, coordinated development and regular communication between internal and external technical teams.",
      },
    ],
  },
  technologiesHeading: "Technical Expertise Across Modern Technologies",
  technologiesDescription:
    "Professionals experienced across PIRNAV's verified web, mobile, cloud, enterprise, data and delivery platforms.",
  technologies: [
    { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
    { id: "dotnet", name: "Microsoft .NET", color: "#512bd4", iconKey: "dotnet" },
    { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
    { id: "python", name: "Python", color: "#3776ab", iconKey: "python" },
    { id: "flutter", name: "Flutter", color: "#02569b", iconKey: "flutter" },
    { id: "aws", name: "AWS", color: "#ff9900", iconKey: "aws" },
    { id: "azure", name: "Microsoft Azure", color: "#0078d4", iconKey: "azure" },
    { id: "sap", name: "SAP", color: "#0070f2", iconKey: "sap" },
    { id: "oracle", name: "Oracle", color: "#c74634", iconKey: "oracle" },
    { id: "azure-devops", name: "Azure DevOps", color: "#0078d7", iconKey: "cloud" },
  ],
  standards: {
    kicker: "WHY WORK WITH PIRNAV?",
    heading: "More Than Additional Resources",
    description:
      "We focus on technical alignment, transparent communication and long-term collaboration that fits your existing teams.",
    items: [
      {
        id: "understand-reqs",
        title: "Understanding Your Requirements",
        description:
          "We begin by understanding your technical environment, project expectations and resource needs before suggesting an engagement approach.",
        iconKey: "search",
      },
      {
        id: "relevant-skills",
        title: "Relevant Technical Skills",
        description:
          "We focus on identifying professionals whose technical experience aligns with the responsibilities required for your project.",
        iconKey: "code",
      },
      {
        id: "flexible-options",
        title: "Flexible Engagement Options",
        description:
          "We help businesses explore suitable working arrangements based on project scope, resource requirements and engagement duration.",
        iconKey: "sliders",
      },
      {
        id: "team-integration",
        title: "Integration with Existing Teams",
        description:
          "We support collaboration with your existing teams, development processes and communication practices.",
        iconKey: "users",
      },
      {
        id: "transparent-comm",
        title: "Transparent Communication",
        description:
          "We encourage clear expectations, defined responsibilities and regular communication throughout the engagement.",
        iconKey: "messageSquare",
      },
      {
        id: "long-term-collab",
        title: "Long-Term Collaboration",
        description:
          "We aim to build professional relationships that support ongoing technical requirements as businesses and projects evolve.",
        iconKey: "trending",
      },
    ],
  },
  faqs: [
    {
      id: "what-are-prof-services",
      question: "What are Professional Services in IT?",
      answer:
        "IT professional services help businesses access technical expertise for software development, system implementation, consulting and ongoing technology requirements.",
    },
    {
      id: "what-pirnav-provides",
      question: "What Professional Services does PIRNAV provide?",
      answer:
        "We help businesses with IT staff augmentation, dedicated engineering teams and technical consulting based on their project and resource requirements.",
    },
    {
      id: "what-is-staff-aug",
      question: "What is IT staff augmentation?",
      answer:
        "IT staff augmentation allows businesses to extend their existing technical teams by engaging professionals with specific skills for agreed responsibilities and durations.",
    },
    {
      id: "staff-aug-vs-dedicated",
      question: "What is the difference between staff augmentation and a dedicated development team?",
      answer:
        "Staff augmentation adds individual professionals to your existing team. A dedicated development team provides a group of professionals focused on a particular project or product.",
    },
    {
      id: "hire-single-dev",
      question: "Can we hire a single developer for our project?",
      answer:
        "Individual resource engagements may be arranged depending on the required technical skills, engagement terms and professional availability.",
    },
    {
      id: "work-with-existing-team",
      question: "Can your professionals work with our existing development team?",
      answer:
        "Yes. The engagement can be structured around your existing development processes, communication practices and project responsibilities.",
    },
    {
      id: "how-identify-pros",
      question: "How do you identify suitable technical professionals?",
      answer:
        "We review project requirements, technical skills, relevant experience and role expectations to identify professionals who may be suitable for the engagement.",
    },
    {
      id: "evaluate-before-engaging",
      question: "Can we evaluate professionals before finalizing an engagement?",
      answer:
        "Technical discussions and evaluations can be arranged based on the agreed resource selection process and business requirements.",
    },
    {
      id: "short-long-term",
      question: "Do you provide short-term and long-term engagement options?",
      answer:
        "Engagement duration can be discussed based on the project scope, required expertise and available resources.",
    },
    {
      id: "how-quickly-join",
      question: "How quickly can a technical professional join our project?",
      answer:
        "The timeline depends on the required skills, experience level, professional availability and onboarding requirements.",
    },
    {
      id: "scale-team-size",
      question: "Can we increase or reduce our team size during a project?",
      answer:
        "Resource requirements can be reviewed as project needs change, subject to availability and the agreed engagement terms.",
    },
    {
      id: "prof-services-cost",
      question: "How much do Professional Services cost?",
      answer:
        "Pricing depends on technical expertise, experience level, engagement duration, project responsibilities and the selected working arrangement.",
    },
    {
      id: "confidential-info",
      question: "How is confidential business information handled?",
      answer:
        "Information access, confidentiality and security requirements should be defined as part of the engagement and followed according to agreed practices.",
    },
    {
      id: "resource-not-suitable",
      question: "What happens if a resource is not suitable for our requirements?",
      answer:
        "Resource-related concerns can be reviewed through the agreed engagement process to identify an appropriate resolution.",
    },
    {
      id: "consulting-without-staffing",
      question: "Do you provide technical consulting without dedicated staffing?",
      answer:
        "Technical consulting can be discussed separately based on the specific technology challenges, required expertise and project scope.",
    },
  ],
  relatedServices: [
    {
      id: "project-management",
      title: "Project Management Services",
      description: "Project planning, agile delivery governance and stakeholder alignment.",
      to: "/services/project-management",
      image: {
        src: relatedPmImg,
        alt: "Project management and delivery planning",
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
    iconKey: "users",
    heading: "Build the Right Team for Your Next Project",
    description:
      "Whether you need additional technical expertise, a dedicated engineering team or support with a specific technology challenge, our team can help you explore a suitable engagement approach.",
    buttonLabel: "Discuss Your Resource Requirements",
    secondaryButtonLabel: "Explore Other Services",
    secondaryButtonTo: "/services",
  },
};
