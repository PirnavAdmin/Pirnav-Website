import heroCyberImg from "../../../assets/security2.jpg";
import overviewCyberImg from "../../../assets/security1.png";
import benefitsCyberImg from "../../../assets/cloud-solutions/benefits-cloud.jpg";
import relatedCloudImg from "../../../assets/cloud-solutions/hero-cloud.jpg";
import relatedMicrosoftImg from "../../../assets/hero/enterprise-hero-extracted.jpg";
import relatedMaintenanceImg from "../../../assets/maintenance-support/hero-maintenance.jpg";

export const CYBER_SERVICE_CONFIG = {
  serviceName: "Cyber Security",
  contactSubject: "Cyber Security",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Cyber Security", to: null },
    ],
    kicker: "CLOUD & ENTERPRISE",
    titlePrefix: "Protect Your Business.",
    titleHighlight: "Strengthen Your Security.",
    description:
      "Keeping business applications, systems and data secure is an important part of everyday operations. At PIRNAV, we help organizations identify security risks, address vulnerabilities and improve the protection of their digital infrastructure through practical security solutions.",
    primaryCtaLabel: "Discuss Your Security Requirements",
    secondaryCtaLabel: "Explore Our Services",
    image: {
      src: heroCyberImg,
      alt: "Enterprise cyber security operations and infrastructure protection environment",
    },
    badges: ["shield", "lock", "eye", "network", "cloud"],
  },
  overview: {
    heading: "Security That Supports Your Business",
    description: [
      "Businesses rely on applications, networks, cloud platforms and digital data to carry out their daily operations. Security weaknesses in any of these areas can lead to operational disruptions, data exposure and financial losses.",
      "At PIRNAV, we help organizations understand their security risks and identify practical ways to address them. Our approach focuses on assessing existing systems, strengthening security controls and helping businesses maintain a safer digital environment.",
      "Whether you are developing a new application, managing cloud infrastructure or reviewing your existing security practices, we work with you to identify suitable security measures based on your requirements.",
    ],
    image: {
      src: overviewCyberImg,
      alt: "Security controls and enterprise system monitoring",
    },
    pillars: [
      { id: "vapt", label: "VAPT & Risk Assessment", iconKey: "search" },
      { id: "appsec", label: "Application Security", iconKey: "code" },
      { id: "cloud-net", label: "Cloud & Network Security", iconKey: "cloud" },
      { id: "compliance", label: "Compliance Readiness", iconKey: "clipboard" },
    ],
  },
  capabilitiesHeading: "How We Help Protect Your Business",
  capabilitiesDescription:
    "Practical cyber security assessments, application hardening, cloud security and compliance readiness services aligned with your operational requirements.",
  capabilities: [
    {
      id: "vapt",
      title: "Vulnerability Assessment & Penetration Testing (VAPT)",
      description:
        "We assess applications, networks and infrastructure to identify security weaknesses. Authorized penetration testing helps businesses understand potential risks and prioritize the necessary improvements.",
      iconKey: "search",
    },
    {
      id: "application-security",
      title: "Application Security",
      description:
        "We review web applications, mobile applications and APIs to identify security issues related to authentication, access control, data handling and application configuration.",
      iconKey: "code",
    },
    {
      id: "network-infrastructure-security",
      title: "Network & Infrastructure Security",
      description:
        "We help businesses review network configurations, access controls and infrastructure security to reduce unnecessary exposure and strengthen system protection.",
      iconKey: "network",
    },
    {
      id: "cloud-security",
      title: "Cloud Security",
      description:
        "We assess cloud environments and recommend suitable security measures for identity management, access permissions, data protection and infrastructure configuration.",
      iconKey: "cloud",
    },
    {
      id: "zero-trust-architecture",
      title: "Zero-Trust Architecture",
      description:
        "We help organizations adopt security practices that require users, devices and applications to be verified before accessing business resources.",
      iconKey: "lock",
    },
    {
      id: "security-monitoring",
      title: "Security Monitoring & Threat Detection",
      description:
        "We help businesses review security events, identify suspicious activity and establish suitable monitoring processes based on their infrastructure and operational requirements.",
      iconKey: "eye",
    },
    {
      id: "compliance-governance",
      title: "Compliance & Security Governance",
      description:
        "We assist organizations in reviewing their security practices, identifying compliance gaps and preparing for applicable information security and data protection requirements.",
      iconKey: "clipboard",
    },
    {
      id: "incident-response-planning",
      title: "Incident Response & Recovery Planning",
      description:
        "We help businesses prepare for security incidents by establishing response procedures, recovery plans and clear responsibilities for handling potential security events.",
      iconKey: "shield",
    },
  ],
  processKicker: "OUR CYBER SECURITY APPROACH",
  processHeading: "A Practical Approach to Managing Security Risks",
  processSteps: [
    {
      step: "01",
      title: "Understand",
      description:
        "We review your applications, infrastructure, business operations and existing security practices to understand your requirements.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Assess",
      description:
        "We identify potential vulnerabilities, review security controls and evaluate risks across the agreed assessment scope.",
      iconKey: "shield",
    },
    {
      step: "03",
      title: "Prioritize",
      description:
        "We organize identified security issues based on their severity, business impact and remediation requirements.",
      iconKey: "clipboard",
    },
    {
      step: "04",
      title: "Strengthen",
      description:
        "We recommend and, where agreed, implement suitable security improvements to address identified weaknesses.",
      iconKey: "lock",
    },
    {
      step: "05",
      title: "Monitor & Improve",
      description:
        "We help review security controls, validate completed improvements and identify areas that require ongoing attention.",
      iconKey: "eye",
    },
  ],
  benefits: {
    heading: "What You Get with PIRNAV",
    description:
      "Practical security reviews and structured controls help your organization understand its exposure, address vulnerabilities systematically and prepare for evolving security requirements.",
    image: {
      src: benefitsCyberImg,
      alt: "Enterprise cloud infrastructure and security control overview",
    },
    items: [
      {
        title: "Better Visibility into Security Risks",
        description:
          "Understand where security weaknesses exist and which areas require immediate attention.",
      },
      {
        title: "Stronger Application Security",
        description:
          "Identify and address security issues within business applications, APIs and digital platforms.",
      },
      {
        title: "Improved Data Protection",
        description:
          "Establish suitable security controls to help protect sensitive business and customer information.",
      },
      {
        title: "Reduced Operational Risk",
        description:
          "Identify security weaknesses that could affect everyday business operations and address them through planned improvements.",
      },
      {
        title: "Better Compliance Readiness",
        description:
          "Understand gaps between existing security practices and applicable information security requirements.",
      },
      {
        title: "Improved Incident Preparedness",
        description:
          "Establish clear procedures for responding to security incidents and recovering affected business systems.",
      },
    ],
  },
  technologiesHeading: "Technologies & Security Tools",
  technologiesDescription:
    "We work with established security, identity and cloud monitoring platforms verified across PIRNAV's enterprise security engagements.",
  // Verified from servicePageData.cyber & servicePageData.microsoft
  technologies: [
    { id: "microsoft-defender", name: "Microsoft Defender", color: "#0078d4", iconKey: "shield" },
    { id: "crowdstrike", name: "CrowdStrike", color: "#0f766e", iconKey: "eye" },
    { id: "okta", name: "Okta", color: "#0284c7", iconKey: "lock" },
    { id: "aws-security-hub", name: "AWS Security Hub", color: "#ff9900", iconKey: "aws" },
    { id: "microsoft-sentinel", name: "Microsoft Sentinel", color: "#0078d4", iconKey: "azure" },
    { id: "splunk", name: "Splunk", color: "#0b7286", iconKey: "analytics" },
    { id: "prisma-cloud", name: "Palo Alto Prisma Cloud", color: "#0f766e", iconKey: "cloud" },
    { id: "microsoft-entra-id", name: "Microsoft Entra ID", color: "#0078d4", iconKey: "users" },
  ],
  standards: {
    kicker: "SECURITY STANDARDS & COMPLIANCE",
    heading: "Supporting Your Security and Compliance Requirements",
    description:
      "We help organizations review existing security controls and prepare for applicable frameworks. Formal certifications and independent audits are conducted by accredited external organizations.",
    items: [
      {
        id: "iso-27001",
        title: "ISO/IEC 27001",
        description:
          "Support businesses in reviewing information security management practices, identifying gaps and preparing for applicable certification requirements.",
        iconKey: "clipboard",
      },
      {
        id: "soc-2",
        title: "SOC 2",
        description:
          "Assist organizations in reviewing security controls and preparing for relevant Trust Services Criteria and audit requirements.",
        iconKey: "shield",
      },
      {
        id: "gdpr",
        title: "GDPR",
        description:
          "Help businesses review technical and organizational security measures relevant to personal data protection requirements.",
        iconKey: "lock",
      },
      {
        id: "owasp",
        title: "OWASP",
        description:
          "Use relevant OWASP guidance to support application security assessments and secure development practices.",
        iconKey: "code",
      },
      {
        id: "nist-csf",
        title: "NIST Cybersecurity Framework",
        description:
          "Support structured security risk management through identification, protection, detection, response and recovery practices.",
        iconKey: "network",
      },
    ],
  },
  faqs: [
    {
      id: "cyber-services-provided",
      question: "What cyber security services does PIRNAV provide?",
      answer:
        "We assist businesses with security assessments, application security, cloud security, infrastructure protection and compliance readiness, depending on their requirements.",
    },
    {
      id: "what-is-vapt",
      question: "What is Vulnerability Assessment and Penetration Testing (VAPT)?",
      answer:
        "Vulnerability assessment identifies security weaknesses in systems and applications. Penetration testing evaluates selected weaknesses through controlled, authorized testing to understand their potential impact.",
    },
    {
      id: "va-vs-pt",
      question: "What is the difference between vulnerability assessment and penetration testing?",
      answer:
        "Vulnerability assessment focuses on identifying and evaluating security weaknesses, while penetration testing helps determine whether those weaknesses can be exploited within an authorized testing scope.",
    },
    {
      id: "assess-existing-web-app",
      question: "Can you assess the security of our existing web application?",
      answer:
        "Yes. We can review your application, authentication mechanisms, access controls, APIs and relevant configurations to identify potential security issues within an agreed scope.",
    },
    {
      id: "cloud-security-services",
      question: "Do you provide cloud security services?",
      answer:
        "We can assess cloud configurations, identity management, access permissions and data protection controls to identify areas that require security improvements.",
    },
    {
      id: "what-is-zero-trust",
      question: "What is Zero-Trust security?",
      answer:
        "Zero-Trust is a security approach that does not automatically trust users or devices based on their location. Access is granted according to identity, permissions and relevant security policies.",
    },
    {
      id: "iso-soc2-readiness",
      question: "Can you help with ISO 27001 and SOC 2 readiness?",
      answer:
        "We can assist with reviewing existing security controls, identifying gaps and preparing technical documentation based on applicable requirements. Formal certification and independent audits are handled by qualified external organizations.",
    },
    {
      id: "testing-impact",
      question: "Will security testing affect our existing business operations?",
      answer:
        "Security assessments are planned around an agreed scope, testing environment and schedule to minimize disruption. Any testing that could affect production systems requires prior approval.",
    },
    {
      id: "assessment-frequency",
      question: "How often should businesses perform security assessments?",
      answer:
        "The frequency depends on business risks, infrastructure changes and compliance requirements. Assessments are generally useful after major application changes and at planned intervals.",
    },
    {
      id: "ongoing-cyber-support",
      question: "Do you provide ongoing cyber security support?",
      answer:
        "Ongoing security reviews, vulnerability remediation assistance and monitoring support can be provided based on the agreed service requirements.",
    },
    {
      id: "assessment-cost",
      question: "How much does a cyber security assessment cost?",
      answer:
        "The cost depends on the number of applications and systems, assessment scope, infrastructure complexity and reporting requirements.",
    },
    {
      id: "prevent-every-attack",
      question: "Can cyber security services prevent every cyber attack?",
      answer:
        "No security solution can guarantee complete protection. Regular assessments, suitable security controls and ongoing improvements can help businesses reduce their exposure to security risks.",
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
      id: "microsoft-solutions",
      title: "Microsoft Solutions",
      description: "Azure cloud, .NET enterprise apps, Microsoft 365 and Power Platform.",
      to: "/services/microsoft-solutions",
      image: {
        src: relatedMicrosoftImg,
        alt: "Enterprise Microsoft cloud and application workspace",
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
    iconKey: "shield",
    heading: "Take the Next Step Towards a More Secure Business",
    description:
      "Whether you need to assess an existing application, strengthen your cloud infrastructure or review your organization's security practices, our team can help you understand your risks and identify suitable next steps.",
    buttonLabel: "Talk to Our Security Team",
    secondaryButtonLabel: "Explore Other Services",
    secondaryButtonTo: "/services",
  },
};
