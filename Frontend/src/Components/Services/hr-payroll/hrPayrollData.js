import heroWorkspaceImg from "../../../assets/software-development/benefits-dashboard.jpg";
import approachTeamImg from "../../../assets/software-development/overview-team.jpg";
import benefitsTeamImg from "../../../assets/creative-team.jpg";

export const HR_HERO_CONTENT = {
  kicker: "HR & PAYROLL SOLUTIONS",
  heading: "Simplify HR Operations. Empower Your Workforce.",
  paragraphs: [
    "Managing people, attendance, leave requests and payroll cycles becomes increasingly complex as a business grows. Spreadsheets and disconnected tools often lead to manual effort, delays and unnecessary errors.",
    "PIRNAV provides practical HR and payroll solutions designed to organise employee records, automate routine payroll processes and give HR teams clearer visibility across daily workforce operations.",
  ],
  primaryCtaLabel: "Discuss Your HR Requirements",
  secondaryCtaLabel: "Explore Our Solutions",
  image: heroWorkspaceImg,
  imageAlt: "HR and payroll operations team reviewing structured workforce analytics",
};

export const HR_SECTION_NAV = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "showcase", label: "Showcase" },
  { id: "process", label: "Process" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "faqs", label: "FAQs" },
];

export const HR_INTRO_CONTENT = {
  kicker: "OUR APPROACH",
  heading: "Making Workforce Management Simpler",
  paragraphs: [
    "Every organisation has its own structure, policies and reporting needs. Rather than forcing businesses into rigid workflows, we focus on HR and payroll solutions that adapt cleanly to your operational requirements.",
    "Whether you are moving away from manual spreadsheets or standardising workforce operations across multiple teams, our solutions bring employee information, attendance tracking, leave approvals and payroll workflows into one structured environment.",
    "The result is less administrative overhead for HR teams and a smoother everyday experience for employees.",
  ],
  image: approachTeamImg,
  imageAlt: "HR specialists collaborating on structured workforce planning",
};

export const HR_CAPABILITIES = [
  {
    id: "employee-management",
    num: "01",
    iconName: "Users",
    title: "Employee Management",
    description:
      "Maintain structured employee profiles, job roles, reporting lines and key documentation in one central system.",
    highlights: ["Centralised employee directory", "Department & role mapping", "Document & history tracking"],
  },
  {
    id: "payroll-processing",
    num: "02",
    iconName: "Wallet",
    title: "Payroll Processing",
    description:
      "Support salary structures, allowances, deductions and monthly payroll runs with greater consistency and accuracy.",
    highlights: ["Configurable pay components", "Monthly payroll cycle runs", "Structured payslip generation"],
  },
  {
    id: "attendance-management",
    num: "03",
    iconName: "Clock",
    title: "Attendance Management",
    description:
      "Track daily check-ins, shift schedules, working hours and attendance summaries clearly across teams.",
    highlights: ["Daily check-in & shift logs", "Working hour summaries", "Late & overtime visibility"],
  },
  {
    id: "leave-management",
    num: "04",
    iconName: "CalendarCheck",
    title: "Leave Management",
    description:
      "Manage leave policies, employee leave applications, manager approvals and balance tracking without manual follow-ups.",
    highlights: ["Custom leave categories", "Manager approval routing", "Real-time balance visibility"],
  },
  {
    id: "employee-onboarding",
    num: "05",
    iconName: "UserPlus",
    title: "Employee Onboarding",
    description:
      "Create a more organised onboarding journey for new hires with structured checklists, profile setup and policy sharing.",
    highlights: ["New-hire intake checklists", "Profile & document setup", "Policy acknowledgement flow"],
  },
  {
    id: "employee-self-service",
    num: "06",
    iconName: "UserCheck",
    title: "Employee Self-Service",
    description:
      "Give employees a simple portal to view payslips, request leave, check attendance records and update personal details.",
    highlights: ["Downloadable payslips", "Leave & attendance portal", "Self-managed profile updates"],
  },
  {
    id: "hr-reporting-analytics",
    num: "07",
    iconName: "BarChart3",
    title: "HR Reporting & Workforce Analytics",
    description:
      "Generate clear operational reports across headcount, attendance patterns, leave usage and payroll summaries for management review.",
    highlights: ["Headcount & team summaries", "Attendance & leave trends", "Payroll cycle breakdowns"],
  },
];

export const HR_SHOWCASE_TABS = [
  {
    id: "employee-management",
    label: "Employee Management",
    shortLabel: "Employees",
    badge: "Sample Preview — Directory & Roles",
    summary:
      "Keep department assignments, reporting managers, employment status and core profile records organised in one searchable directory.",
    metrics: [
      { label: "Active Staff (Sample)", value: "148" },
      { label: "Departments", value: "7" },
      { label: "Onboarding Queue", value: "4" },
    ],
    rows: [
      { col1: "EMP-101 · Operations Lead", col2: "Operations", col3: "Active", status: "active" },
      { col1: "EMP-104 · Software Engineer", col2: "Engineering", col3: "Active", status: "active" },
      { col1: "EMP-108 · Finance Analyst", col2: "Finance", col3: "Onboarding", status: "pending" },
      { col1: "EMP-112 · Support Specialist", col2: "Client Services", col3: "Active", status: "active" },
    ],
    headers: ["Sample Employee & Role", "Department", "Record Status"],
    note: "Illustrative demonstration view showing structured employee directory records.",
  },
  {
    id: "payroll-management",
    label: "Payroll Management",
    shortLabel: "Payroll",
    badge: "Sample Preview — Monthly Pay Run",
    summary:
      "Review salary components, attendance adjustments, deductions and payslip readiness before finalising each monthly payroll cycle.",
    metrics: [
      { label: "Cycle Status", value: "Ready" },
      { label: "Verified Profiles", value: "148 / 148" },
      { label: "Payslips Queued", value: "148" },
    ],
    rows: [
      { col1: "Base Pay & Allowances", col2: "Configured", col3: "Verified", status: "active" },
      { col1: "Attendance & Leave Sync", col2: "Synced", col3: "Verified", status: "active" },
      { col1: "Deductions & Adjustments", col2: "Reviewed", col3: "Verified", status: "active" },
      { col1: "Monthly Payslip Batch", col2: "Scheduled", col3: "Pending Sign-Off", status: "pending" },
    ],
    headers: ["Payroll Stage", "Sync State", "Approval"],
    note: "Sample workflow preview; salary figures and tax rules are configured per business.",
  },
  {
    id: "attendance-leave",
    label: "Attendance & Leave",
    shortLabel: "Attendance",
    badge: "Sample Preview — Shifts & Leave",
    summary:
      "Monitor daily shift coverage, late arrivals, approved absences and pending leave requests across departments without manual registers.",
    metrics: [
      { label: "Present Today (Sample)", value: "136" },
      { label: "Approved Leave", value: "8" },
      { label: "Pending Requests", value: "4" },
    ],
    rows: [
      { col1: "Engineering — General Shift", col2: "42 / 44 Present", col3: "On Track", status: "active" },
      { col1: "Operations — Morning Shift", col2: "31 / 33 Present", col3: "On Track", status: "active" },
      { col1: "Casual Leave · EMP-109", col2: "2 Days Requested", col3: "Awaiting Manager", status: "pending" },
      { col1: "Client Support — Shift B", col2: "19 / 20 Present", col3: "On Track", status: "active" },
    ],
    headers: ["Team / Request", "Coverage", "Status"],
    note: "Sample shift and leave queue illustrating manager approval visibility.",
  },
  {
    id: "employee-self-service",
    label: "Employee Self-Service",
    shortLabel: "Self-Service",
    badge: "Sample Preview — Employee Portal",
    summary:
      "Empower staff to access monthly payslips, check remaining leave balances, submit requests and keep contact details current.",
    metrics: [
      { label: "Annual Leave Balance", value: "11 Days" },
      { label: "Latest Payslip", value: "Available" },
      { label: "Attendance Month", value: "21 / 22" },
    ],
    rows: [
      { col1: "Monthly Payslip Download", col2: "PDF Statement", col3: "Ready", status: "active" },
      { col1: "Leave Balance Summary", col2: "Casual · Earned", col3: "Updated", status: "active" },
      { col1: "Address & Emergency Contact", col2: "Profile Record", col3: "Verified", status: "active" },
      { col1: "New Leave Application", col2: "1 Day · Next Week", col3: "Submitted", status: "pending" },
    ],
    headers: ["Self-Service Action", "Category", "State"],
    note: "Sample employee portal view reducing routine HR inbox requests.",
  },
  {
    id: "reports-analytics",
    label: "Reports & Analytics",
    shortLabel: "Reports",
    badge: "Sample Preview — Workforce Reports",
    summary:
      "Prepare clean operational summaries covering headcount distribution, attendance consistency, leave utilisation and payroll totals.",
    metrics: [
      { label: "Monthly Attendance Rate", value: "95.4%" },
      { label: "Leave Utilisation", value: "Balanced" },
      { label: "Export Formats", value: "CSV / PDF" },
    ],
    rows: [
      { col1: "Department Headcount Report", col2: "Monthly Snapshot", col3: "Generated", status: "active" },
      { col1: "Attendance Variance Summary", col2: "Weekly Review", col3: "Generated", status: "active" },
      { col1: "Leave Balance & Liability", col2: "Quarterly View", col3: "Generated", status: "active" },
      { col1: "Payroll Cycle Summary", col2: "Finance Export", col3: "Ready", status: "active" },
    ],
    headers: ["Operational Report", "Cadence", "Availability"],
    note: "Illustrative reporting templates tailored to management review needs.",
  },
];

export const HR_PROCESS_STEPS = [
  {
    num: "01",
    title: "Requirement Analysis",
    description:
      "Understand your company size, HR workflows, leave rules, payroll structure and operational challenges.",
  },
  {
    num: "02",
    title: "Workflow & System Design",
    description:
      "Map user roles, approval chains, salary structures and reporting requirements into a clear system plan.",
  },
  {
    num: "03",
    title: "Configuration & Customisation",
    description:
      "Set up employee modules, attendance rules, payroll components and access permissions based on your business needs.",
  },
  {
    num: "04",
    title: "Testing & Data Validation",
    description:
      "Verify payroll calculations, leave balances, attendance logs and user access before moving to live use.",
  },
  {
    num: "05",
    title: "Team Training & Onboarding",
    description:
      "Help HR administrators, managers and employees become comfortable using the platform.",
  },
  {
    num: "06",
    title: "Deployment & Support",
    description:
      "Support smooth rollout into daily operations along with ongoing technical assistance as your organisation grows.",
  },
];

export const HR_BENEFITS_CONTENT = {
  kicker: "BUSINESS VALUE",
  heading: "Less Administration. More Focus on People.",
  description:
    "When routine HR and payroll steps are connected in one place, teams spend less time reconciling spreadsheets and more time supporting employees.",
  image: benefitsTeamImg,
  imageAlt: "Corporate HR and operations team collaborating in a modern workplace",
  benefits: [
    "Reduced manual paperwork and spreadsheet dependency",
    "More consistent and accurate monthly payroll processing",
    "Faster leave and attendance approval workflows",
    "Better visibility across employee records and team attendance",
    "Improved employee transparency through self-service access",
    "Fewer payroll delays and administrative errors",
    "Easier onboarding for new employees",
    "Clearer operational reporting for management",
    "Role-based control over sensitive HR and salary information",
    "Scalable workflows that adapt as workforce size grows",
  ],
};

export const HR_ECOSYSTEM_MODULES = [
  {
    id: "employee-records",
    title: "Employee Records",
    shortDesc: "Centralised profiles, roles & documents",
    detail:
      "Serves as the single source of truth for employee profiles, reporting managers, department assignments and employment history—feeding accurate context to every connected module.",
  },
  {
    id: "attendance-shifts",
    title: "Attendance & Shifts",
    shortDesc: "Daily logs, shift plans & working hours",
    detail:
      "Captures daily attendance records and shift schedules across teams, automatically surfacing working hours and exceptions for manager review and payroll preparation.",
  },
  {
    id: "leave-management",
    title: "Leave Management",
    shortDesc: "Requests, approvals & balance tracking",
    detail:
      "Connects employee leave applications with manager approvals and real-time leave balances so approved time off stays aligned with attendance and payroll runs.",
  },
  {
    id: "payroll-processing",
    title: "Payroll Processing",
    shortDesc: "Salary structures, runs & payslips",
    detail:
      "Brings verified employee records, attendance summaries and approved leave together to support structured monthly payroll calculations and payslip generation.",
  },
  {
    id: "employee-self-service",
    title: "Employee Self-Service",
    shortDesc: "Payslips, requests & profile updates",
    detail:
      "Gives employees direct access to download payslips, apply for leave, review attendance summaries and keep personal details current without back-and-forth emails.",
  },
  {
    id: "reports-analytics",
    title: "Reports & Analytics",
    shortDesc: "Headcount, attendance & payroll views",
    detail:
      "Aggregates operational data from across the HR environment into structured reports for leadership and finance reviews.",
  },
];

export const HR_PRODUCT_SPOTLIGHT = {
  kicker: "OUR HR TECHNOLOGY",
  heading: "Explore PeopleHRSync",
  description:
    "In addition to tailored HR and payroll implementations, PIRNAV has developed PeopleHRSync — a dedicated HRMS SaaS platform built for growing teams that want structured employee management, payroll processing, attendance sync and self-service workflows in one place.",
  productTitle: "PeopleHRSync — Modern HRMS SaaS",
  productId: "peoplehrsync",
  deployedUrl: "https://peoplehrsync.com/",
  features: [
    "Automated Payroll Engine",
    "Biometric Attendance Sync",
    "Employee Self-Service (ESS)",
    "Role-Based Leave Workflows",
  ],
  exploreLabel: "Explore PeopleHRSync",
  demoLabel: "Book a Demo",
};

export const HR_INDUSTRIES = [
  {
    iconName: "Laptop",
    title: "Information Technology",
    description:
      "Manage distributed engineering teams, flexible shift schedules, project-aligned leave approvals and monthly payroll cycles.",
  },
  {
    iconName: "HeartPulse",
    title: "Healthcare",
    description:
      "Organise multi-shift rosters, clinical and support staff attendance tracking and structured HR documentation.",
  },
  {
    iconName: "GraduationCap",
    title: "Education",
    description:
      "Maintain faculty and administrative staff records, academic-year leave policies and consistent payroll runs.",
  },
  {
    iconName: "Factory",
    title: "Manufacturing",
    description:
      "Coordinate shift-based workforce attendance, overtime visibility and streamlined monthly payroll preparation.",
  },
  {
    iconName: "ShoppingBag",
    title: "Retail & E-Commerce",
    description:
      "Standardise store and operations staff scheduling, attendance logs and centralised employee onboarding.",
  },
  {
    iconName: "Briefcase",
    title: "Professional Services",
    description:
      "Keep consultant profiles, leave calendars, reporting lines and payroll workflows clear across growing practice teams.",
  },
];

export const HR_SECURITY_ITEMS = [
  {
    iconName: "ShieldCheck",
    title: "Role-Based Access Control",
    description:
      "Restrict employee profiles, salary structures and administrative controls to authorised HR and management roles.",
  },
  {
    iconName: "Lock",
    title: "Controlled Payroll Visibility",
    description:
      "Separate employee self-service payslip access from organisation-wide payroll processing and approval permissions.",
  },
  {
    iconName: "FileCheck2",
    title: "Structured Approval Workflows",
    description:
      "Route leave requests, profile updates and payroll sign-offs through defined managerial review steps.",
  },
  {
    iconName: "FolderKey",
    title: "Organised Document Handling",
    description:
      "Store onboarding forms and employee records in an organised digital structure rather than scattered email threads.",
  },
  {
    iconName: "History",
    title: "Clear Operational Records",
    description:
      "Maintain consistent logs of attendance summaries, leave balances and payroll cycles for internal review.",
  },
  {
    iconName: "Database",
    title: "Responsible Data Practices",
    description:
      "Design HR environments with clear data boundaries and clean backup practices suited to business operations.",
  },
];

export const HR_WHY_ITEMS = [
  {
    iconName: "Compass",
    title: "Business-Aligned Solutions",
    description:
      "We focus on what your HR team actually needs day to day rather than adding unnecessary complexity.",
  },
  {
    iconName: "Layers",
    title: "Centralised Workforce Management",
    description:
      "Bring employee records, attendance, leave and payroll workflows into one connected system.",
  },
  {
    iconName: "SlidersHorizontal",
    title: "Flexible Implementation",
    description:
      "Suitable for growing businesses seeking ready-to-use HRMS capabilities or customised workforce workflows.",
  },
  {
    iconName: "Headphones",
    title: "Ongoing Technical Support",
    description:
      "We support onboarding, smooth operation and future enhancements as your workforce grows.",
  },
];

export const HR_FAQS = [
  {
    question: "Can PIRNAV customise HR and payroll workflows based on our company policies?",
    answer:
      "Yes. We configure leave types, approval flows, salary components and access permissions based on your business requirements.",
  },
  {
    question: "Is this solution suitable for small and growing businesses?",
    answer:
      "Yes. Growing organisations often benefit the most from moving out of spreadsheets into structured HR and payroll workflows.",
  },
  {
    question: "Can employees view their own payslips and apply for leave?",
    answer:
      "Yes. Employee self-service capabilities allow team members to access payslips, apply for leave and check attendance details easily.",
  },
  {
    question: "Does PIRNAV also offer an HRMS product?",
    answer:
      "Yes. You can explore PIRNAV's PeopleHRSync platform or speak with our team to understand whether our product or a tailored solution best fits your business.",
  },
  {
    question: "How does onboarding and team training work?",
    answer:
      "We guide HR administrators and key users through setup, validation and everyday workflows so your team can adopt the system smoothly.",
  },
  {
    question: "Can attendance and leave data connect with payroll processing?",
    answer:
      "Yes. Organising attendance and leave workflows alongside payroll helps reduce manual calculation steps and delays.",
  },
  {
    question: "Do you provide ongoing support after deployment?",
    answer:
      "Yes. PIRNAV provides ongoing technical support, assistance and improvements as your team and operational needs evolve.",
  },
];

export const HR_CTA_CONTENT = {
  heading: "Build a Smarter HR & Payroll Environment",
  description:
    "Looking to simplify employee records, attendance tracking, leave management or monthly payroll workflows? Speak with our team to discuss the right HR and payroll solution for your business.",
  primaryCtaLabel: "Discuss Your HR Requirements",
  secondaryCtaLabel: "Explore Capabilities",
};
