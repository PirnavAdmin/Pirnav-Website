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
    "We build user-friendly online stores and connect product, inventory, payment and order workflows to support convenient shopping and day-to-day operations.",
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
    "An effective online store connects product information, payments and order processing with a convenient shopping experience. PIRNAV shapes commerce solutions around business requirements and customer needs, whether you are launching or improving a store.",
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
      "Build responsive online stores with clear product categories, intuitive discovery and straightforward checkout.",
    iconKey: "store",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description:
      "Organise product availability and stock updates to improve inventory visibility and reduce manual tracking.",
    iconKey: "boxes",
  },
  {
    id: "order-management",
    title: "Order Management",
    description:
      "Coordinate order processing, fulfilment, shipment tracking and customer updates in a clear workflow.",
    iconKey: "clipboard",
  },
  {
    id: "payment-gateway",
    title: "Payment Gateway Integration",
    description:
      "Integrate supported payment gateways around business requirements and preferred payment methods.",
    iconKey: "creditCard",
  },
  {
    id: "product-catalogue",
    title: "Product Catalogue Management",
    description:
      "Organise product details, categories, pricing, images and variations in a structured catalogue.",
    iconKey: "tags",
  },
  {
    id: "platform-integration",
    title: "E-Commerce Platform Integration",
    description:
      "Connect commerce platforms with relevant inventory, ERP, CRM, accounting or shipping systems as required.",
    iconKey: "plug",
  },
];

export const EC_WORKFLOW_STEPS = [
  {
    step: "01",
      title: "Discover & Select",
      description: "Customers browse categories and review product details and availability.",
    iconKey: "search",
  },
  {
    step: "02",
      title: "Cart & Checkout",
      description: "A clear checkout supports convenient purchasing.",
    iconKey: "cart",
  },
  {
      step: "03",
    title: "Payment Processing",
    description:
      "Process transactions through supported payment integrations.",
    iconKey: "creditCard",
  },
  {
      step: "04",
    title: "Order Fulfilment",
    description:
      "Coordinate orders with inventory and delivery workflows.",
    iconKey: "truck",
  },
  {
      step: "05",
      title: "Order Updates",
      description: "Share order status and relevant post-purchase information.",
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
    "Convenient online shopping experience",
    "Organised product and inventory information",
    "Simplified order processing",
    "Flexible payment and checkout workflows",
    "Responsive shopping across devices",
    "Connections to relevant business systems",
  ],
};

export const EC_TECHNOLOGIES = [
  { id: "react", name: "React", color: "#00b4d8", iconKey: "react" },
  { id: "nodejs", name: "Node.js", color: "#539e43", iconKey: "nodejs" },
  { id: "dotnet", name: ".NET", color: "#512bd4", iconKey: "dotnet" },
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
