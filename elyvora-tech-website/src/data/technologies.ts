export type TechItem = {
  name: string;
  slug: string;
  description: string;
  overview: string;
  howWeUse: string;
  howWeDeliver: string[];
  useCases: string[];
  relatedServices: string[];
  features: string[];
  level: number;
};

export type TechCategory = { title: string; icon: string; blurb: string; items: TechItem[] };

const categoryMeta: Omit<TechCategory, "items">[] = [
  { title: "Frontend and Web", icon: "Layout", blurb: "Fast, accessible interfaces and websites that look sharp on every screen.", },
  { title: "Mobile Apps", icon: "Smartphone", blurb: "Native quality mobile experiences for Android and iOS from a shared codebase.", },
  { title: "Backend and APIs", icon: "Server", blurb: "Secure servers, APIs and business logic that power your product.", },
  { title: "Database", icon: "Database", blurb: "Reliable data layers that keep information organised, safe and fast to query.", },
  { title: "Cloud and DevOps", icon: "Cloud", blurb: "Hosting, deployment and infrastructure that stays stable as you grow.", },
  { title: "AI and Automation", icon: "Bot", blurb: "Practical AI features and automations that save real time in daily work.", },
  { title: "Design and Branding", icon: "Palette", blurb: "Design tools for interfaces, graphics and complete brand identities.", },
  { title: "Video and Content", icon: "Clapperboard", blurb: "Editing and channel tools for polished video and consistent content.", },
  { title: "Marketing and SEO", icon: "Megaphone", blurb: "Tools to get found on search, run ads and measure what works.", },
  { title: "E-commerce", icon: "ShoppingBag", blurb: "Store platforms and checkout tools that turn visitors into customers.", },
  { title: "Security", icon: "ShieldCheck", blurb: "Security tools and practices that protect your site, data and users.", },
  { title: "Data and Analytics", icon: "BarChart3", blurb: "Reporting tools that turn raw numbers into clear decisions.", },
];

// Technologies ElyvoraTech works with across every service. This is the
// fallback catalogue shown when the API is unreachable; the admin panel
// holds the same records and can edit, hide or extend them. No
// proficiency percentage is claimed, so level stays 0 and the badge
// and bar stay hidden until an admin enters a real figure.
const catalogue: Record<string, TechItem[]> = {
  "Frontend and Web": [
    {
      "name": "React",
      "slug": "react",
      "description": "Component based library for fast, interactive web interfaces.",
      "overview": "React is a JavaScript library for building user interfaces from small reusable components. Each component manages its own piece of the screen, so large interfaces stay organised and update only where data changes.",
      "howWeUse": "We build dashboards, portals and product interfaces in React, with reusable components, clean state handling and responsive layouts that match your brand on mobile, tablet and desktop.",
      "howWeDeliver": [
        "We confirm goals, pages and brand direction with you",
        "We design the interface and share it for your review",
        "We build responsive pages and connect real content",
        "We test speed, forms and mobile layouts before launch",
        "We hand over with guidance for future updates"
      ],
      "useCases": [
        "Business dashboards and admin panels",
        "Customer portals and booking flows",
        "Interactive product and pricing pages"
      ],
      "relatedServices": [
        "Web Development",
        "Custom Software Development",
        "E-commerce Development",
        "Maintenance and Support"
      ],
      "features": [
        "Reusable components",
        "Fast partial page updates",
        "Large ecosystem of libraries",
        "Works with TypeScript"
      ],
      "level": 0
    },
    {
      "name": "Next.js",
      "slug": "next-js",
      "description": "React framework for fast websites with strong search visibility.",
      "overview": "Next.js builds on React with server rendering, routing and image optimisation built in. Pages can be prepared on the server, so visitors and search engines see real content quickly.",
      "howWeUse": "We use Next.js for company websites, landing pages and stores where loading speed and Google visibility matter, with clean URLs, metadata and sitemaps set up from the start.",
      "howWeDeliver": [
        "We confirm goals, pages and brand direction with you",
        "We design the interface and share it for your review",
        "We build responsive pages and connect real content",
        "We test speed, forms and mobile layouts before launch",
        "We hand over with guidance for future updates"
      ],
      "useCases": [
        "Company and service websites",
        "SEO focused landing pages",
        "Online stores and catalogues"
      ],
      "relatedServices": [
        "Web Development",
        "SEO",
        "E-commerce Development"
      ],
      "features": [
        "Server side rendering",
        "Built in routing and metadata",
        "Image optimisation",
        "API routes in one project"
      ],
      "level": 0
    },
    {
      "name": "TypeScript",
      "slug": "typescript",
      "description": "Typed JavaScript that catches errors before your users see them.",
      "overview": "TypeScript adds clear data types to JavaScript. Mistakes such as a missing field or a wrong value type are flagged while writing code instead of after launch.",
      "howWeUse": "We write new web and app code in TypeScript so projects stay safer to change, easier for a team to read and simpler to maintain over time.",
      "howWeDeliver": [
        "We confirm goals, pages and brand direction with you",
        "We design the interface and share it for your review",
        "We build responsive pages and connect real content",
        "We test speed, forms and mobile layouts before launch",
        "We hand over with guidance for future updates"
      ],
      "useCases": [
        "Large web applications",
        "Shared code between web and mobile",
        "Long lived business software"
      ],
      "relatedServices": [
        "Web Development",
        "App Development",
        "Custom Software Development"
      ],
      "features": [
        "Early error detection",
        "Clear data contracts",
        "Better editor assistance",
        "Safer refactoring"
      ],
      "level": 0
    },
    {
      "name": "Tailwind CSS",
      "slug": "tailwind-css",
      "description": "Utility first styling for consistent, responsive design systems.",
      "overview": "Tailwind CSS styles interfaces with small utility classes directly in the markup. Spacing, colour and typography stay consistent because they come from one shared design scale.",
      "howWeUse": "We use Tailwind to build pixel consistent layouts quickly, with your brand colours and spacing defined once and reused across every page and component.",
      "howWeDeliver": [
        "We confirm goals, pages and brand direction with you",
        "We design the interface and share it for your review",
        "We build responsive pages and connect real content",
        "We test speed, forms and mobile layouts before launch",
        "We hand over with guidance for future updates"
      ],
      "useCases": [
        "Design systems and component libraries",
        "Responsive marketing pages",
        "Admin panel interfaces"
      ],
      "relatedServices": [
        "Web Development",
        "UI/UX Design",
        "Custom Software Development"
      ],
      "features": [
        "Consistent spacing and colour scale",
        "Responsive utilities",
        "Small production CSS",
        "Dark mode support"
      ],
      "level": 0
    },
    {
      "name": "WordPress",
      "slug": "wordpress",
      "description": "Flexible content platform your team can update without code.",
      "overview": "WordPress is the most widely used content management system. It lets non technical teams edit pages, publish articles and manage media through a simple admin panel.",
      "howWeUse": "We build and customise WordPress sites with clean themes, speed optimisation, security hardening and training so your team can update content with confidence.",
      "howWeDeliver": [
        "We confirm goals, pages and brand direction with you",
        "We design the interface and share it for your review",
        "We build responsive pages and connect real content",
        "We test speed, forms and mobile layouts before launch",
        "We hand over with guidance for future updates"
      ],
      "useCases": [
        "Company websites and blogs",
        "Service and portfolio sites",
        "Content led marketing sites"
      ],
      "relatedServices": [
        "Web Development",
        "SEO",
        "Maintenance and Support",
        "E-commerce Development"
      ],
      "features": [
        "Easy content editing",
        "Huge plugin ecosystem",
        "SEO friendly structure",
        "Roles for your whole team"
      ],
      "level": 0
    }
  ],
  "Mobile Apps": [
    {
      "name": "Flutter",
      "slug": "flutter",
      "description": "One codebase for beautiful Android and iOS apps.",
      "overview": "Flutter is Google's toolkit for building mobile apps from a single codebase. It draws its own interface, so the app looks and feels consistent on Android and iOS.",
      "howWeUse": "We build cross platform apps in Flutter with native performance, offline friendly data handling and store ready builds for both platforms from one project.",
      "howWeDeliver": [
        "We define the core user journeys and must have features",
        "We design screens and share a clickable flow for review",
        "We build the app and connect accounts and data",
        "We test on real Android and iOS devices",
        "We prepare store listings and support the release"
      ],
      "useCases": [
        "Customer facing mobile apps",
        "Booking and ordering apps",
        "Internal team tools"
      ],
      "relatedServices": [
        "App Development",
        "Custom Software Development"
      ],
      "features": [
        "Single codebase for two stores",
        "Native performance",
        "Rich custom interfaces",
        "Fast development cycles"
      ],
      "level": 0
    },
    {
      "name": "React Native",
      "slug": "react-native",
      "description": "Mobile apps built with React and shared web skills.",
      "overview": "React Native lets developers build real mobile apps using React. Interface pieces map to native platform components, and much logic can be shared with a web product.",
      "howWeUse": "We choose React Native when a client already has a React web app, so the team shares skills, design patterns and business logic across web and mobile.",
      "howWeDeliver": [
        "We define the core user journeys and must have features",
        "We design screens and share a clickable flow for review",
        "We build the app and connect accounts and data",
        "We test on real Android and iOS devices",
        "We prepare store listings and support the release"
      ],
      "useCases": [
        "Companion apps for web products",
        "Marketplace and social apps",
        "Rapid mobile prototypes"
      ],
      "relatedServices": [
        "App Development"
      ],
      "features": [
        "Native interface components",
        "Shared logic with React web",
        "Over the air updates",
        "Large community support"
      ],
      "level": 0
    },
    {
      "name": "Firebase",
      "slug": "firebase",
      "description": "Google backend services for auth, data and notifications.",
      "overview": "Firebase provides ready backend building blocks such as user sign in, a realtime database, file storage, push notifications and analytics, without running your own server.",
      "howWeUse": "We use Firebase to launch apps quickly with secure sign in, realtime updates and push notifications, then add custom server logic only where the product truly needs it.",
      "howWeDeliver": [
        "We define the core user journeys and must have features",
        "We design screens and share a clickable flow for review",
        "We build the app and connect accounts and data",
        "We test on real Android and iOS devices",
        "We prepare store listings and support the release"
      ],
      "useCases": [
        "Apps with user accounts",
        "Realtime chat and tracking",
        "Push notification campaigns"
      ],
      "relatedServices": [
        "App Development",
        "AI and Automation",
        "Custom Software Development"
      ],
      "features": [
        "Authentication and user management",
        "Realtime database and storage",
        "Push notifications",
        "Crash and usage analytics"
      ],
      "level": 0
    },
    {
      "name": "Supabase",
      "slug": "supabase",
      "description": "Open source backend with a real PostgreSQL database.",
      "overview": "Supabase gives a project a PostgreSQL database, authentication, storage and instant APIs. It keeps the power of SQL while removing much backend setup work.",
      "howWeUse": "We use Supabase for apps and dashboards that need structured data, row level security rules and realtime updates with a clean admin view of every table.",
      "howWeDeliver": [
        "We define the core user journeys and must have features",
        "We design screens and share a clickable flow for review",
        "We build the app and connect accounts and data",
        "We test on real Android and iOS devices",
        "We prepare store listings and support the release"
      ],
      "useCases": [
        "Event and booking platforms",
        "Dashboards with user roles",
        "Apps needing SQL reporting"
      ],
      "relatedServices": [
        "App Development",
        "Custom Software Development",
        "Data Analytics"
      ],
      "features": [
        "PostgreSQL database included",
        "Row level security",
        "Instant REST and realtime APIs",
        "File storage and auth"
      ],
      "level": 0
    }
  ],
  "Backend and APIs": [
    {
      "name": "Node.js",
      "slug": "node-js",
      "description": "Fast JavaScript runtime for APIs and server logic.",
      "overview": "Node.js runs JavaScript on the server. Its event driven design handles many simultaneous connections well, which suits APIs, realtime features and integrations.",
      "howWeUse": "We build REST APIs, payment flows, admin backends and automation services in Node.js, with validation, logging and clear error handling on every endpoint.",
      "howWeDeliver": [
        "We map your data, users and business rules",
        "We design endpoints with validation and security",
        "We build and document the service",
        "We test error cases, permissions and load behaviour",
        "We deploy with logging, backups and monitoring"
      ],
      "useCases": [
        "REST APIs for web and mobile",
        "Payment and booking backends",
        "Realtime and notification services"
      ],
      "relatedServices": [
        "Web Development",
        "AI and Automation",
        "E-commerce Development",
        "Custom Software Development",
        "Maintenance and Support"
      ],
      "features": [
        "High concurrency handling",
        "One language across the stack",
        "Huge package ecosystem",
        "Great for integrations"
      ],
      "level": 0
    },
    {
      "name": "Python",
      "slug": "python",
      "description": "Versatile language for automation, data and AI work.",
      "overview": "Python is a readable, widely used language with strong libraries for data processing, automation, web backends and machine learning tasks.",
      "howWeUse": "We use Python for data pipelines, report generation, AI integrations and background jobs that clean, move or analyse information on a schedule.",
      "howWeDeliver": [
        "We map your data, users and business rules",
        "We design endpoints with validation and security",
        "We build and document the service",
        "We test error cases, permissions and load behaviour",
        "We deploy with logging, backups and monitoring"
      ],
      "useCases": [
        "Data cleaning and reporting jobs",
        "AI feature backends",
        "Scheduled automation scripts"
      ],
      "relatedServices": [
        "AI and Automation",
        "Data Analytics",
        "Custom Software Development"
      ],
      "features": [
        "Rich data and AI libraries",
        "Readable maintainable code",
        "Fast prototyping",
        "Strong automation tooling"
      ],
      "level": 0
    },
    {
      "name": "REST APIs",
      "slug": "rest-apis",
      "description": "Clear contracts that connect apps, websites and services.",
      "overview": "A REST API is a standard way for software systems to exchange data over the web. Each endpoint has a clear purpose, predictable responses and proper status codes.",
      "howWeUse": "We design and document REST APIs with authentication, input validation and consistent responses, so your app, website and partner tools all speak the same language.",
      "howWeDeliver": [
        "We map your data, users and business rules",
        "We design endpoints with validation and security",
        "We build and document the service",
        "We test error cases, permissions and load behaviour",
        "We deploy with logging, backups and monitoring"
      ],
      "useCases": [
        "Mobile app backends",
        "Third party integrations",
        "Partner and public APIs"
      ],
      "relatedServices": [
        "App Development",
        "Web Development",
        "AI and Automation",
        "Custom Software Development"
      ],
      "features": [
        "Predictable resource design",
        "Token based authentication",
        "Clear error responses",
        "Easy to document and test"
      ],
      "level": 0
    }
  ],
  "Database": [
    {
      "name": "MySQL",
      "slug": "mysql",
      "description": "Proven relational database for business applications.",
      "overview": "MySQL stores data in structured tables with relationships between them. It is battle tested for websites, stores and business systems of many sizes.",
      "howWeUse": "We design MySQL schemas with proper keys and indexes, safe migrations and backups, so records stay consistent and queries stay fast as data grows.",
      "howWeDeliver": [
        "We study your records and reporting needs",
        "We design tables, keys and relationships",
        "We build indexes and safe migration steps",
        "We test queries with realistic data volumes",
        "We set backups and document the structure"
      ],
      "useCases": [
        "Business management systems",
        "Online stores and orders",
        "Content and user databases"
      ],
      "relatedServices": [
        "Web Development",
        "E-commerce Development",
        "Custom Software Development",
        "Maintenance and Support"
      ],
      "features": [
        "Reliable transactions",
        "Fast indexed queries",
        "Wide hosting support",
        "Mature backup tooling"
      ],
      "level": 0
    },
    {
      "name": "PostgreSQL",
      "slug": "postgresql",
      "description": "Advanced open source database for complex data needs.",
      "overview": "PostgreSQL is a powerful relational database with strong data integrity, advanced querying, JSON support and excellent handling of complex reporting needs.",
      "howWeUse": "We choose PostgreSQL for systems with rich relationships, reporting or geospatial data, and design schemas that stay correct under heavy use.",
      "howWeDeliver": [
        "We study your records and reporting needs",
        "We design tables, keys and relationships",
        "We build indexes and safe migration steps",
        "We test queries with realistic data volumes",
        "We set backups and document the structure"
      ],
      "useCases": [
        "Reporting heavy platforms",
        "Financial and inventory systems",
        "Apps with complex relationships"
      ],
      "relatedServices": [
        "Custom Software Development",
        "Data Analytics",
        "App Development"
      ],
      "features": [
        "Strong data integrity",
        "Advanced SQL and JSON",
        "Excellent indexing options",
        "Scales to large datasets"
      ],
      "level": 0
    },
    {
      "name": "SQL",
      "slug": "sql",
      "description": "The language for asking precise questions of your data.",
      "overview": "SQL is the standard language for storing, filtering, joining and summarising data in relational databases. Well written SQL turns raw tables into answers.",
      "howWeUse": "We write and optimise SQL for dashboards, exports and reports, checking query plans so heavy reports do not slow down your live system.",
      "howWeDeliver": [
        "We study your records and reporting needs",
        "We design tables, keys and relationships",
        "We build indexes and safe migration steps",
        "We test queries with realistic data volumes",
        "We set backups and document the structure"
      ],
      "useCases": [
        "Management reports",
        "Sales and stock summaries",
        "Data exports for finance"
      ],
      "relatedServices": [
        "Data Analytics",
        "Custom Software Development"
      ],
      "features": [
        "Precise filtering and joins",
        "Aggregations and summaries",
        "Works across databases",
        "Optimisable query plans"
      ],
      "level": 0
    }
  ],
  "Cloud and DevOps": [
    {
      "name": "AWS",
      "slug": "aws",
      "description": "Amazon cloud for hosting, storage and scaling.",
      "overview": "Amazon Web Services offers computing, storage, databases and networking on demand. You pay for what you use and can scale capacity up or down quickly.",
      "howWeUse": "We deploy websites and APIs on AWS with sensible sizing, automated backups, HTTPS and monitoring, and we document the setup so you are never locked out of your own account.",
      "howWeDeliver": [
        "We review your current setup and traffic needs",
        "We choose right sized services for your budget",
        "We configure hosting, HTTPS and backups",
        "We test deployment and rollback steps",
        "We add monitoring and cost alerts before handover"
      ],
      "useCases": [
        "Production web hosting",
        "File and media storage",
        "Scalable API infrastructure"
      ],
      "relatedServices": [
        "Cloud Services",
        "Custom Software Development",
        "Maintenance and Support"
      ],
      "features": [
        "Flexible compute options",
        "Managed databases and storage",
        "Global regions",
        "Detailed cost controls"
      ],
      "level": 0
    },
    {
      "name": "Google Cloud",
      "slug": "google-cloud",
      "description": "Google cloud platform with strong data and AI services.",
      "overview": "Google Cloud Platform provides hosting, storage, analytics and AI services on the same infrastructure that powers Google products.",
      "howWeUse": "We use Google Cloud for app hosting, data warehousing and AI features, choosing managed services that reduce maintenance while keeping costs predictable.",
      "howWeDeliver": [
        "We review your current setup and traffic needs",
        "We choose right sized services for your budget",
        "We configure hosting, HTTPS and backups",
        "We test deployment and rollback steps",
        "We add monitoring and cost alerts before handover"
      ],
      "useCases": [
        "App and API hosting",
        "Analytics warehouses",
        "AI powered features"
      ],
      "relatedServices": [
        "Cloud Services",
        "AI and Automation",
        "Data Analytics"
      ],
      "features": [
        "Managed containers and functions",
        "BigQuery analytics",
        "AI and ML services",
        "Global network"
      ],
      "level": 0
    },
    {
      "name": "Microsoft Azure",
      "slug": "microsoft-azure",
      "description": "Microsoft cloud suited to business and enterprise systems.",
      "overview": "Microsoft Azure is a cloud platform with strong support for Windows workloads, business identity and hybrid setups that connect office systems with the cloud.",
      "howWeUse": "We deploy business applications on Azure where Microsoft tools are already in use, with identity integration, backups and cost alerts configured from day one.",
      "howWeDeliver": [
        "We review your current setup and traffic needs",
        "We choose right sized services for your budget",
        "We configure hosting, HTTPS and backups",
        "We test deployment and rollback steps",
        "We add monitoring and cost alerts before handover"
      ],
      "useCases": [
        "Business application hosting",
        "Hybrid office and cloud setups",
        "Enterprise integrations"
      ],
      "relatedServices": [
        "Cloud Services",
        "Custom Software Development"
      ],
      "features": [
        "Microsoft identity integration",
        "Hybrid cloud options",
        "Managed SQL services",
        "Enterprise compliance tools"
      ],
      "level": 0
    },
    {
      "name": "Docker",
      "slug": "docker",
      "description": "Containers that run the same everywhere, every time.",
      "overview": "Docker packages an application with everything it needs into a container. The same container runs identically on a laptop, a test server and production.",
      "howWeUse": "We containerise projects so deployments are repeatable, rollbacks are simple and new team members can run the full system with one command.",
      "howWeDeliver": [
        "We review your current setup and traffic needs",
        "We choose right sized services for your budget",
        "We configure hosting, HTTPS and backups",
        "We test deployment and rollback steps",
        "We add monitoring and cost alerts before handover"
      ],
      "useCases": [
        "Repeatable deployments",
        "Local development environments",
        "Microservice setups"
      ],
      "relatedServices": [
        "Cloud Services",
        "Custom Software Development",
        "Maintenance and Support"
      ],
      "features": [
        "Consistent environments",
        "Fast rollbacks",
        "Isolated services",
        "Works on any cloud"
      ],
      "level": 0
    },
    {
      "name": "Linux",
      "slug": "linux",
      "description": "Stable open source operating system for servers.",
      "overview": "Linux powers most of the world's servers. It is stable, secure when maintained and efficient with modest hardware, which keeps hosting costs sensible.",
      "howWeUse": "We set up and maintain Linux servers with user permissions, firewall rules, automatic security updates, monitoring and tested backups.",
      "howWeDeliver": [
        "We review your current setup and traffic needs",
        "We choose right sized services for your budget",
        "We configure hosting, HTTPS and backups",
        "We test deployment and rollback steps",
        "We add monitoring and cost alerts before handover"
      ],
      "useCases": [
        "Web and API servers",
        "Database hosting",
        "Automation and cron jobs"
      ],
      "relatedServices": [
        "Cloud Services",
        "Cybersecurity",
        "Maintenance and Support"
      ],
      "features": [
        "Stability and uptime",
        "Fine grained permissions",
        "Low resource use",
        "Huge community support"
      ],
      "level": 0
    }
  ],
  "AI and Automation": [
    {
      "name": "OpenAI API",
      "slug": "openai-api",
      "description": "AI models for chat, writing, summarising and analysis.",
      "overview": "The OpenAI API gives applications access to advanced language and vision models. It can answer questions, draft text, summarise documents and extract structured data.",
      "howWeUse": "We integrate AI features with guardrails: clear prompts, content checks, usage limits and human review where accuracy matters, so the feature helps without surprising you.",
      "howWeDeliver": [
        "We find the repetitive task worth automating",
        "We prototype with your real examples",
        "We add checks, limits and human review points",
        "We test accuracy and failure cases together",
        "We launch with usage reporting you can follow"
      ],
      "useCases": [
        "Support chat assistants",
        "Document summarising",
        "Content drafting tools"
      ],
      "relatedServices": [
        "AI and Automation",
        "Custom Software Development",
        "YouTube Automation"
      ],
      "features": [
        "Chat and reasoning models",
        "Structured data extraction",
        "Image understanding",
        "Usage controls and logging"
      ],
      "level": 0
    },
    {
      "name": "Zapier",
      "slug": "zapier",
      "description": "Connect your apps and automate repetitive handovers.",
      "overview": "Zapier links thousands of web apps so an event in one tool triggers actions in another, such as adding a lead to a sheet and sending a welcome email.",
      "howWeUse": "We map your manual handovers, then build and test automations with error alerts, so routine work happens by itself and failures are noticed quickly.",
      "howWeDeliver": [
        "We find the repetitive task worth automating",
        "We prototype with your real examples",
        "We add checks, limits and human review points",
        "We test accuracy and failure cases together",
        "We launch with usage reporting you can follow"
      ],
      "useCases": [
        "Lead capture to CRM flows",
        "Invoice and email handovers",
        "Social posting schedules"
      ],
      "relatedServices": [
        "AI and Automation",
        "Digital Marketing",
        "Custom Software Development"
      ],
      "features": [
        "Thousands of app connectors",
        "No code workflow builder",
        "Error notifications",
        "Filters and multi step paths"
      ],
      "level": 0
    }
  ],
  "Design and Branding": [
    {
      "name": "Figma",
      "slug": "figma",
      "description": "Collaborative design tool for interfaces and prototypes.",
      "overview": "Figma is a browser based design tool where teams design screens, build prototypes and share feedback in one live file. Developers inspect exact spacing and colours from the same file.",
      "howWeUse": "We design wireframes and full interfaces in Figma, with reusable components and clickable prototypes you can review before any code is written.",
      "howWeDeliver": [
        "We discuss your audience, style and references",
        "We explore directions and share early concepts",
        "We refine the chosen direction with your feedback",
        "We prepare final files for web, print and social",
        "We document colours, fonts and usage rules"
      ],
      "useCases": [
        "Website and app interface design",
        "Clickable prototypes for approval",
        "Design systems for teams"
      ],
      "relatedServices": [
        "UI/UX Design",
        "Graphic Designing",
        "Branding",
        "Web Development"
      ],
      "features": [
        "Live collaboration and comments",
        "Reusable components",
        "Developer handoff specs",
        "Prototype interactions"
      ],
      "level": 0
    },
    {
      "name": "Adobe XD",
      "slug": "adobe-xd",
      "description": "Interface design and prototyping from Adobe.",
      "overview": "Adobe XD is a vector design tool for websites and apps, with artboards, repeat grids and prototype links that sit naturally beside other Adobe tools.",
      "howWeUse": "We use XD when a client's brand assets already live in Adobe tools, keeping design files consistent with their existing print and media work.",
      "howWeDeliver": [
        "We discuss your audience, style and references",
        "We explore directions and share early concepts",
        "We refine the chosen direction with your feedback",
        "We prepare final files for web, print and social",
        "We document colours, fonts and usage rules"
      ],
      "useCases": [
        "App and website mockups",
        "Client review prototypes",
        "Design handoff to developers"
      ],
      "relatedServices": [
        "UI/UX Design"
      ],
      "features": [
        "Artboards and repeat grids",
        "Prototype sharing links",
        "Adobe ecosystem integration",
        "Vector editing tools"
      ],
      "level": 0
    },
    {
      "name": "Photoshop",
      "slug": "photoshop",
      "description": "Industry standard photo editing and raster design.",
      "overview": "Adobe Photoshop is the standard tool for photo retouching, compositing and detailed raster artwork. It handles everything from product photos to social media creatives.",
      "howWeUse": "We retouch product and team photos, build social creatives and prepare web ready images that stay sharp without slowing your pages down.",
      "howWeDeliver": [
        "We discuss your audience, style and references",
        "We explore directions and share early concepts",
        "We refine the chosen direction with your feedback",
        "We prepare final files for web, print and social",
        "We document colours, fonts and usage rules"
      ],
      "useCases": [
        "Product photo retouching",
        "Social media creatives",
        "Banner and ad artwork"
      ],
      "relatedServices": [
        "Graphic Designing",
        "Branding",
        "Video Editing"
      ],
      "features": [
        "Advanced retouching tools",
        "Layers and masks",
        "Colour correction",
        "Export for web and print"
      ],
      "level": 0
    },
    {
      "name": "Illustrator",
      "slug": "illustrator",
      "description": "Vector design for logos and artwork that scales cleanly.",
      "overview": "Adobe Illustrator creates vector artwork that stays perfectly sharp at any size, from a favicon to a billboard. It is the home of professional logo design.",
      "howWeUse": "We design logos, icons and brand marks in Illustrator and deliver organised source files plus exports for web, print and social use.",
      "howWeDeliver": [
        "We discuss your audience, style and references",
        "We explore directions and share early concepts",
        "We refine the chosen direction with your feedback",
        "We prepare final files for web, print and social",
        "We document colours, fonts and usage rules"
      ],
      "useCases": [
        "Logo and brand mark design",
        "Icon sets",
        "Print ready artwork"
      ],
      "relatedServices": [
        "Graphic Designing",
        "Branding",
        "UI/UX Design"
      ],
      "features": [
        "Infinitely scalable vectors",
        "Precise typography control",
        "Brand asset exports",
        "Print colour support"
      ],
      "level": 0
    },
    {
      "name": "Canva",
      "slug": "canva",
      "description": "Fast template based design for everyday content.",
      "overview": "Canva makes everyday design quick with templates, stock media and simple editing. It suits teams that publish frequent social and marketing graphics.",
      "howWeUse": "We set up branded Canva templates with your colours, fonts and logo, so your team produces consistent posts and thumbnails without starting from zero.",
      "howWeDeliver": [
        "We discuss your audience, style and references",
        "We explore directions and share early concepts",
        "We refine the chosen direction with your feedback",
        "We prepare final files for web, print and social",
        "We document colours, fonts and usage rules"
      ],
      "useCases": [
        "Social post templates",
        "YouTube thumbnails",
        "Presentation and flyer designs"
      ],
      "relatedServices": [
        "Graphic Designing",
        "Digital Marketing",
        "YouTube Automation",
        "Branding"
      ],
      "features": [
        "Ready made templates",
        "Brand kit support",
        "Easy team sharing",
        "Quick exports in many sizes"
      ],
      "level": 0
    }
  ],
  "Video and Content": [
    {
      "name": "Premiere Pro",
      "slug": "premiere-pro",
      "description": "Professional video editing for polished final cuts.",
      "overview": "Adobe Premiere Pro is a professional timeline editor for cutting, colour work, audio mixing and captions, used across film, advertising and online content.",
      "howWeUse": "We edit with clean pacing, balanced audio, readable captions and export settings matched to each platform, from YouTube to vertical short form video.",
      "howWeDeliver": [
        "We agree the goal, audience and video length",
        "We plan the script, shots and on screen text",
        "We edit with pacing, sound and captions",
        "We share a review cut and apply your notes",
        "We export platform ready files with thumbnails"
      ],
      "useCases": [
        "YouTube video editing",
        "Advert and promo cuts",
        "Event and interview edits"
      ],
      "relatedServices": [
        "Video Editing",
        "YouTube Automation"
      ],
      "features": [
        "Multi track timeline editing",
        "Colour and audio tools",
        "Caption workflows",
        "Platform ready exports"
      ],
      "level": 0
    },
    {
      "name": "After Effects",
      "slug": "after-effects",
      "description": "Motion graphics and visual effects for video.",
      "overview": "Adobe After Effects creates animated titles, logo reveals, lower thirds and visual effects that give video a finished, branded feel.",
      "howWeUse": "We build reusable motion templates with your logo and colours, so intros, titles and callouts stay consistent across every video you publish.",
      "howWeDeliver": [
        "We agree the goal, audience and video length",
        "We plan the script, shots and on screen text",
        "We edit with pacing, sound and captions",
        "We share a review cut and apply your notes",
        "We export platform ready files with thumbnails"
      ],
      "useCases": [
        "Animated logo intros",
        "Title and lower third design",
        "Explainer animations"
      ],
      "relatedServices": [
        "Video Editing",
        "YouTube Automation",
        "Branding"
      ],
      "features": [
        "Keyframe animation",
        "Motion tracking",
        "Template based graphics",
        "Effects and compositing"
      ],
      "level": 0
    },
    {
      "name": "DaVinci Resolve",
      "slug": "davinci-resolve",
      "description": "Editing and cinema grade colour correction in one tool.",
      "overview": "DaVinci Resolve combines editing, colour grading, audio and effects. Its colour tools are trusted in film work for a rich, consistent look.",
      "howWeUse": "We use Resolve when colour quality is the priority, matching shots, shaping skin tones and delivering a consistent grade across a whole series.",
      "howWeDeliver": [
        "We agree the goal, audience and video length",
        "We plan the script, shots and on screen text",
        "We edit with pacing, sound and captions",
        "We share a review cut and apply your notes",
        "We export platform ready files with thumbnails"
      ],
      "useCases": [
        "Colour graded brand films",
        "Wedding and event films",
        "Series with a consistent look"
      ],
      "relatedServices": [
        "Video Editing"
      ],
      "features": [
        "Professional colour grading",
        "Integrated audio tools",
        "Node based effects",
        "High quality exports"
      ],
      "level": 0
    },
    {
      "name": "CapCut",
      "slug": "capcut",
      "description": "Fast short form editing for Reels, TikTok and Shorts.",
      "overview": "CapCut is a quick editor built for vertical short form video, with auto captions, trending effects and templates that suit fast publishing schedules.",
      "howWeUse": "We produce batches of shorts with hooks in the first seconds, burned in captions and safe margins, ready to post across every platform.",
      "howWeDeliver": [
        "We agree the goal, audience and video length",
        "We plan the script, shots and on screen text",
        "We edit with pacing, sound and captions",
        "We share a review cut and apply your notes",
        "We export platform ready files with thumbnails"
      ],
      "useCases": [
        "Reels, TikTok and Shorts",
        "Auto captioned clips",
        "Trend based edits"
      ],
      "relatedServices": [
        "Video Editing",
        "YouTube Automation",
        "Digital Marketing"
      ],
      "features": [
        "Auto captions",
        "Vertical first templates",
        "Quick effects and stickers",
        "Fast mobile workflow"
      ],
      "level": 0
    },
    {
      "name": "YouTube Studio",
      "slug": "youtube-studio",
      "description": "Channel management and analytics from YouTube itself.",
      "overview": "YouTube Studio is the dashboard for uploading, scheduling, titles, thumbnails and analytics. Its reports show exactly where viewers stay or leave.",
      "howWeUse": "We manage uploads with search friendly titles and descriptions, then review retention and click data to plan the next videos around what viewers actually watch.",
      "howWeDeliver": [
        "We agree the goal, audience and video length",
        "We plan the script, shots and on screen text",
        "We edit with pacing, sound and captions",
        "We share a review cut and apply your notes",
        "We export platform ready files with thumbnails"
      ],
      "useCases": [
        "Channel upload management",
        "Retention and click analysis",
        "Thumbnail and title testing"
      ],
      "relatedServices": [
        "YouTube Automation",
        "Digital Marketing",
        "Data Analytics"
      ],
      "features": [
        "Audience analytics",
        "Scheduling and playlists",
        "Copyright and policy checks",
        "Comment management"
      ],
      "level": 0
    }
  ],
  "Marketing and SEO": [
    {
      "name": "Google Search Console",
      "slug": "google-search-console",
      "description": "See how Google indexes and ranks your website.",
      "overview": "Google Search Console shows which searches bring visitors, which pages are indexed and where technical problems block visibility. It is direct data from Google.",
      "howWeUse": "We connect Search Console at launch, fix indexing and mobile issues, and track the queries that matter so SEO work targets real demand.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Indexing and coverage checks",
        "Search query reporting",
        "Mobile usability fixes"
      ],
      "relatedServices": [
        "SEO",
        "Web Development",
        "Data Analytics"
      ],
      "features": [
        "Real Google search data",
        "Sitemap submission",
        "Core web vitals reports",
        "Manual action alerts"
      ],
      "level": 0
    },
    {
      "name": "Google Analytics",
      "slug": "google-analytics",
      "description": "Understand visitors, behaviour and conversions.",
      "overview": "Google Analytics measures where visitors come from, what they do and which actions turn into enquiries or sales, across website and app.",
      "howWeUse": "We set up clean tracking with goals for calls, forms and purchases, then build simple reports you can read in minutes each week.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Traffic source reporting",
        "Conversion tracking",
        "Campaign performance reviews"
      ],
      "relatedServices": [
        "SEO",
        "Digital Marketing",
        "Data Analytics",
        "E-commerce Development"
      ],
      "features": [
        "Audience and behaviour reports",
        "Goal and event tracking",
        "E-commerce measurement",
        "Looker Studio dashboards"
      ],
      "level": 0
    },
    {
      "name": "Screaming Frog",
      "slug": "screaming-frog",
      "description": "Technical site crawler that finds SEO problems fast.",
      "overview": "Screaming Frog crawls a website like a search engine and reports broken links, duplicate titles, missing metadata and redirect chains in one pass.",
      "howWeUse": "We run a full crawl before SEO work and after major changes, then fix issues in priority order so search engines can index every important page.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Technical SEO audits",
        "Broken link detection",
        "Metadata reviews"
      ],
      "relatedServices": [
        "SEO",
        "Web Development"
      ],
      "features": [
        "Full site crawling",
        "Duplicate content checks",
        "Redirect chain reports",
        "Structured data checks"
      ],
      "level": 0
    },
    {
      "name": "Ahrefs",
      "slug": "ahrefs",
      "description": "Keyword, competitor and backlink research platform.",
      "overview": "Ahrefs tracks keywords, competitor rankings and backlinks. It shows which topics bring traffic in your market and where your site can realistically win.",
      "howWeUse": "We use Ahrefs to pick keywords with real demand, study competitor content and plan articles and service pages around gaps they have missed.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Keyword research",
        "Competitor analysis",
        "Backlink audits"
      ],
      "relatedServices": [
        "SEO",
        "Digital Marketing"
      ],
      "features": [
        "Keyword difficulty data",
        "Content gap reports",
        "Backlink profiles",
        "Rank tracking"
      ],
      "level": 0
    },
    {
      "name": "SEMrush",
      "slug": "semrush",
      "description": "All in one search and competitor marketing toolkit.",
      "overview": "SEMrush combines keyword research, site audits, rank tracking and competitor advertising insight in one platform for search marketing teams.",
      "howWeUse": "We use SEMrush to audit technical health, track rankings for your target areas and benchmark competitors before planning campaigns.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Site health audits",
        "Local rank tracking",
        "Competitor ad research"
      ],
      "relatedServices": [
        "SEO",
        "Digital Marketing"
      ],
      "features": [
        "Technical audit scoring",
        "Keyword magic tool",
        "Position tracking",
        "Marketing calendars"
      ],
      "level": 0
    },
    {
      "name": "Meta Ads Manager",
      "slug": "meta-ads-manager",
      "description": "Run and measure Facebook and Instagram advertising.",
      "overview": "Meta Ads Manager is where Facebook and Instagram campaigns are built, targeted and measured, with audiences based on interests, behaviour and your own customer lists.",
      "howWeUse": "We structure campaigns around one clear goal, test creatives in small batches and report cost per lead or sale in plain language.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Lead generation campaigns",
        "Product catalogue ads",
        "Retargeting website visitors"
      ],
      "relatedServices": [
        "Digital Marketing",
        "E-commerce Development"
      ],
      "features": [
        "Precise audience targeting",
        "Creative testing",
        "Pixel conversion tracking",
        "Budget controls"
      ],
      "level": 0
    },
    {
      "name": "Google Ads",
      "slug": "google-ads",
      "description": "Capture ready to buy searches on Google.",
      "overview": "Google Ads places your offer in front of people actively searching for it. Campaigns can target search, YouTube, maps and partner sites with measurable results.",
      "howWeUse": "We build tightly themed campaigns with negative keyword lists and landing pages matched to each search, so budget goes to clicks that can convert.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Search lead campaigns",
        "Local service ads",
        "Shopping product ads"
      ],
      "relatedServices": [
        "Digital Marketing",
        "SEO",
        "E-commerce Development"
      ],
      "features": [
        "Intent based targeting",
        "Conversion tracking",
        "Budget and bid controls",
        "Location targeting"
      ],
      "level": 0
    },
    {
      "name": "Meta Business Suite",
      "slug": "meta-business-suite",
      "description": "Plan, publish and reply across Meta platforms.",
      "overview": "Meta Business Suite manages Facebook and Instagram pages, scheduled posts, messages and basic insights from one dashboard for a whole team.",
      "howWeUse": "We set up content calendars, roles and inbox workflows in Business Suite so publishing stays consistent and customer messages are answered promptly.",
      "howWeDeliver": [
        "We audit your current visibility and competitors",
        "We agree target keywords, audiences and budget",
        "We fix technical issues and prepare content",
        "We launch campaigns or optimisations in stages",
        "We report results in plain language each cycle"
      ],
      "useCases": [
        "Scheduled social publishing",
        "Unified inbox management",
        "Page performance insights"
      ],
      "relatedServices": [
        "Digital Marketing",
        "YouTube Automation"
      ],
      "features": [
        "Content calendar",
        "Team roles and permissions",
        "Message management",
        "Cross platform insights"
      ],
      "level": 0
    }
  ],
  "E-commerce": [
    {
      "name": "WooCommerce",
      "slug": "woocommerce",
      "description": "Flexible online store built on WordPress.",
      "overview": "WooCommerce turns a WordPress site into a full store with products, payments, shipping and coupons, while keeping content editing simple for your team.",
      "howWeUse": "We build WooCommerce stores with fast product pages, local payment options, order emails and training so you can manage stock and orders yourself.",
      "howWeDeliver": [
        "We plan products, payments and delivery areas",
        "We design the storefront around your brand",
        "We build catalogue, checkout and order emails",
        "We test real orders, refunds and notifications",
        "We train your team to manage the store"
      ],
      "useCases": [
        "Product catalogues and checkout",
        "Local payment gateways",
        "Coupons and offers"
      ],
      "relatedServices": [
        "E-commerce Development",
        "Web Development",
        "Maintenance and Support"
      ],
      "features": [
        "Full store management",
        "Payment gateway options",
        "Shipping and tax rules",
        "Extensible with plugins"
      ],
      "level": 0
    },
    {
      "name": "Shopify",
      "slug": "shopify",
      "description": "Hosted store platform that is quick to launch.",
      "overview": "Shopify is a hosted commerce platform handling hosting, security and checkout. It suits brands that want to sell quickly without maintaining servers.",
      "howWeUse": "We design and configure Shopify stores with branded themes, product organisation, shipping zones and analytics, ready for ads and social selling.",
      "howWeDeliver": [
        "We plan products, payments and delivery areas",
        "We design the storefront around your brand",
        "We build catalogue, checkout and order emails",
        "We test real orders, refunds and notifications",
        "We train your team to manage the store"
      ],
      "useCases": [
        "Fast store launches",
        "Social and marketplace selling",
        "Subscription products"
      ],
      "relatedServices": [
        "E-commerce Development",
        "Digital Marketing"
      ],
      "features": [
        "Hosted secure checkout",
        "App ecosystem",
        "Abandoned cart recovery",
        "Built in analytics"
      ],
      "level": 0
    }
  ],
  "Security": [
    {
      "name": "Cloudflare",
      "slug": "cloudflare",
      "description": "Speed, DNS and protection layer in front of your site.",
      "overview": "Cloudflare sits between visitors and your server, caching content close to users, managing DNS and filtering malicious traffic before it reaches your site.",
      "howWeUse": "We put client sites behind Cloudflare for faster loading, free HTTPS, bot filtering and attack protection, with cache rules tuned per page type.",
      "howWeDeliver": [
        "We agree scope and get written authorisation",
        "We review the site, forms and access controls",
        "We test the highest risk areas first",
        "We report findings with severity and clear fixes",
        "We retest after fixes and confirm closure"
      ],
      "useCases": [
        "Website speed caching",
        "DDoS and bot protection",
        "DNS management"
      ],
      "relatedServices": [
        "Cybersecurity",
        "Cloud Services",
        "Web Development",
        "Maintenance and Support"
      ],
      "features": [
        "Global content caching",
        "Web application firewall",
        "Free SSL certificates",
        "Analytics on traffic threats"
      ],
      "level": 0
    },
    {
      "name": "OWASP guidelines",
      "slug": "owasp-guidelines",
      "description": "Industry standard checklist for web application security.",
      "overview": "OWASP publishes the most trusted guidance on web security risks, including injection, broken access control and insecure design, with practical fixes for each.",
      "howWeUse": "We review code and forms against OWASP guidance, fix the highest risk issues first and retest, so common attack paths are closed before launch.",
      "howWeDeliver": [
        "We agree scope and get written authorisation",
        "We review the site, forms and access controls",
        "We test the highest risk areas first",
        "We report findings with severity and clear fixes",
        "We retest after fixes and confirm closure"
      ],
      "useCases": [
        "Security reviews before launch",
        "Form and login hardening",
        "API access control checks"
      ],
      "relatedServices": [
        "Cybersecurity",
        "Web Development",
        "Custom Software Development"
      ],
      "features": [
        "Top risk checklists",
        "Secure coding guidance",
        "Testing methodology",
        "Free community resources"
      ],
      "level": 0
    },
    {
      "name": "Burp Suite",
      "slug": "burp-suite",
      "description": "Professional toolkit for testing web application security.",
      "overview": "Burp Suite intercepts and analyses web traffic so testers can find flaws such as broken access control, injection points and session weaknesses.",
      "howWeUse": "We use Burp Suite in authorised security testing to probe logins, forms and APIs, then report each finding with severity and a clear fix.",
      "howWeDeliver": [
        "We agree scope and get written authorisation",
        "We review the site, forms and access controls",
        "We test the highest risk areas first",
        "We report findings with severity and clear fixes",
        "We retest after fixes and confirm closure"
      ],
      "useCases": [
        "Authorised penetration testing",
        "API security checks",
        "Session and access testing"
      ],
      "relatedServices": [
        "Cybersecurity"
      ],
      "features": [
        "Traffic interception",
        "Automated vulnerability scanning",
        "Request replay tools",
        "Detailed reporting"
      ],
      "level": 0
    }
  ],
  "Data and Analytics": [
    {
      "name": "Power BI",
      "slug": "power-bi",
      "description": "Interactive dashboards from your business data.",
      "overview": "Microsoft Power BI connects to spreadsheets, databases and online services, then presents interactive dashboards that update as data changes.",
      "howWeUse": "We model your data cleanly, build dashboards around the questions managers actually ask and set scheduled refresh so numbers are always current.",
      "howWeDeliver": [
        "We list the questions your reports must answer",
        "We connect and clean the data sources",
        "We build dashboards with your definitions",
        "We check totals against source records",
        "We schedule refresh and train your team"
      ],
      "useCases": [
        "Sales and finance dashboards",
        "Operations monitoring",
        "Executive reporting"
      ],
      "relatedServices": [
        "Data Analytics",
        "Custom Software Development"
      ],
      "features": [
        "Interactive visuals",
        "Scheduled data refresh",
        "Row level security",
        "Excel and SQL connectors"
      ],
      "level": 0
    },
    {
      "name": "Excel",
      "slug": "excel",
      "description": "Spreadsheets for analysis, models and clean data prep.",
      "overview": "Microsoft Excel remains the fastest way to explore data, build financial models and prepare clean tables for import into other systems.",
      "howWeUse": "We build structured workbooks with formulas, pivot summaries and data validation, and we clean messy exports so they import without errors.",
      "howWeDeliver": [
        "We list the questions your reports must answer",
        "We connect and clean the data sources",
        "We build dashboards with your definitions",
        "We check totals against source records",
        "We schedule refresh and train your team"
      ],
      "useCases": [
        "Financial and pricing models",
        "Pivot summaries",
        "Data cleaning for imports"
      ],
      "relatedServices": [
        "Data Analytics",
        "Maintenance and Support"
      ],
      "features": [
        "Formulas and pivot tables",
        "Charts and conditional formats",
        "Data validation rules",
        "Power Query cleaning"
      ],
      "level": 0
    }
  ]
};

export const techCategories: TechCategory[] = categoryMeta.map((meta) => ({
  ...meta,
  items: catalogue[meta.title] || [],
}));
