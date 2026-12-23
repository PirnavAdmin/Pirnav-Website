import heroDataScienceImg from "../../../assets/software-development/benefits-dashboard.jpg";
import overviewDataScienceImg from "../../../assets/research.jpg";
import benefitsDataScienceImg from "../../../assets/hero/product-engineering-hero-approved.jpg";
import relatedAiMlImg from "../../../assets/hero/enterprise-hero-extracted.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";

export const DATA_SCIENCE_SERVICE_CONFIG = {
  serviceName: "Data Science",
  contactSubject: "Data Science",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Data Science", to: null },
    ],
    kicker: "CONSULTING & MANAGEMENT",
    titlePrefix: "Turn Business Data into",
    titleHighlight: "Better Decisions",
    description:
      "At PIRNAV, we help businesses organize, understand and make better use of their data. From building reliable data pipelines to developing interactive dashboards and predictive analytics solutions, we help teams access the information they need to make informed decisions.",
    primaryCtaLabel: "Discuss Your Data Requirements",
    secondaryCtaLabel: "Explore Our Data Science Services",
    image: {
      src: heroDataScienceImg,
      alt: "Enterprise data analytics and business intelligence dashboard workspace",
    },
    badges: ["analytics", "database", "workflow", "trending", "shield"],
  },
  overview: {
    heading: "Making Your Business Data More Useful",
    description: [
      "Businesses generate information through everyday operations, customer interactions, financial transactions and internal applications. However, collecting data alone does not always provide a clear understanding of business performance.",
      "At PIRNAV, we help businesses bring information from different sources together, improve data quality and present meaningful insights through reports, dashboards and analytical models.",
      "Our approach begins with understanding your business requirements, existing systems and reporting challenges. We then identify suitable ways to organize, process and analyze your data.",
      "Whether you need a centralized data warehouse, automated reporting or predictive analytics, we help develop solutions that fit your existing business environment.",
    ],
    image: {
      src: overviewDataScienceImg,
      alt: "Data analysts and engineers reviewing statistical models and business reporting workflows",
    },
    pillars: [
      { id: "data-pipelines", label: "Data Pipelines & ETL", iconKey: "workflow" },
      { id: "bi-dashboards", label: "BI & Dashboards", iconKey: "analytics" },
      { id: "predictive-analytics", label: "Predictive Analytics", iconKey: "trending" },
      { id: "data-governance", label: "Data Quality & Governance", iconKey: "shield" },
    ],
  },
  capabilitiesHeading: "Data Solutions Built Around Your Business Needs",
  capabilitiesDescription:
    "Practical data engineering, business intelligence, statistical analysis and reporting services tailored to your operational environment.",
  capabilities: [
    {
      id: "data-engineering",
      title: "Data Engineering",
      description:
        "We help businesses build reliable systems for collecting, processing and managing information from different applications, databases and external sources.",
      iconKey: "database",
    },
    {
      id: "data-pipelines-etl",
      title: "Data Pipelines & ETL",
      description:
        "We develop automated data pipelines that extract information from multiple sources, transform it into a consistent format and load it into the required destination for reporting and analysis.",
      iconKey: "workflow",
    },
    {
      id: "data-warehousing",
      title: "Data Warehousing",
      description:
        "We help businesses organize information within centralized data warehouses, making it easier for teams to access consistent and reliable business data.",
      iconKey: "server",
    },
    {
      id: "bi-dashboards",
      title: "Business Intelligence & Dashboards",
      description:
        "We develop interactive dashboards that help teams monitor business performance, track important metrics and understand operational trends without relying entirely on manual reports.",
      iconKey: "analytics",
    },
    {
      id: "predictive-analytics",
      title: "Predictive Analytics",
      description:
        "We analyze historical information and develop suitable predictive models that can support demand forecasting, business planning and operational decisions.",
      iconKey: "trending",
    },
    {
      id: "statistical-modeling",
      title: "Statistical Analysis & Modeling",
      description:
        "We use statistical methods to identify relationships, understand patterns and evaluate business information based on specific analytical requirements.",
      iconKey: "qa",
    },
    {
      id: "data-visualization",
      title: "Data Visualization",
      description:
        "We present complex information through meaningful charts, graphs and interactive reports that make business data easier to understand.",
      iconKey: "monitor",
    },
    {
      id: "data-quality-governance",
      title: "Data Quality & Governance",
      description:
        "We help identify inconsistencies, missing information and duplicate records while supporting appropriate data standards, access permissions and governance practices.",
      iconKey: "shield",
    },
    {
      id: "business-reporting",
      title: "Business Reporting & Analytics",
      description:
        "We help businesses simplify reporting processes through centralized reporting systems, automated report generation and department-specific analytics.",
      iconKey: "fileText",
    },
  ],
  useCases: {
    kicker: "PRACTICAL DATA SCIENCE USE CASES",
    heading: "How Data Can Support Everyday Business Decisions",
    description:
      "Illustrative areas where structured data pipelines, reporting and statistical analysis help teams evaluate performance.",
    items: [
      {
        id: "sales-revenue",
        title: "Sales & Revenue Analysis",
        description:
          "Understand sales performance, identify revenue trends and compare results across products, regions and customer segments.",
        iconKey: "trending",
      },
      {
        id: "customer-analytics",
        title: "Customer Analytics",
        description:
          "Analyze customer behaviour, purchasing patterns and engagement information to better understand customer requirements.",
        iconKey: "users",
      },
      {
        id: "financial-analytics",
        title: "Financial Analytics",
        description:
          "Track revenue, expenses, budgets and financial performance through centralized reports and meaningful visualizations.",
        iconKey: "analytics",
      },
      {
        id: "hr-workforce",
        title: "HR & Workforce Analytics",
        description:
          "Help HR teams understand workforce trends, attendance patterns, employee turnover and recruitment performance using appropriate and authorized data.",
        iconKey: "clipboard",
      },
      {
        id: "inventory-forecasting",
        title: "Inventory & Demand Forecasting",
        description:
          "Use historical sales and inventory information to support demand forecasting, stock planning and resource allocation.",
        iconKey: "layers",
      },
      {
        id: "operational-performance",
        title: "Operational Performance",
        description:
          "Monitor important operational metrics, identify process bottlenecks and understand areas that may require improvement.",
        iconKey: "activity",
      },
      {
        id: "education-analytics",
        title: "Education Analytics",
        description:
          "Help educational institutions understand attendance trends, academic performance and administrative information through structured reports.",
        iconKey: "fileText",
      },
      {
        id: "marketing-analytics",
        title: "Marketing Analytics",
        description:
          "Evaluate campaign performance, customer engagement and conversion trends to support marketing decisions.",
        iconKey: "globe",
      },
    ],
  },
  dataJourney: {
    kicker: "ILLUSTRATIVE DATA WORKFLOW",
    heading: "From Raw Data to Meaningful Insights",
    description:
      "An illustrative workflow showing how disconnected business records are collected, cleaned, stored and turned into decision-ready reporting.",
    stages: [
      {
        id: "data-sources",
        title: "Data Sources",
        iconKey: "layers",
        items: [
          "Business applications",
          "Databases",
          "CRM and ERP systems",
          "Files and spreadsheets",
          "External APIs",
        ],
      },
      {
        id: "data-collection",
        title: "Data Collection & Integration",
        iconKey: "plug",
        items: [
          "Extract information",
          "Connect data sources",
          "Automate data collection",
        ],
      },
      {
        id: "data-processing",
        title: "Data Processing",
        iconKey: "workflow",
        items: [
          "Clean and validate data",
          "Transform information",
          "Organize datasets",
        ],
      },
      {
        id: "data-storage",
        title: "Data Storage",
        iconKey: "database",
        items: [
          "Centralized data warehouse",
          "Structured databases",
          "Analytical data storage",
        ],
      },
      {
        id: "analytics-visualization",
        title: "Analytics & Visualization",
        iconKey: "analytics",
        items: [
          "Business intelligence",
          "Statistical analysis",
          "Predictive analytics",
          "Interactive dashboards",
        ],
      },
      {
        id: "business-decisions",
        title: "Business Decisions",
        iconKey: "trending",
        items: [
          "Performance monitoring",
          "Business forecasting",
          "Operational planning",
          "Informed decision-making",
        ],
      },
    ],
  },
  processKicker: "OUR DATA SCIENCE APPROACH",
  processHeading: "From Business Questions to Useful Insights",
  processSteps: [
    {
      step: "01",
      title: "Understand Your Business Requirements",
      description:
        "We discuss your reporting challenges, available information and business objectives to understand what you want to achieve.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Assess Available Data",
      description:
        "We review existing data sources, identify quality issues and understand how information is currently collected and managed.",
      iconKey: "database",
    },
    {
      step: "03",
      title: "Prepare & Organize Data",
      description:
        "We clean, transform and organize relevant information into a suitable structure for reporting and analysis.",
      iconKey: "workflow",
    },
    {
      step: "04",
      title: "Analyze & Develop",
      description:
        "We develop appropriate dashboards, analytical models and reporting solutions based on the agreed business requirements.",
      iconKey: "analytics",
    },
    {
      step: "05",
      title: "Validate & Deploy",
      description:
        "We evaluate data accuracy, report consistency and system performance before integrating the solution into the required business environment.",
      iconKey: "qa",
    },
    {
      step: "06",
      title: "Monitor & Improve",
      description:
        "We review data quality, reporting requirements and analytical performance as business needs evolve.",
      iconKey: "trending",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "Well-structured data pipelines, clear reporting and explainable analytical models help teams spend less time compiling spreadsheets and more time acting on reliable information.",
    image: {
      src: benefitsDataScienceImg,
      alt: "Enterprise team collaborating on data science models and analytical dashboards",
    },
    items: [
      {
        title: "Better Business Visibility",
        description:
          "Access important business information through centralized dashboards and reports that help teams understand current performance.",
      },
      {
        title: "Reduced Manual Reporting",
        description:
          "Automate suitable data collection and reporting processes to reduce repetitive spreadsheet work.",
      },
      {
        title: "Improved Data Consistency",
        description:
          "Bring information from different sources together and apply appropriate validation to support more reliable reporting.",
      },
      {
        title: "Informed Decision-Making",
        description:
          "Use meaningful analytical insights to support business decisions rather than relying entirely on assumptions.",
      },
      {
        title: "Improved Business Planning",
        description:
          "Understand historical patterns and trends to support forecasting, budgeting and resource planning.",
      },
      {
        title: "Scalable Data Infrastructure",
        description:
          "Develop data systems that can accommodate changing business requirements and increasing information volumes.",
      },
      {
        title: "Department-Specific Insights",
        description:
          "Provide relevant reports and dashboards for management, finance, HR, sales and operational teams.",
      },
      {
        title: "Easier Performance Monitoring",
        description:
          "Track important business metrics through accessible visualizations and reporting tools.",
      },
    ],
  },
  technologiesHeading: "Technologies We Work With",
  technologiesDescription:
    "We work with established data analysis, business intelligence, database and cloud data platforms verified across PIRNAV's capabilities.",
  // Verified from servicePageData.dataScience, softwareDevelopmentData.js & servicePageData.oracle
  technologies: [
    { id: "python", name: "Python", color: "#3776ab", iconKey: "python" },
    { id: "sql", name: "SQL", color: "#0b7286", iconKey: "database" },
    { id: "pandas", name: "Pandas", color: "#150458", iconKey: "analytics" },
    { id: "numpy", name: "NumPy", color: "#013243", iconKey: "code" },
    { id: "scikit-learn", name: "Scikit-learn", color: "#f7931e", iconKey: "brain" },
    { id: "power-bi", name: "Microsoft Power BI", color: "#d97706", iconKey: "analytics" },
    { id: "apache-spark", name: "Apache Spark", color: "#e25a1c", iconKey: "workflow" },
    { id: "postgresql", name: "PostgreSQL", color: "#336791", iconKey: "database" },
    { id: "sql-server", name: "Microsoft SQL Server", color: "#0078d4", iconKey: "database" },
    { id: "oracle-database", name: "Oracle Database", color: "#c74634", iconKey: "oracle" },
  ],
  standards: {
    kicker: "DATA QUALITY, SECURITY & GOVERNANCE",
    heading: "Reliable Insights Begin with Reliable Data",
    description:
      "Sound data governance practices help keep analytical outputs consistent, protected and aligned with organizational responsibilities.",
    items: [
      {
        id: "data-accuracy",
        title: "Data Accuracy",
        description:
          "Apply appropriate validation and quality checks to identify inconsistent, incomplete or incorrect information.",
        iconKey: "qa",
      },
      {
        id: "data-privacy",
        title: "Data Privacy",
        description:
          "Consider how business and personal information is collected, processed, stored and accessed.",
        iconKey: "lock",
      },
      {
        id: "access-management",
        title: "Access Management",
        description:
          "Support appropriate access permissions so users can view information relevant to their responsibilities.",
        iconKey: "shield",
      },
      {
        id: "data-consistency",
        title: "Data Consistency",
        description:
          "Maintain suitable data definitions and transformation rules across reporting systems.",
        iconKey: "layers",
      },
      {
        id: "data-traceability",
        title: "Data Traceability",
        description:
          "Support visibility into data sources, transformations and reporting processes where required.",
        iconKey: "search",
      },
      {
        id: "data-monitoring",
        title: "Data Monitoring",
        description:
          "Review data pipeline performance and quality issues to help maintain reliable analytical systems.",
        iconKey: "activity",
      },
    ],
  },
  faqs: [
    {
      id: "what-is-data-science",
      question: "What is Data Science?",
      answer:
        "Data Science involves collecting, organizing and analyzing information to identify useful patterns and insights. It combines statistics, programming and analytical techniques to support business decisions.",
    },
    {
      id: "ds-services-provided",
      question: "What Data Science services does PIRNAV provide?",
      answer:
        "We help businesses with data engineering, automated data pipelines, business intelligence dashboards, statistical analysis and predictive analytics based on their requirements.",
    },
    {
      id: "ds-vs-ai",
      question: "What is the difference between Data Science and Artificial Intelligence?",
      answer:
        "Data Science focuses on understanding information and extracting useful insights from data. Artificial Intelligence focuses on developing systems that perform intelligent tasks. Both fields can work together in business applications.",
    },
    {
      id: "ds-vs-bi",
      question: "What is the difference between Data Science and Business Intelligence?",
      answer:
        "Business Intelligence mainly focuses on understanding existing and historical business performance through reports and dashboards. Data Science also uses statistical and predictive techniques to explore patterns and possible future outcomes.",
    },
    {
      id: "what-is-etl",
      question: "What is ETL?",
      answer:
        "ETL stands for Extract, Transform and Load. It is a process used to collect information from different sources, prepare it into a suitable format and store it in a destination for reporting or analysis.",
    },
    {
      id: "dashboards-existing-data",
      question: "Can you create dashboards using our existing business data?",
      answer:
        "Yes. Dashboards can be developed using information from existing databases, spreadsheets, ERP systems and other supported applications, depending on data availability and access requirements.",
    },
    {
      id: "integrate-multiple-apps",
      question: "Can you integrate data from multiple applications?",
      answer:
        "We can help connect information from different applications and databases using suitable integration methods and data pipelines.",
    },
    {
      id: "what-is-predictive-analytics",
      question: "What is predictive analytics?",
      answer:
        "Predictive analytics uses historical information and statistical or machine learning techniques to estimate possible future outcomes. It can support business forecasting and planning.",
    },
    {
      id: "need-data-warehouse",
      question: "Do we need a data warehouse?",
      answer:
        "Not every business requires a dedicated data warehouse. The decision depends on data volume, reporting requirements, available systems and the number of information sources.",
    },
    {
      id: "ensure-data-quality",
      question: "How do you ensure data quality?",
      answer:
        "Data quality can be improved through validation, duplicate identification, consistency checks and appropriate data transformation processes.",
    },
    {
      id: "ds-timeline",
      question: "How long does a Data Science project take?",
      answer:
        "The timeline depends on data availability, integration complexity, reporting requirements and the scope of analysis. An estimate can be prepared after reviewing the project requirements.",
    },
    {
      id: "ds-cost",
      question: "How much does a Data Science project cost?",
      answer:
        "The cost depends on the required infrastructure, data sources, analytical features, dashboard complexity and ongoing support requirements.",
    },
    {
      id: "ds-ongoing-support",
      question: "Do you provide ongoing support for data pipelines and dashboards?",
      answer:
        "Maintenance, monitoring and improvements can be provided based on the agreed project scope and support requirements.",
    },
  ],
  relatedServices: [
    {
      id: "ai-ml",
      title: "AI & ML",
      description: "Custom AI models, intelligent automation, NLP and computer vision.",
      to: "/services/ai-ml",
      image: {
        src: relatedAiMlImg,
        alt: "AI and machine learning engineering workspace",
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
      id: "software-development",
      title: "Software Development",
      description: "Custom software, enterprise applications and business automation.",
      to: "/services/application-development",
      image: {
        src: relatedSoftwareImg,
        alt: "Software development engineering workstation",
      },
    },
  ],
  cta: {
    iconKey: "analytics",
    heading: "Ready to Make Better Use of Your Business Data?",
    description:
      "Whether you need automated reporting, interactive dashboards or predictive analytics, our team can help you explore a suitable data solution for your business.",
    buttonLabel: "Discuss Your Data Science Project",
    secondaryButtonLabel: "Explore Other Services",
    secondaryButtonTo: "/services",
  },
};
