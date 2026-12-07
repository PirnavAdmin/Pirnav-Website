import heroEcommerceImg from "../../../assets/ecommerce-solutions/hero-ecommerce.jpg";
import introEcommerceImg from "../../../assets/ecommerce-solutions/intro-ecommerce.jpg";
import benefitsEcommerceImg from "../../../assets/ecommerce-solutions/benefits-ecommerce.jpg";
import showcaseStorefrontImg from "../../../assets/web-development/benefits-web.jpg";
import showcaseCatalogueImg from "../../../assets/web-development/hero-web.jpg";
import showcaseOrderImg from "../../../assets/software-development/benefits-dashboard.jpg";
import showcaseMobileImg from "../../../assets/mobile-development/hero-mobile.jpg";

export const EC_SECTION_NAV = [
  { id: "ec-overview", label: "Overview", iconKey: "overview" },
  { id: "ec-capabilities", label: "Capabilities", iconKey: "capabilities" },
  { id: "ec-workflow", label: "Workflow", iconKey: "workflow" },
  { id: "ec-showcase", label: "Showcase", iconKey: "showcase" },
  { id: "ec-benefits", label: "Benefits", iconKey: "benefits" },
  { id: "ec-faqs", label: "FAQs", iconKey: "faqs" },
];

export const EC_HERO_CONTENT = {
  breadcrumb: [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "E-Commerce Solutions", to: null },
  ],
  kicker: "E-COMMERCE SOLUTIONS",
  title: "Building Digital Commerce Experiences That Drive Business Growth",
  paragraphs: [
    "We help businesses establish and strengthen their online presence through reliable, scalable and user-friendly e-commerce solutions. From developing online storefronts to integrating inventory, payment and order management systems, our solutions simplify everyday operations and support seamless shopping experiences.",
    "Our approach focuses on connecting customers, products and business processes through a unified digital commerce platform.",
  ],
  primaryCtaLabel: "Discuss Your E-Commerce Project",
  secondaryCtaLabel: "Explore Our Capabilities",
  image: {
    src: heroEcommerceImg,
    alt: "Online shopping storefront on a laptop and mobile device alongside order and inventory panels",
  },
};

export const EC_INTRO_CONTENT = {
  kicker: "DIGITAL COMMERCE",
  heading: "Connecting Your Business with Customers Online",
  paragraphs: [
    "A successful e-commerce platform requires more than an attractive online storefront. It needs reliable product management, secure transactions, efficient order processing and a shopping experience that works across devices.",
    "At PIRNAV, we bring these elements together to help businesses manage their online operations more effectively. Our solutions are designed around business requirements, customer expectations and operational workflows.",
    "Whether you are launching a new online store or modernising an existing commerce platform, we focus on creating practical solutions that support long-term business growth.",
  ],
  image: {
    src: introEcommerceImg,
    alt: "Digital commerce operations specialist managing product catalogues and order processing",
  },
};

export const EC_CAPABILITIES = [
  {
    id: "online-store",
    title: "Online Store Development",
    description:
      "We develop responsive online stores that help businesses showcase products, manage categories and provide customers with a convenient shopping experience. Our approach focuses on intuitive navigation, product discovery and simplified checkout processes.",
    iconKey: "store",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description:
      "We help businesses manage product availability, stock levels, SKU catalogues and inventory updates through integrated systems. These solutions support better visibility into stock movements and reduce manual inventory management tasks.",
    iconKey: "boxes",
  },
  {
    id: "order-management",
    title: "Order Management",
    description:
      "We design order management workflows that support order placement, processing, fulfilment, shipment tracking and customer updates. Centralised order information helps businesses coordinate their daily operations more efficiently.",
    iconKey: "clipboard",
  },
  {
    id: "payment-gateway",
    title: "Payment Gateway Integration",
    description:
      "We integrate suitable payment gateways to support convenient and secure online transactions. Payment workflows can be configured according to business requirements and supported payment methods.",
    iconKey: "creditCard",
  },
  {
    id: "product-catalogue",
    title: "Product Catalogue Management",
    description:
      "We create structured product management systems that allow businesses to organise product information, categories, pricing, images, variations and promotional offers.",
    iconKey: "tags",
  },
  {
    id: "platform-integration",
    title: "E-Commerce Platform Integration",
    description:
      "We connect commerce platforms with relevant business systems, including inventory, ERP, CRM, accounting and shipping applications, based on project requirements.",
    iconKey: "plug",
  },
];

export const EC_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Product Discovery",
    description:
      "Customers browse product categories and search for relevant products.",
    iconKey: "search",
  },
  {
    step: "02",
    title: "Product Selection",
    description:
      "Customers review product information, pricing and availability.",
    iconKey: "package",
  },
  {
    step: "03",
    title: "Cart & Checkout",
    description:
      "A simplified checkout process supports convenient purchasing.",
    iconKey: "cart",
  },
  {
    step: "04",
    title: "Payment Processing",
    description:
      "Transactions are processed through integrated payment gateways.",
    iconKey: "creditCard",
  },
  {
    step: "05",
    title: "Order Fulfilment",
    description:
      "Orders are coordinated with inventory and delivery workflows.",
    iconKey: "truck",
  },
  {
    step: "06",
    title: "Customer Support",
    description:
      "Customers receive order updates and relevant post-purchase assistance.",
    iconKey: "headphones",
  },
];

export const EC_SHOWCASE_TABS = [
  {
    id: "storefront",
    tabLabel: "Responsive Online Storefront",
    badge: "Illustrative Concept",
    title: "Responsive Online Storefront",
    description:
      "Consistent shopping experiences designed to adapt cleanly across desktop, tablet, and mobile browsers with clear navigation and featured categories.",
    points: [
      "Adaptive layouts across desktop, tablet, and mobile",
      "Clear category hierarchy and intuitive search",
    ],
    image: {
      src: showcaseStorefrontImg,
      alt: "Illustrative responsive online storefront across laptop, tablet, and mobile",
    },
  },
  {
    id: "catalogue",
    tabLabel: "Product Catalogue & Details",
    badge: "Illustrative Concept",
    title: "Product Catalogue & Product Details",
    description:
      "Structured product listings with variant options, clear pricing, availability indicators, and detailed specifications for informed purchasing.",
    points: [
      "Organised categories, SKUs, and product attributes",
      "Clear pricing, variations, and stock visibility",
    ],
    image: {
      src: showcaseCatalogueImg,
      alt: "Illustrative product catalogue and detail page interface on a laptop",
    },
  },
  {
    id: "checkout",
    tabLabel: "Shopping Cart & Checkout",
    badge: "Illustrative Concept",
    title: "Shopping Cart & Checkout",
    description:
      "Streamlined cart review and multi-method checkout flows designed to reduce friction from selection to payment confirmation.",
    points: [
      "Clear order summary and quantity adjustments",
      "Configured payment gateway and address steps",
    ],
    image: {
      src: heroEcommerceImg,
      alt: "Illustrative shopping cart and checkout workflow across desktop and mobile",
    },
  },
  {
    id: "inventory-dash",
    tabLabel: "Inventory Management Dashboard",
    badge: "Illustrative Concept",
    title: "Inventory Management Dashboard",
    description:
      "Centralised stock visibility covering SKU levels, purchase orders, warehouse tracking, and automated low-stock alerts.",
    points: [
      "Real-time stock level and SKU tracking",
      "Synchronised updates with online storefront availability",
    ],
    image: {
      src: introEcommerceImg,
      alt: "Illustrative inventory management dashboard showing stock levels and purchase orders",
    },
  },
  {
    id: "order-dash",
    tabLabel: "Order Management Dashboard",
    badge: "Illustrative Concept",
    title: "Order Management Dashboard",
    description:
      "Unified operational view of incoming orders, fulfilment stages, shipment tracking, and payment reconciliation.",
    points: [
      "End-to-end order lifecycle tracking",
      "Coordinated dispatch and customer status updates",
    ],
    image: {
      src: showcaseOrderImg,
      alt: "Illustrative order management and commerce analytics dashboard",
    },
  },
  {
    id: "mobile-shopping",
    tabLabel: "Mobile Shopping Experience",
    badge: "Illustrative Concept",
    title: "Mobile Shopping Experience",
    description:
      "Touch-friendly product discovery, quick-add actions, and mobile checkout flows built for shoppers on the move.",
    points: [
      "Thumb-friendly browsing and filter controls",
      "Fast mobile cart review and order tracking",
    ],
    image: {
      src: showcaseMobileImg,
      alt: "Illustrative mobile e-commerce shopping application across smartphones",
    },
  },
];

export const EC_BENEFITS_CONTENT = {
  heading: "Supporting Better Commerce Operations",
  image: {
    src: benefitsEcommerceImg,
    alt: "Retail technology team reviewing e-commerce inventory and order fulfillment workflows",
  },
  items: [
    "Improved online shopping experience",
    "Centralised product and inventory management",
    "Simplified order processing",
    "Better visibility into business operations",
    "Convenient payment and checkout workflows",
    "Responsive shopping experiences across devices",
    "Flexible integration with existing business systems",
    "Scalable architecture for future business requirements",
  ],
};

// Verified against existing PIRNAV codebase (servicePageData.js & Dashboard.jsx)
export const EC_TECHNOLOGIES = [
  { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
  { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
  { id: "dotnet", name: ".NET", color: "#512bd4", iconKey: "dotnet" },
  { id: "postgresql", name: "PostgreSQL", color: "#336791", iconKey: "postgresql" },
];

export const EC_FAQS = [
  {
    id: "custom-ecommerce",
    question: "Can you develop a custom e-commerce website?",
    answer:
      "Custom e-commerce platforms can be designed around business requirements, product catalogues, customer journeys and operational workflows.",
  },
  {
    id: "integrate-inventory",
    question: "Can you integrate inventory and order management systems?",
    answer:
      "Inventory and order management systems can be connected to the storefront based on the existing business architecture and integration requirements.",
  },
  {
    id: "payment-gateways",
    question: "Do you support payment gateway integration?",
    answer:
      "Payment gateway integrations can be implemented based on supported providers, business requirements and transaction workflows.",
  },
  {
    id: "mobile-devices",
    question: "Will the online store work on mobile devices?",
    answer:
      "Our design approach considers desktop, tablet and mobile users to provide consistent and accessible shopping experiences.",
  },
  {
    id: "improve-existing",
    question: "Can you improve an existing e-commerce platform?",
    answer:
      "Existing platforms can be evaluated to identify opportunities for improving usability, performance, integrations and operational efficiency.",
  },
];

export const EC_CTA_CONTENT = {
  heading: "Ready to Take Your Business Online?",
  description:
    "Build a digital commerce platform that connects your products, customers and business operations through a seamless online experience.",
  buttonLabel: "Discuss Your E-Commerce Project",
};
