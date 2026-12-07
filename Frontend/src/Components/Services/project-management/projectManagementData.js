import heroWorkspaceImg from "../../../assets/project-management/hero-pm.jpg";
import approachTeamImg from "../../../assets/software-development/overview-team.jpg";
import benefitsTeamImg from "../../../assets/about-team.jpg";

export const PM_HERO_CONTENT = {
  kicker: "PROJECT MANAGEMENT SERVICES",
  heading: "From Strategic Planning to Successful Delivery.",
  paragraphs: [
    "PIRNAV provides project management services that help businesses plan, coordinate and execute projects through structured processes and clear communication. We support organisations in defining project objectives, managing resources, monitoring progress and coordinating activities across different teams.",
    "Our approach focuses on maintaining visibility throughout the project lifecycle, identifying potential challenges early and keeping project activities aligned with business objectives.",
  ],
  primaryCtaLabel: "Discuss Your Project",
  secondaryCtaLabel: "Explore Our Capabilities",
  image: heroWorkspaceImg,
  imageAlt: "Project management and engineering leads reviewing project schedules and deliverables",
  miniBoardTitle: "Sample Delivery Timeline",
  miniBoardTag: "Illustrative Preview",
  miniBars: [
    { label: "Discovery & Scope", progress: "100%", pct: 100 },
    { label: "Execution Phase", progress: "72%", pct: 72 },
    { label: "QA & Stakeholder Review", progress: "35%", pct: 35 },
  ],
};

export const PM_SECTION_NAV = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "showcase", label: "Showcase" },
  { id: "process", label: "Process" },
  { id: "methodologies", label: "Methodologies" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "faqs", label: "FAQs" },
];

export const PM_INTRO_CONTENT = {
  kicker: "OUR APPROACH",
  heading: "Bringing Structure, Clarity and Control to Every Project",
  paragraphs: [
    "Successful project delivery requires more than completing individual tasks. It requires clear objectives, effective planning, coordinated teams and consistent monitoring throughout the project lifecycle.",
    "PIRNAV helps organisations establish structured project management processes that connect business requirements with day-to-day execution. We work with stakeholders and delivery teams to define priorities, manage dependencies and maintain visibility into project progress.",
    "From initial planning to implementation and project closure, our services support organised execution, informed decision-making and effective communication across teams.",
  ],
  image: approachTeamImg,
  imageAlt: "Project managers discussing plans, timelines and team coordination",
};

export const PM_FEATURED_CAPABILITIES = [
  {
    num: "01",
    iconName: "CalendarRange",
    title: "Project Planning & Scheduling",
    description:
      "Define project objectives, deliverables, timelines, dependencies and milestones. Establish structured project plans that provide teams with a clear understanding of responsibilities and delivery expectations.",
  },
  {
    num: "02",
    iconName: "Users",
    title: "Project Coordination",
    description:
      "Facilitate communication between business stakeholders, development teams, quality assurance teams and other project participants. Maintain alignment across departments and support effective collaboration throughout project execution.",
  },
];

export const PM_CAPABILITIES = [
  {
    num: "03",
    iconName: "Compass",
    title: "Project Execution Support",
    description:
      "Support the implementation of approved project plans by monitoring activities, coordinating resources and addressing operational challenges. Help teams maintain focus on agreed priorities and deliverables.",
  },
  {
    num: "04",
    iconName: "Briefcase",
    title: "Resource Planning & Management",
    description:
      "Identify project resource requirements, allocate responsibilities and monitor workload distribution. Support effective utilisation of available resources based on project needs and team capacity.",
  },
  {
    num: "05",
    iconName: "AlertTriangle",
    title: "Risk & Issue Management",
    description:
      "Identify potential project risks, track operational issues and establish appropriate mitigation plans. Help stakeholders understand challenges early and make informed decisions before they affect project delivery.",
  },
  {
    num: "06",
    iconName: "Kanban",
    title: "Agile & Sprint Management",
    description:
      "Support iterative project delivery through sprint planning, backlog prioritisation, progress reviews and team coordination. Adapt project management practices to the requirements of each engagement.",
  },
  {
    num: "07",
    iconName: "BarChart3",
    title: "Progress Monitoring & Reporting",
    description:
      "Maintain visibility into project status through milestone tracking, progress reports, delivery dashboards and stakeholder updates. Provide structured information to support timely decisions.",
  },
  {
    num: "08",
    iconName: "FileCheck2",
    title: "Project Closure & Handover",
    description:
      "Coordinate final deliverable reviews, documentation, stakeholder approvals and operational handover. Support a structured transition from project execution to ongoing operations.",
  },
];

export const PM_SHOWCASE_TABS = [
  {
    id: "project-planning",
    label: "Project Planning",
    badge: "Sample Gantt Schedule",
    heading: "Project Planning",
    description:
      "Establish clear project timelines and track dependencies to maintain alignment between project activities and delivery objectives.",
    highlights: [
      "Structured project phases with start and target dates",
      "Cross-team dependency mapping and milestone checkpoints",
      "Illustrative demonstration schedule (non-confidential sample data)",
    ],
    type: "gantt",
    items: [
      {
        phase: "Phase 1 — Scope & Architecture Sign-Off",
        dates: "Weeks 1–2",
        left: "0%",
        width: "24%",
        meta: "Milestone M1 · Dependency: Stakeholder Brief",
      },
      {
        phase: "Phase 2 — Core Module Build",
        dates: "Weeks 3–6",
        left: "20%",
        width: "42%",
        meta: "Depends on M1 · Parallel Engineering & UI",
      },
      {
        phase: "Phase 3 — Integration & QA Validation",
        dates: "Weeks 6–8",
        left: "56%",
        width: "26%",
        meta: "Milestone M2 · Dependency: Core Build Complete",
      },
      {
        phase: "Phase 4 — UAT & Operational Handover",
        dates: "Weeks 9–10",
        left: "80%",
        width: "20%",
        meta: "Milestone M3 · Final Sign-Off & Documentation",
      },
    ],
  },
  {
    id: "task-sprint",
    label: "Task & Sprint Management",
    badge: "Sample Kanban & Sprint Board",
    heading: "Task & Sprint Management",
    description:
      "Organise project activities, prioritise tasks and monitor execution through structured task management and sprint workflows.",
    highlights: [
      "Clear visibility across To Do, In Progress, In Review and Completed",
      "Task priorities and role ownership for balanced sprint flow",
      "Illustrative sample sprint board for demonstration",
    ],
    type: "kanban",
    columns: [
      {
        title: "To Do",
        count: 2,
        cards: [
          { name: "Finalize UAT checklist", meta: "High Priority · QA Lead" },
          { name: "Prepare handover runbook", meta: "Medium · Project Coord." },
        ],
      },
      {
        title: "In Progress",
        count: 2,
        cards: [
          { name: "API integration sign-off", meta: "High Priority · Tech Lead" },
          { name: "Weekly stakeholder summary", meta: "Medium · Project Mgr." },
        ],
      },
      {
        title: "In Review",
        count: 1,
        cards: [
          { name: "Milestone 2 test evidence", meta: "High Priority · QA & PM" },
        ],
      },
      {
        title: "Completed",
        count: 2,
        cards: [
          { name: "Sprint 4 backlog grooming", meta: "Done · Product & Dev" },
          { name: "Scope baseline approval", meta: "Done · Stakeholders" },
        ],
      },
    ],
  },
  {
    id: "resource-management",
    label: "Resource Management",
    badge: "Sample Capacity & Allocation",
    heading: "Resource Management",
    description:
      "Coordinate team responsibilities and resource availability to support balanced workloads and organised project execution.",
    highlights: [
      "Department-level allocation and availability overview",
      "Clear assignment of delivery responsibilities",
      "Balanced workload distribution across project phases",
    ],
    type: "table",
    metrics: [
      { label: "Active Teams (Sample)", value: "4" },
      { label: "Planned Capacity", value: "84%" },
      { label: "Unassigned Tasks", value: "0" },
    ],
    rows: [
      { col1: "Engineering Team · Core Delivery", col2: "Backend & APIs · 80%", col3: "Balanced", warn: false },
      { col1: "Quality Assurance · Validation", col2: "Test Cycles · 75%", col3: "Available", warn: false },
      { col1: "UI/UX & Frontend · Interface", col2: "Sprint Reviews · 90%", col3: "Near Cap", warn: true },
      { col1: "Operations & Release · Handover", col2: "Readiness Plan · 60%", col3: "Available", warn: false },
    ],
  },
  {
    id: "risk-issue",
    label: "Risk & Issue Tracking",
    badge: "Sample Risk & Issue Register",
    heading: "Risk & Issue Tracking",
    description:
      "Identify potential challenges, monitor project risks and coordinate appropriate actions to minimise disruptions.",
    highlights: [
      "Centralised risk register with priority and owner tracking",
      "Mitigation actions reviewed in weekly governance check-ins",
      "Clear distinction between open items and resolved issues",
    ],
    type: "table",
    metrics: [
      { label: "Open Risks (Sample)", value: "2" },
      { label: "Active Mitigations", value: "2" },
      { label: "Resolved This Cycle", value: "5" },
    ],
    rows: [
      { col1: "RSK-01 · Third-party API sandbox delay", col2: "High · Tech Lead", col3: "Mitigating", warn: true },
      { col1: "RSK-02 · UAT sign-off window overlap", col2: "Medium · Project Mgr.", col3: "Planned", warn: false },
      { col1: "ISS-04 · Test environment config drift", col2: "Medium · DevOps", col3: "Resolved", warn: false },
      { col1: "RSK-03 · Scope clarification on reporting", col2: "Low · Business Analyst", col3: "Monitored", warn: false },
    ],
  },
  {
    id: "reports-analytics",
    label: "Reports & Analytics",
    badge: "Sample Delivery Health Report",
    heading: "Reports & Analytics",
    description:
      "Maintain clear visibility into project performance and provide stakeholders with structured information for informed decision-making.",
    highlights: [
      "Planned versus actual timeline tracking across milestones",
      "Task completion summaries for weekly stakeholder reviews",
      "Consistent project health indicators without manual spreadsheets",
    ],
    type: "table",
    metrics: [
      { label: "Overall Progress (Sample)", value: "74%" },
      { label: "Milestones Met", value: "3 / 4" },
      { label: "Schedule Health", value: "On Track" },
    ],
    rows: [
      { col1: "Milestone 1 — Scope & Baseline", col2: "Planned Wk 2 · Actual Wk 2", col3: "Completed", warn: false },
      { col1: "Milestone 2 — Core Integration", col2: "Planned Wk 6 · Actual Wk 6", col3: "Completed", warn: false },
      { col1: "Milestone 3 — System QA Review", col2: "Planned Wk 8 · In Progress", col3: "On Track", warn: false },
      { col1: "Milestone 4 — Final Handover", col2: "Planned Wk 10 · Upcoming", col3: "Scheduled", warn: false },
    ],
  },
];

export const PM_PROCESS_STEPS = [
  {
    num: "01",
    iconName: "Flag",
    title: "Project Initiation",
    description:
      "Understand business objectives, stakeholder expectations, project scope and initial requirements. Establish a clear foundation for project planning.",
  },
  {
    num: "02",
    iconName: "CalendarRange",
    title: "Planning & Strategy",
    description:
      "Define deliverables, timelines, resource requirements, responsibilities and potential risks. Develop a structured project execution plan.",
  },
  {
    num: "03",
    iconName: "Users",
    title: "Resource & Team Coordination",
    description:
      "Assign responsibilities, establish communication channels and coordinate the teams involved in project execution.",
  },
  {
    num: "04",
    iconName: "PlayCircle",
    title: "Project Execution",
    description:
      "Support the implementation of planned activities, coordinate deliverables and monitor progress against agreed project objectives.",
  },
  {
    num: "05",
    iconName: "CheckCircle2",
    title: "Monitoring & Quality Review",
    description:
      "Review project progress, track milestones, identify risks and coordinate quality checks. Provide regular status updates to stakeholders.",
  },
  {
    num: "06",
    iconName: "FileCheck2",
    title: "Delivery & Project Closure",
    description:
      "Coordinate final reviews, stakeholder approvals, project documentation and handover activities. Support a structured transition to ongoing operations.",
  },
];

export const PM_METHODOLOGIES = [
  {
    id: "agile",
    title: "Agile Project Management",
    subtitle: "Iterative sprints & continuous feedback",
    description:
      "Support iterative delivery through continuous collaboration, prioritised requirements, sprint planning and regular progress reviews.",
    highlights: [
      "Sprint planning",
      "Backlog management",
      "Iterative delivery",
      "Continuous stakeholder feedback",
    ],
    diagramLabel: "Iterative Sprint Cycle",
    diagramSteps: [
      { title: "01. Backlog Prioritisation", detail: "Align features with immediate business priorities" },
      { title: "02. Sprint Planning", detail: "Commit clear sprint scope & team capacity" },
      { title: "03. Iterative Execution", detail: "Daily check-ins, build & continuous QA" },
      { title: "04. Sprint Review", detail: "Stakeholder feedback & next-cycle refinement" },
    ],
  },
  {
    id: "waterfall",
    title: "Waterfall Project Management",
    subtitle: "Sequential phases & milestone gates",
    description:
      "Support structured project execution through clearly defined phases, documented requirements and sequential delivery milestones.",
    highlights: [
      "Defined project scope",
      "Sequential project phases",
      "Formal milestone reviews",
      "Structured documentation",
    ],
    diagramLabel: "Sequential Phase-Gate Flow",
    diagramSteps: [
      { title: "01. Requirements Baseline", detail: "Documented scope and formal sign-off" },
      { title: "02. System Design", detail: "Architecture & delivery schedule blueprint" },
      { title: "03. Controlled Build & QA", detail: "Sequential execution against phase gates" },
      { title: "04. Formal Handover", detail: "Final acceptance & operational documentation" },
    ],
  },
  {
    id: "hybrid",
    title: "Hybrid Project Management",
    subtitle: "Structured governance + agile execution",
    description:
      "Combine structured planning with flexible execution practices to accommodate evolving requirements while maintaining overall project direction.",
    highlights: [
      "Flexible delivery planning",
      "Defined project milestones",
      "Adaptive execution",
      "Continuous progress monitoring",
    ],
    diagramLabel: "Milestone Governance + Sprint Delivery",
    diagramSteps: [
      { title: "01. Master Milestone Plan", detail: "Fixed executive checkpoints & governance" },
      { title: "02. Adaptive Sprint Cycles", detail: "Flexible team execution within each phase" },
      { title: "03. Change & Risk Control", detail: "Evaluate scope adjustments before impact" },
      { title: "04. Unified Reporting", detail: "Single visibility across milestones & sprints" },
    ],
  },
];

export const PM_ECOSYSTEM_NODES = [
  {
    id: "business-requirements",
    title: "Business Requirements",
    shortDesc: "Scope, priorities & stakeholder goals",
    detail:
      "Clarifies business objectives and acceptance criteria early so every schedule, sprint and deliverable stays anchored to measurable organisational needs.",
    iconName: "Target",
  },
  {
    id: "project-planning",
    title: "Project Planning",
    shortDesc: "Schedules, dependencies & milestones",
    detail:
      "Translates approved scope into structured work breakdown structures, realistic timelines, task dependencies and milestone checkpoints.",
    iconName: "CalendarRange",
  },
  {
    id: "team-coordination",
    title: "Team Coordination",
    shortDesc: "Cross-functional alignment & cadence",
    detail:
      "Connects business stakeholders, engineering, QA and operations teams through regular check-ins and clear communication channels.",
    iconName: "Users",
  },
  {
    id: "resource-management",
    title: "Resource Management",
    shortDesc: "Capacity planning & role ownership",
    detail:
      "Balances team availability and workload distribution across phases so critical activities remain appropriately staffed.",
    iconName: "Briefcase",
  },
  {
    id: "risk-management",
    title: "Risk Management",
    shortDesc: "Early identification & mitigation",
    detail:
      "Maintains a live risk and issue register with clear owners and mitigation steps before operational blockers affect delivery.",
    iconName: "AlertTriangle",
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance",
    shortDesc: "Verification gates & readiness checks",
    detail:
      "Embeds review checkpoints, test validation and stakeholder UAT into the delivery timeline prior to release or handover.",
    iconName: "ShieldCheck",
  },
  {
    id: "progress-reporting",
    title: "Progress Reporting",
    shortDesc: "Milestone status & executive visibility",
    detail:
      "Provides structured status updates, planned-versus-actual tracking and clear health indicators for timely stakeholder decisions.",
    iconName: "BarChart3",
  },
  {
    id: "delivery-handover",
    title: "Delivery & Handover",
    shortDesc: "Documentation, sign-off & transition",
    detail:
      "Coordinates final deliverable reviews, project documentation and operational handover for a smooth transition into ongoing use.",
    iconName: "FileCheck2",
  },
];

export const PM_BENEFITS_CONTENT = {
  kicker: "BUSINESS VALUE",
  heading: "Better Coordination. Clearer Visibility. Stronger Delivery.",
  description:
    "Structured project management helps organisations establish clear priorities, improve communication and maintain visibility into project activities. By bringing planning, coordination and progress monitoring together, businesses can manage project requirements more effectively.",
  image: benefitsTeamImg,
  imageAlt: "Corporate team reviewing project milestones and coordination plans",
  benefits: [
    "Clearly defined project objectives and responsibilities",
    "Improved coordination between teams",
    "Better visibility into project progress",
    "Structured milestone and deadline tracking",
    "Effective resource planning",
    "Early identification of project risks",
    "Consistent stakeholder communication",
    "Improved project documentation",
    "Better alignment with business requirements",
    "Organised project delivery and handover",
  ],
};

export const PM_TOOLS = [
  { name: "Jira", category: "Agile & Issue Tracking" },
  { name: "Microsoft Project", category: "Scheduling & Gantt" },
  { name: "Azure DevOps", category: "Boards & Delivery" },
  { name: "Trello", category: "Visual Task Boards" },
  { name: "Asana", category: "Work Coordination" },
  { name: "Monday.com", category: "Workflow Tracking" },
  { name: "Microsoft Teams", category: "Team Collaboration" },
  { name: "Confluence", category: "Project Documentation" },
  { name: "ClickUp", category: "Task & Sprint Views" },
  { name: "Microsoft Excel", category: "Trackers & Reporting" },
];

export const PM_INDUSTRIES = [
  {
    iconName: "Laptop",
    title: "Information Technology",
    description:
      "Support software development projects, application implementations, technology upgrades and digital initiatives.",
  },
  {
    iconName: "HeartPulse",
    title: "Healthcare",
    description:
      "Coordinate healthcare technology implementations, operational improvement projects and digital system deployments.",
  },
  {
    iconName: "GraduationCap",
    title: "Education",
    description:
      "Support educational platform implementations, institutional technology projects and administrative system improvements.",
  },
  {
    iconName: "ShoppingBag",
    title: "Retail & E-Commerce",
    description:
      "Coordinate digital commerce initiatives, platform implementations and business process improvements.",
  },
  {
    iconName: "Factory",
    title: "Manufacturing",
    description:
      "Support operational improvement projects, system implementations and cross-functional project coordination.",
  },
  {
    iconName: "Briefcase",
    title: "Professional Services",
    description:
      "Coordinate business initiatives, client engagements, internal projects and technology-enabled operational improvements.",
  },
];

export const PM_DELIVERABLES = [
  {
    title: "Project Scope & Objectives",
    description: "Clarifies project boundaries, key goals, assumptions and success criteria.",
  },
  {
    title: "Project Execution Plan",
    description: "Outlines governance, delivery phases, responsibilities and review cadence.",
  },
  {
    title: "Work Breakdown Structure",
    description: "Breaks project deliverables into manageable work packages and tasks.",
  },
  {
    title: "Project Schedule & Milestone Plan",
    description: "Maps target dates, dependencies and key decision checkpoints.",
  },
  {
    title: "Resource Allocation Plan",
    description: "Defines team roles, capacity expectations and department responsibilities.",
  },
  {
    title: "Risk & Issue Register",
    description: "Tracks identified risks, priority levels, owners and mitigation actions.",
  },
  {
    title: "Project Status Reports",
    description: "Summarises completed work, upcoming milestones and blockers for stakeholders.",
  },
  {
    title: "Stakeholder Communication Plan",
    description: "Establishes reporting frequency, meeting cadence and escalation paths.",
  },
  {
    title: "Change Request Documentation",
    description: "Records scope adjustments, timeline impact and formal stakeholder approvals.",
  },
  {
    title: "Project Closure & Handover Documentation",
    description: "Compiles final sign-off records, operational guides and transition notes.",
  },
];

export const PM_WHY_ITEMS = [
  {
    iconName: "CalendarRange",
    title: "Structured Project Planning",
    description:
      "Establish clear objectives, responsibilities, milestones and execution plans aligned with business requirements.",
  },
  {
    iconName: "Users",
    title: "Collaborative Team Coordination",
    description:
      "Support communication and coordination between technical teams, business stakeholders and project participants.",
  },
  {
    iconName: "BarChart3",
    title: "Transparent Progress Reporting",
    description:
      "Maintain visibility into project activities through structured status updates, milestone tracking and risk reporting.",
  },
  {
    iconName: "SlidersHorizontal",
    title: "Flexible Delivery Approach",
    description:
      "Adapt project management practices to project requirements, organisational processes and delivery priorities.",
  },
  {
    iconName: "AlertTriangle",
    title: "Risk-Aware Execution",
    description:
      "Identify potential challenges and coordinate appropriate actions throughout the project lifecycle.",
  },
  {
    iconName: "Layers",
    title: "End-to-End Project Support",
    description:
      "Provide project management assistance from initial planning through execution, delivery and handover based on the agreed engagement scope.",
  },
];

export const PM_FAQS = [
  {
    question: "What project management services does PIRNAV provide?",
    answer:
      "Our core services include project planning, coordination and execution support. Additional activities such as resource planning, risk management and progress reporting can be included based on project requirements.",
  },
  {
    question: "Can PIRNAV support ongoing projects?",
    answer:
      "Existing projects can be reviewed to understand their current status, challenges and requirements. Appropriate project management support can then be planned based on the engagement scope.",
  },
  {
    question: "Do you support Agile project management?",
    answer:
      "Agile practices, including sprint planning, backlog management and iterative delivery, can be considered based on project requirements and available expertise.",
  },
  {
    question: "Can you coordinate with our existing development teams?",
    answer:
      "Project management support can include coordination with internal teams, external vendors and business stakeholders based on agreed responsibilities.",
  },
  {
    question: "How is project progress monitored?",
    answer:
      "Progress can be monitored through milestone tracking, task updates, project dashboards, risk registers and regular stakeholder reporting.",
  },
  {
    question: "Can we use our existing project management tools?",
    answer:
      "Existing tools can be evaluated during project planning to determine their suitability for the required management and reporting workflows.",
  },
  {
    question: "Do you provide project documentation and handover support?",
    answer:
      "Project documentation, final reviews and handover activities can be included as part of the agreed project management engagement.",
  },
  {
    question: "Can project management services be customised?",
    answer:
      "Yes. The engagement scope can be planned according to business objectives, project complexity, team structure and operational requirements.",
  },
];

export const PM_CTA_CONTENT = {
  heading: "Let's Turn Your Project Plans into Progress.",
  description:
    "Bring structure, coordination and visibility to your next project with project management services aligned to your business objectives.",
  primaryCtaLabel: "Discuss Your Project",
  secondaryCtaLabel: "Explore Other Services",
};
