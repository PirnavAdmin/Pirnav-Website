import heroAiMlImg from "../../../assets/hero/product-engineering-hero-approved.jpg";
import overviewAiMlImg from "../../../assets/research.jpg";
import benefitsAiMlImg from "../../../assets/software-development/benefits-dashboard.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const AIML_SERVICE_CONFIG = {
  serviceName: "Artificial Intelligence & Machine Learning",
  contactSubject: "AI & ML",
  themeAccent: "violet",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "AI & ML", to: null },
    ],
    kicker: "DEVELOPMENT",
    titlePrefix: "Intelligent Technology for",
    titleHighlight: "Real Business Challenges",
    description:
      "At PIRNAV, we help businesses make better use of their data, simplify repetitive tasks and build intelligent applications. From AI-powered assistants to predictive machine learning models, we develop solutions around your business requirements and existing systems.",
    primaryCtaLabel: "Discuss Your AI Requirements",
    secondaryCtaLabel: "Explore Our AI Services",
    image: {
      src: heroAiMlImg,
      alt: "AI engineers and software developers working on intelligent enterprise applications and data workflows",
    },
    badges: ["brain", "bot", "workflow", "analytics", "shield"],
  },
  overview: {
    heading: "Making AI Work for Your Business",
    description: [
      "Artificial Intelligence and Machine Learning can help businesses understand their data, automate routine processes and improve the way applications work.",
      "At PIRNAV, we focus on developing AI solutions that address specific business requirements. We begin by understanding your existing systems, available data and operational challenges before recommending a suitable approach.",
      "Whether you need an intelligent chatbot, a document processing system, a predictive model or AI features within an existing application, we help you plan, develop and integrate the right solution.",
      "Our approach also considers data privacy, system reliability, model performance and long-term maintenance.",
    ],
    image: {
      src: overviewAiMlImg,
      alt: "Research and data analysis for enterprise AI and machine learning solutions",
    },
    pillars: [
      { id: "genai-rag", label: "Generative AI & RAG", iconKey: "sparkles" },
      { id: "predictive-ml", label: "Predictive ML Models", iconKey: "trending" },
      { id: "automation", label: "Process Automation", iconKey: "workflow" },
      { id: "mlops", label: "MLOps & Governance", iconKey: "settings" },
    ],
  },
  capabilitiesHeading: "AI Solutions Built Around Your Business Needs",
  capabilitiesDescription:
    "Practical AI and machine learning services designed to integrate with your existing applications, data pipelines and operational workflows.",
  capabilities: [
    {
      id: "generative-ai-llm",
      title: "Generative AI & LLM Applications",
      description:
        "We develop applications that use large language models to support content generation, information retrieval, document analysis and business assistance. Solutions can be integrated into existing applications based on business requirements.",
      iconKey: "sparkles",
    },
    {
      id: "rag",
      title: "Retrieval-Augmented Generation (RAG)",
      description:
        "We help businesses build AI applications that retrieve information from approved company documents, knowledge bases and other data sources before generating responses. This can improve the relevance of AI-generated answers.",
      iconKey: "search",
    },
    {
      id: "ai-chatbots-copilots",
      title: "AI Chatbots & Copilots",
      description:
        "We develop intelligent assistants that help users find information, answer common questions and complete routine tasks. These assistants can be integrated into websites, internal applications and business platforms.",
      iconKey: "messageSquare",
    },
    {
      id: "predictive-analytics-ml",
      title: "Predictive Analytics & Machine Learning",
      description:
        "We build machine learning models that help businesses identify patterns in historical data, forecast demand and support informed decision-making.",
      iconKey: "trending",
    },
    {
      id: "intelligent-process-automation",
      title: "Intelligent Process Automation",
      description:
        "We help businesses reduce repetitive manual work by combining AI with existing workflows, document processing systems and business applications.",
      iconKey: "workflow",
    },
    {
      id: "nlp",
      title: "Natural Language Processing (NLP)",
      description:
        "We develop solutions that help applications process and understand written language. Common use cases include text classification, information extraction, sentiment analysis and document summarization.",
      iconKey: "fileText",
    },
    {
      id: "computer-vision",
      title: "Computer Vision",
      description:
        "We develop image and video analysis solutions for relevant business requirements, including object recognition, document recognition and visual quality inspection.",
      iconKey: "eye",
    },
    {
      id: "custom-ai-model-development",
      title: "Custom AI Model Development",
      description:
        "We help businesses select, adapt or develop machine learning models based on their available data, technical requirements and intended use cases.",
      iconKey: "brain",
    },
    {
      id: "mlops-model-management",
      title: "MLOps & AI Model Management",
      description:
        "We support the deployment, monitoring, version management and maintenance of AI and machine learning models to help maintain their performance over time.",
      iconKey: "settings",
    },
  ],
  useCases: {
    kicker: "PRACTICAL AI USE CASES",
    heading: "Where AI Can Make a Difference",
    description:
      "Common business areas where practical AI and machine learning workflows can reduce repetitive work and improve information access.",
    items: [
      {
        id: "customer-support",
        title: "Customer Support",
        description:
          "AI assistants can answer common customer questions, retrieve relevant information and direct complex queries to the appropriate support team.",
        iconKey: "messageSquare",
      },
      {
        id: "document-processing",
        title: "Document Processing",
        description:
          "AI can help extract information from invoices, forms, reports and other business documents, reducing repetitive manual data entry.",
        iconKey: "fileText",
      },
      {
        id: "hr-recruitment",
        title: "HR & Recruitment",
        description:
          "AI can assist HR teams with document processing, candidate information organization and routine employee queries. Important employment decisions should remain subject to human review.",
        iconKey: "users",
      },
      {
        id: "business-forecasting",
        title: "Business Forecasting",
        description:
          "Machine learning models can help identify historical patterns and support demand forecasting, inventory planning and resource allocation.",
        iconKey: "analytics",
      },
      {
        id: "knowledge-management",
        title: "Enterprise Knowledge Management",
        description:
          "AI-powered search and knowledge assistants can help employees find relevant information across approved internal documents and business resources.",
        iconKey: "search",
      },
      {
        id: "quality-inspection",
        title: "Quality Inspection",
        description:
          "Computer vision can support visual inspection processes by identifying potential defects or inconsistencies in products and materials.",
        iconKey: "eye",
      },
    ],
  },
  processKicker: "OUR AI DEVELOPMENT APPROACH",
  processHeading: "From Business Requirements to Working AI Solutions",
  processSteps: [
    {
      step: "01",
      title: "Understand Your Requirements",
      description:
        "We discuss your business challenges, existing applications and expected outcomes to identify where AI may provide practical value.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Review & Prepare Data",
      description:
        "We assess available data, identify quality issues and prepare suitable datasets for the proposed solution.",
      iconKey: "database",
    },
    {
      step: "03",
      title: "Design & Develop",
      description:
        "We select suitable models, technologies and system architecture based on the project requirements.",
      iconKey: "code",
    },
    {
      step: "04",
      title: "Test & Evaluate",
      description:
        "We evaluate model performance, response quality, reliability and integration behaviour against agreed requirements.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Deploy & Integrate",
      description:
        "We integrate the AI solution into the required application or business environment while considering security, scalability and operational needs.",
      iconKey: "rocket",
    },
    {
      step: "06",
      title: "Monitor & Improve",
      description:
        "We monitor relevant performance indicators and review opportunities for improvements as business requirements and data change.",
      iconKey: "trending",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "We build practical AI and machine learning solutions that fit your existing software, respect data governance and deliver measurable operational support.",
    image: {
      src: benefitsAiMlImg,
      alt: "Enterprise analytics dashboard displaying machine learning forecasts and operational metrics",
    },
    items: [
      {
        title: "Reduced Manual Work",
        description:
          "Automate suitable repetitive tasks so teams can spend more time on work that requires their attention and expertise.",
      },
      {
        title: "Better Use of Business Data",
        description:
          "Identify useful patterns and information within existing data to support business planning and decision-making.",
      },
      {
        title: "Improved Customer Experience",
        description:
          "Provide customers with relevant information and assistance through intelligent applications and support tools.",
      },
      {
        title: "Smarter Business Applications",
        description:
          "Add AI capabilities to existing software without unnecessarily replacing established business systems.",
      },
      {
        title: "Flexible AI Integration",
        description:
          "Develop solutions that fit existing applications, infrastructure and operational requirements.",
      },
      {
        title: "Ongoing Model Improvements",
        description:
          "Review AI model performance and make suitable improvements as data and business requirements evolve.",
      },
    ],
  },
  technologiesHeading: "Technologies We Work With",
  technologiesDescription:
    "We work with established data science, machine learning and MLOps platforms verified across PIRNAV's engineering capabilities.",
  // Verified from servicePageData.aiml & servicePageData.dataScience
  technologies: [
    { id: "python", name: "Python", color: "#3776ab", iconKey: "python" },
    { id: "sql", name: "SQL", color: "#0b7286", iconKey: "database" },
    { id: "numpy", name: "NumPy", color: "#013243", iconKey: "code" },
    { id: "pandas", name: "Pandas", color: "#150458", iconKey: "analytics" },
    { id: "scikit-learn", name: "Scikit-learn", color: "#f7931e", iconKey: "brain" },
    { id: "mlflow", name: "MLflow", color: "#0194e2", iconKey: "workflow" },
    { id: "docker", name: "Docker", color: "#2496ed", iconKey: "docker" },
    { id: "kubernetes", name: "Kubernetes", color: "#326ce5", iconKey: "kubernetes" },
    { id: "azure-ml", name: "Azure Machine Learning", color: "#0078d4", iconKey: "azure" },
    { id: "aws-sagemaker", name: "Amazon SageMaker", color: "#ff9900", iconKey: "aws" },
  ],
  standards: {
    kicker: "RESPONSIBLE AI & DATA SECURITY",
    heading: "Building AI with Responsibility in Mind",
    description:
      "Responsible AI practices help ensure that intelligent applications remain governed, transparent and aligned with your organization's security requirements.",
    items: [
      {
        id: "data-privacy",
        title: "Data Privacy",
        description:
          "Consider how business and customer information is collected, processed, stored and accessed throughout the AI solution.",
        iconKey: "lock",
      },
      {
        id: "human-oversight",
        title: "Human Oversight",
        description:
          "Include appropriate human review for important decisions and sensitive business processes.",
        iconKey: "users",
      },
      {
        id: "model-reliability",
        title: "Model Reliability",
        description:
          "Evaluate AI-generated responses and model predictions against agreed quality and performance requirements.",
        iconKey: "qa",
      },
      {
        id: "access-control",
        title: "Access Control",
        description:
          "Use appropriate authentication and access permissions to help protect business information and AI applications.",
        iconKey: "shield",
      },
      {
        id: "transparency",
        title: "Transparency",
        description:
          "Help users understand the intended purpose, capabilities and limitations of AI-powered features.",
        iconKey: "eye",
      },
      {
        id: "continuous-monitoring",
        title: "Continuous Monitoring",
        description:
          "Review model behaviour and performance over time to identify issues and opportunities for improvement.",
        iconKey: "activity",
      },
    ],
  },
  faqs: [
    {
      id: "aiml-services-provided",
      question: "What AI and Machine Learning services does PIRNAV provide?",
      answer:
        "We help businesses develop AI-powered applications, intelligent assistants, predictive models and automation solutions based on their requirements and available data.",
    },
    {
      id: "ai-vs-ml",
      question: "What is the difference between Artificial Intelligence and Machine Learning?",
      answer:
        "Artificial Intelligence is a broader field focused on building systems that perform tasks requiring human-like intelligence. Machine Learning is a part of AI that uses data to identify patterns and improve predictions.",
    },
    {
      id: "ai-integration-existing",
      question: "Can AI be integrated into our existing software?",
      answer:
        "Yes. AI features can often be integrated into existing applications through APIs, services or custom modules, depending on the application's architecture and requirements.",
    },
    {
      id: "data-requirements",
      question: "Do we need a large amount of data to use AI?",
      answer:
        "Not always. Some AI applications can use existing pre-trained models, while custom machine learning projects may require suitable historical data for training and evaluation.",
    },
    {
      id: "what-is-genai",
      question: "What is Generative AI?",
      answer:
        "Generative AI uses trained models to produce content such as text, images, summaries and other outputs based on user instructions or available information.",
    },
    {
      id: "what-is-rag",
      question: "What is Retrieval-Augmented Generation (RAG)?",
      answer:
        "RAG allows an AI application to retrieve relevant information from approved documents or knowledge sources before generating a response. It can help improve the relevance and grounding of answers.",
    },
    {
      id: "ai-chatbot-development",
      question: "Can you develop an AI chatbot for our business?",
      answer:
        "We can help develop AI assistants that answer common questions, retrieve business information and support customer or employee workflows based on the agreed requirements.",
    },
    {
      id: "ai-process-automation",
      question: "Can AI automate our existing business processes?",
      answer:
        "AI can support suitable repetitive processes such as document processing, information extraction and routine queries. The right approach depends on the workflow and level of accuracy required.",
    },
    {
      id: "ai-data-protection",
      question: "How do you protect business data in AI applications?",
      answer:
        "Data protection requirements are considered during solution design, including access permissions, data handling, storage and the selection of suitable AI services.",
    },
    {
      id: "ai-timeline",
      question: "How long does it take to develop an AI solution?",
      answer:
        "Development time depends on the project scope, available data, model requirements and integration complexity. A timeline can be estimated after reviewing the requirements.",
    },
    {
      id: "ai-cost",
      question: "How much does AI application development cost?",
      answer:
        "The cost depends on the required features, model selection, data preparation, infrastructure and ongoing usage requirements.",
    },
    {
      id: "ai-post-deployment-support",
      question: "Do you provide support after AI deployment?",
      answer:
        "Ongoing maintenance, model monitoring and improvements can be provided based on the agreed project and support requirements.",
    },
  ],
  relatedServices: [
    {
      id: "data-science",
      title: "Data Science",
      description: "Data pipelines, BI dashboards, predictive analytics and insights.",
      to: "/services/data-science",
      image: {
        src: relatedQaImg,
        alt: "Data science analytics and reporting dashboard",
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
      id: "cloud-solutions",
      title: "Cloud Solutions",
      description: "Cloud migration, infrastructure management and security.",
      to: "/services/cloud-solutions",
      image: {
        src: relatedCloudImg,
        alt: "Cloud infrastructure engineering and deployment",
      },
    },
  ],
  cta: {
    iconKey: "brain",
    heading: "Have an Idea for an AI-Powered Solution?",
    description:
      "Whether you want to automate a business process, develop an intelligent assistant or make better use of your existing data, our team can help you explore a suitable AI solution.",
    buttonLabel: "Discuss Your AI Project",
    secondaryButtonLabel: "Explore Other Services",
    secondaryButtonTo: "/services",
  },
};
