import heroWebImg from "../../../assets/web-development/hero-web.jpg";
import overviewWebImg from "../../../assets/web-development/overview-web.jpg";
import benefitsWebImg from "../../../assets/web-development/benefits-web.jpg";
import relatedSoftwareImg from "../../../assets/software-development/hero-workspace.jpg";
import relatedMobileImg from "../../../assets/software-development/related-mobile.jpg";
import relatedQaImg from "../../../assets/software-development/related-qa.jpg";

export const WEB_SERVICE_CONFIG = {
  serviceName: "Web Development",
  contactSubject: "Web Development",
  hero: {
    breadcrumb: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Web Development", to: null },
    ],
    kicker: "WEB DEVELOPMENT SERVICES",
    titlePrefix: "Build a Web Presence",
    titleHighlight: "That Performs",
    description:
      "We design and develop modern, responsive, secure, and scalable websites and web applications that support business growth. From corporate websites to complex business applications and e-commerce platforms, our solutions are tailored to your organizational requirements. We focus on intuitive user experiences, reliable performance, accessibility, and maintainable architecture. Our web development approach helps businesses establish a strong digital presence and deliver seamless online experiences.",
    image: {
      src: heroWebImg,
      alt: "Modern laptop displaying a responsive corporate website in a navy and teal engineering workspace",
    },
    badges: ["code", "globe", "layout", "cart", "analytics"],
  },
  overview: {
    heading: "Web solutions that grow your business.",
    description:
      "Our web development services help businesses create dependable, modern, and user-friendly digital platforms. We develop corporate websites, business web applications, and e-commerce solutions based on specific organizational needs. Our approach covers requirement analysis, user experience design, frontend development, backend integration, testing, deployment, and ongoing maintenance. We focus on responsive layouts, accessibility, performance, and secure development practices to deliver consistent experiences across devices. Whether you are establishing a new online presence or improving an existing platform, we aim to deliver practical and scalable web solutions.",
    image: {
      src: overviewWebImg,
      alt: "Web developer working with website designs and frontend code across dual monitors",
    },
    pillars: [
      { id: "brand", label: "Stronger Brand Presence", iconKey: "rocket" },
      { id: "scalable", label: "Scalable Web Solutions", iconKey: "layers" },
      { id: "secure", label: "Secure & Reliable", iconKey: "shield" },
      { id: "engagement", label: "Customer Engagement", iconKey: "sparkles" },
    ],
  },
  capabilitiesDescription:
    "Explore our web development capabilities designed to create engaging, functional, and business-focused digital experiences.",
  capabilities: [
    {
      id: "corporate-website",
      title: "Corporate Website Development",
      description:
        "Create professional, responsive, and accessible websites that communicate your brand identity, showcase your services, and establish a strong online presence.",
      iconKey: "monitor",
    },
    {
      id: "web-application",
      title: "Web Application Development",
      description:
        "Develop custom web applications that simplify business processes, centralize information, and provide reliable functionality across supported browsers and devices.",
      iconKey: "layers",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Development",
      description:
        "Build online shopping platforms with product management, shopping carts, order processing, and suitable payment integrations based on business requirements.",
      iconKey: "cart",
    },
    {
      id: "ui-ux-frontend",
      title: "UI/UX & Frontend Development",
      description:
        "Create modern, intuitive, and responsive user interfaces that improve navigation, accessibility, usability, and customer engagement.",
      iconKey: "palette",
    },
    {
      id: "cms-integration",
      title: "CMS Development & Integration",
      description:
        "Develop and integrate suitable content management solutions that allow businesses to manage website content efficiently.",
      iconKey: "settings",
    },
    {
      id: "web-maintenance",
      title: "Website Maintenance & Support",
      description:
        "Provide ongoing website updates, bug fixes, performance improvements, security-related maintenance, and technical assistance based on agreed project requirements.",
      iconKey: "headphones",
    },
  ],
  processHeading: "How we deliver your website",
  processSteps: [
    {
      step: "01",
      title: "Discovery & Requirement Analysis",
      description:
        "Understand business goals, target audience, website requirements, content needs, and expected functionality.",
      iconKey: "search",
    },
    {
      step: "02",
      title: "Planning & Solution Design",
      description:
        "Define website structure, user experience, visual direction, technical architecture, and project scope.",
      iconKey: "clipboard",
    },
    {
      step: "03",
      title: "Development & Implementation",
      description:
        "Develop responsive frontend interfaces, backend functionality, content management features, and required integrations.",
      iconKey: "code",
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      description:
        "Validate website functionality, responsiveness, accessibility, performance, and cross-browser compatibility.",
      iconKey: "qa",
    },
    {
      step: "05",
      title: "Deployment & Launch",
      description:
        "Configure the production environment, prepare the website for release, and complete the deployment process.",
      iconKey: "rocket",
    },
    {
      step: "06",
      title: "Maintenance & Continuous Improvement",
      description:
        "Provide ongoing website support, content-related improvements, technical updates, and performance enhancements.",
      iconKey: "headphones",
    },
  ],
  benefits: {
    description:
      "Our web development solutions help organizations build a professional digital presence, improve customer accessibility, and simplify online business operations. We focus on delivering dependable websites and applications that are easy to use, maintain, and extend as business requirements evolve.",
    image: {
      src: benefitsWebImg,
      alt: "Responsive website displayed across laptop, tablet, and smartphone screens",
    },
    items: [
      "Enhanced brand visibility",
      "Better customer engagement",
      "Improved online accessibility",
      "Scalable and flexible web solutions",
      "Secure and reliable performance",
      "Cost-effective and maintainable architecture",
    ],
  },
  technologiesDescription:
    "We choose appropriate web technologies based on business requirements, application complexity, performance, integration needs, and maintainability.",
  // Verified from servicePageData.web, servicePageData.application & Dashboard techStack
  technologies: [
    { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
    { id: "angular", name: "Angular", color: "#dd0031", iconKey: "angular" },
    { id: "nextjs", name: "Next.js", color: "#111827", iconKey: "nextjs" },
    { id: "javascript", name: "JavaScript", color: "#eab308", iconKey: "javascript" },
    { id: "typescript", name: "TypeScript", color: "#3178c6", iconKey: "typescript" },
    { id: "html5", name: "HTML5", color: "#e34f26", iconKey: "html5" },
    { id: "css3", name: "CSS3", color: "#1572b6", iconKey: "css3" },
    { id: "dotnet", name: "Microsoft .NET", color: "#512bd4", iconKey: "dotnet" },
    { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
    { id: "wordpress", name: "WordPress", color: "#21759b", iconKey: "wordpress" },
  ],
  faqs: [
    {
      id: "custom-websites",
      question: "Do you develop custom websites for businesses?",
      answer:
        "Yes. Websites can be designed and developed around specific business requirements, brand identity, target audiences, and functional objectives.",
    },
    {
      id: "ecommerce-websites",
      question: "Can you build an e-commerce website?",
      answer:
        "E-commerce solutions can be developed with suitable product management, shopping cart, order processing, and payment integration capabilities based on project requirements.",
    },
    {
      id: "mobile-friendly",
      question: "Will my website be mobile-friendly?",
      answer:
        "Responsive design is a core part of our web development approach to ensure a consistent experience across supported desktop, tablet, and mobile devices.",
    },
    {
      id: "redesign-website",
      question: "Can you redesign an existing website?",
      answer:
        "Existing websites can be evaluated and modernized based on usability, performance, visual design, functionality, and business requirements.",
    },
    {
      id: "website-support",
      question: "Do you provide ongoing website support and maintenance?",
      answer:
        "Website updates, technical assistance, issue resolution, and ongoing maintenance can be included based on the agreed project scope.",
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
      id: "mobile-app-development",
      title: "Mobile App Development",
      description: "Android, iOS, and cross-platform mobile applications.",
      to: "/services/mobile-app-development",
      image: {
        src: relatedMobileImg,
        alt: "Mobile application development showcasing a modern smartphone UI",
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
    iconKey: "globe",
    heading: "Ready to build your website?",
    description:
      "Tell us about your requirements. Let's create a web solution that supports your business goals and delivers a better digital experience.",
  },
};
