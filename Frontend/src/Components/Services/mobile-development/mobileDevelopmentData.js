import heroMobileImg from "../../../assets/mobile-development/hero-mobile.jpg";
import overviewMobileImg from "../../../assets/mobile-development/overview-mobile.jpg";
import benefitsMobileImg from "../../../assets/mobile-development/benefits-mobile.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedWebImg from "../../../assets/software-development/related-web.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const MOBILE_SERVICE_CONFIG = {
  serviceName: "Mobile App Development",
  contactSubject: "Mobile App Development",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Mobile App Development", to: null },
    ],
    kicker: "MOBILE APP DEVELOPMENT SERVICES",
    titlePrefix: "Build Powerful",
    titleHighlight: "Mobile Experiences",
    description:
      "We design and develop high-performance, user-friendly mobile applications for Android, iOS, and cross-platform environments. From initial concept to deployment, our mobile solutions are tailored to your business requirements and customer expectations. We focus on intuitive interfaces, reliable performance, seamless integrations, and scalable application architecture. Our approach helps businesses connect with their customers, simplify operations, and deliver engaging mobile experiences.",
    image: {
      src: heroMobileImg,
      alt: "Two modern smartphones showcasing business dashboard and e-commerce mobile applications",
    },
    badges: ["android", "apple", "flutter", "code", "smartphone"],
  },
  overview: {
    heading: "Mobile apps that drive real business results.",
    description:
      "Our mobile app development services help businesses deliver intuitive digital experiences that customers can access anytime and anywhere. We develop native and cross-platform applications based on business objectives, user requirements, and operational needs. Our development approach combines user experience design, application architecture, backend integration, testing, and deployment. We focus on creating secure, responsive, and maintainable applications that work consistently across supported devices. Whether you need a customer-facing mobile application or an internal business solution, we help turn your requirements into practical mobile experiences.",
    image: {
      src: overviewMobileImg,
      alt: "Person interacting with a modern business mobile application in an office workspace",
    },
    pillars: [
      { id: "engagement", label: "Greater User Engagement", iconKey: "smartphone" },
      { id: "scalable", label: "Scalable & Flexible Apps", iconKey: "layers" },
      { id: "secure", label: "Secure & Reliable", iconKey: "shield" },
      { id: "end-to-end", label: "End-to-End Development", iconKey: "rocket" },
    ],
  },
  capabilitiesDescription:
    "A comprehensive range of mobile application development capabilities designed to transform business ideas into functional and engaging mobile solutions.",
  capabilities: [
    {
      id: "native-app",
      title: "Native App Development",
      description:
        "Develop platform-specific applications for Android and iOS with intuitive interfaces, reliable functionality, and access to native device capabilities.",
      iconKey: "smartphone",
    },
    {
      id: "cross-platform",
      title: "Cross-Platform Development",
      description:
        "Build mobile applications using suitable cross-platform technologies to deliver consistent experiences across multiple operating systems while improving development efficiency.",
      iconKey: "layers",
    },
    {
      id: "mobile-ui-ux",
      title: "UI/UX for Mobile Apps",
      description:
        "Design clean, accessible, and user-friendly mobile interfaces that simplify navigation and improve the overall application experience.",
      iconKey: "palette",
    },
    {
      id: "app-integration",
      title: "App Integration & APIs",
      description:
        "Connect mobile applications with backend systems, third-party services, payment platforms, and existing business applications through reliable integrations.",
      iconKey: "plug",
    },
    {
      id: "app-deployment",
      title: "App Deployment & Release",
      description:
        "Assist with production configuration, application release preparation, and submission to supported application distribution platforms.",
      iconKey: "cloudUpload",
    },
    {
      id: "mobile-maintenance",
      title: "Maintenance & Support",
      description:
        "Provide ongoing application updates, issue resolution, performance improvements, compatibility enhancements, and technical support based on project requirements.",
      iconKey: "headphones",
    },
  ],
  processHeading: "Our Mobile App Development Process",
  processSteps: [
    {
      step: "01",
      title: "Discovery & Requirement Analysis",
      description:
        "Understand business objectives, target users, application requirements, and expected functionality.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Planning & Solution Design",
      description:
        "Define the application architecture, user flows, features, platform requirements, and suitable technologies.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Development & Integration",
      description:
        "Develop the application, implement business functionalities, and integrate required APIs and backend systems.",
      iconKey: "code",
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      description:
        "Validate application functionality, usability, performance, compatibility, and security requirements across supported devices.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Deployment & Launch",
      description:
        "Prepare the application for production release and supported app store submission.",
      iconKey: "rocket",
    },
    {
      step: "06",
      title: "Maintenance & Continuous Improvement",
      description:
        "Provide ongoing technical support, application updates, performance improvements, and feature enhancements.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    description:
      "Our mobile application solutions help businesses improve customer accessibility, streamline everyday operations, and establish stronger digital connections. We focus on practical functionality, dependable performance, and flexible application architecture that supports evolving business needs.",
    image: {
      src: benefitsMobileImg,
      alt: "Modern business mobile application displaying operational status and workflow readiness",
    },
    visualBadges: [
      { label: "User Engagement", iconKey: "trending" },
      { label: "Seamless Access", iconKey: "smartphone" },
      { label: "Operational Efficiency", iconKey: "sparkles" },
    ],
    items: [
      "Improved customer engagement",
      "Faster and easier access to business services",
      "Higher operational efficiency",
      "Scalable and flexible mobile solutions",
      "Better brand visibility and customer experience",
      "Data-driven business insights",
    ],
  },
  technologiesDescription:
    "We select suitable mobile technologies based on platform requirements, application complexity, performance expectations, integration needs, and long-term maintainability.",
  // Verified from servicePageData.mobile, servicePageData.microsoft & Dashboard techStack
  technologies: [
    { id: "android-kotlin", name: "Android (Kotlin)", color: "#3ddc84", iconKey: "android" },
    { id: "ios-swift", name: "iOS (Swift)", color: "#1d1d1f", iconKey: "apple" },
    { id: "flutter", name: "Flutter", color: "#02569b", iconKey: "flutter" },
    { id: "react-native", name: "React Native", color: "#00b4d8", iconKey: "react" },
    { id: "firebase", name: "Firebase", color: "#f59e0b", iconKey: "firebase" },
    { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
    { id: "aws", name: "AWS", color: "#ff9900", iconKey: "aws" },
    { id: "azure", name: "Microsoft Azure", color: "#0078d4", iconKey: "azure" },
  ],
  faqs: [
    {
      id: "android-ios",
      question: "Do you develop apps for both Android and iOS?",
      answer:
        "We can evaluate Android, iOS, and cross-platform development approaches based on your business requirements, target audience, and application objectives.",
    },
    {
      id: "app-store",
      question: "Can you help with app store submission?",
      answer:
        "Application release preparation and supported app store submission assistance can be included based on the agreed project scope.",
    },
    {
      id: "mobile-timeline",
      question: "How long does it take to develop a mobile app?",
      answer:
        "Development timelines depend on the application's features, platform requirements, design complexity, integrations, and testing needs.",
    },
    {
      id: "post-launch",
      question: "Do you provide post-launch support and updates?",
      answer:
        "Ongoing maintenance, application updates, issue resolution, and technical assistance can be included based on project requirements.",
    },
    {
      id: "mobile-integration",
      question: "Can you integrate mobile apps with existing business systems?",
      answer:
        "Yes. Integration requirements can be evaluated to connect mobile applications with existing APIs, databases, enterprise applications, and third-party services.",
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
      id: "web-development",
      title: "Web Development",
      description: "Corporate websites, web applications, and e-commerce platforms.",
      to: "/services/web-development",
      image: {
        src: relatedWebImg,
        alt: "Web development service showcasing a modern web interface",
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
    iconKey: "smartphone",
    heading: "Ready to build your mobile app?",
    description:
      "Tell us about your requirements. Let's explore the right mobile application solution for your business.",
  },
};
