// Technology catalogue for every ElyvoraTech service. Rows are ensured
// by slug on API start (INSERT IGNORE), so admin edits are never
// overwritten. Level stays 0: no proficiency percentage is claimed, and
// the website hides the badge and bar until an admin enters a figure.
export const technologies = [
  {
    "name": "React",
    "slug": "react",
    "category": "Frontend and Web",
    "description": "Component based library for fast, interactive web interfaces.",
    "overview": "React is a JavaScript library for building user interfaces from small reusable components. Each component manages its own piece of the screen, so large interfaces stay organised and update only where data changes.",
    "how_we_use": "We build dashboards, portals and product interfaces in React, with reusable components, clean state handling and responsive layouts that match your brand on mobile, tablet and desktop.",
    "how_we_deliver": [
      "We confirm goals, pages and brand direction with you",
      "We design the interface and share it for your review",
      "We build responsive pages and connect real content",
      "We test speed, forms and mobile layouts before launch",
      "We hand over with guidance for future updates"
    ],
    "use_cases": [
      "Business dashboards and admin panels",
      "Customer portals and booking flows",
      "Interactive product and pricing pages"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 1
  },
  {
    "name": "Next.js",
    "slug": "next-js",
    "category": "Frontend and Web",
    "description": "React framework for fast websites with strong search visibility.",
    "overview": "Next.js builds on React with server rendering, routing and image optimisation built in. Pages can be prepared on the server, so visitors and search engines see real content quickly.",
    "how_we_use": "We use Next.js for company websites, landing pages and stores where loading speed and Google visibility matter, with clean URLs, metadata and sitemaps set up from the start.",
    "how_we_deliver": [
      "We confirm goals, pages and brand direction with you",
      "We design the interface and share it for your review",
      "We build responsive pages and connect real content",
      "We test speed, forms and mobile layouts before launch",
      "We hand over with guidance for future updates"
    ],
    "use_cases": [
      "Company and service websites",
      "SEO focused landing pages",
      "Online stores and catalogues"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 2
  },
  {
    "name": "TypeScript",
    "slug": "typescript",
    "category": "Frontend and Web",
    "description": "Typed JavaScript that catches errors before your users see them.",
    "overview": "TypeScript adds clear data types to JavaScript. Mistakes such as a missing field or a wrong value type are flagged while writing code instead of after launch.",
    "how_we_use": "We write new web and app code in TypeScript so projects stay safer to change, easier for a team to read and simpler to maintain over time.",
    "how_we_deliver": [
      "We confirm goals, pages and brand direction with you",
      "We design the interface and share it for your review",
      "We build responsive pages and connect real content",
      "We test speed, forms and mobile layouts before launch",
      "We hand over with guidance for future updates"
    ],
    "use_cases": [
      "Large web applications",
      "Shared code between web and mobile",
      "Long lived business software"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 3
  },
  {
    "name": "Tailwind CSS",
    "slug": "tailwind-css",
    "category": "Frontend and Web",
    "description": "Utility first styling for consistent, responsive design systems.",
    "overview": "Tailwind CSS styles interfaces with small utility classes directly in the markup. Spacing, colour and typography stay consistent because they come from one shared design scale.",
    "how_we_use": "We use Tailwind to build pixel consistent layouts quickly, with your brand colours and spacing defined once and reused across every page and component.",
    "how_we_deliver": [
      "We confirm goals, pages and brand direction with you",
      "We design the interface and share it for your review",
      "We build responsive pages and connect real content",
      "We test speed, forms and mobile layouts before launch",
      "We hand over with guidance for future updates"
    ],
    "use_cases": [
      "Design systems and component libraries",
      "Responsive marketing pages",
      "Admin panel interfaces"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 4
  },
  {
    "name": "WordPress",
    "slug": "wordpress",
    "category": "Frontend and Web",
    "description": "Flexible content platform your team can update without code.",
    "overview": "WordPress is the most widely used content management system. It lets non technical teams edit pages, publish articles and manage media through a simple admin panel.",
    "how_we_use": "We build and customise WordPress sites with clean themes, speed optimisation, security hardening and training so your team can update content with confidence.",
    "how_we_deliver": [
      "We confirm goals, pages and brand direction with you",
      "We design the interface and share it for your review",
      "We build responsive pages and connect real content",
      "We test speed, forms and mobile layouts before launch",
      "We hand over with guidance for future updates"
    ],
    "use_cases": [
      "Company websites and blogs",
      "Service and portfolio sites",
      "Content led marketing sites"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 5
  },
  {
    "name": "Flutter",
    "slug": "flutter",
    "category": "Mobile Apps",
    "description": "One codebase for beautiful Android and iOS apps.",
    "overview": "Flutter is Google's toolkit for building mobile apps from a single codebase. It draws its own interface, so the app looks and feels consistent on Android and iOS.",
    "how_we_use": "We build cross platform apps in Flutter with native performance, offline friendly data handling and store ready builds for both platforms from one project.",
    "how_we_deliver": [
      "We define the core user journeys and must have features",
      "We design screens and share a clickable flow for review",
      "We build the app and connect accounts and data",
      "We test on real Android and iOS devices",
      "We prepare store listings and support the release"
    ],
    "use_cases": [
      "Customer facing mobile apps",
      "Booking and ordering apps",
      "Internal team tools"
    ],
    "related_services": [
      "App Development",
      "Custom Software Development"
    ],
    "features": [
      "Single codebase for two stores",
      "Native performance",
      "Rich custom interfaces",
      "Fast development cycles"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 6
  },
  {
    "name": "React Native",
    "slug": "react-native",
    "category": "Mobile Apps",
    "description": "Mobile apps built with React and shared web skills.",
    "overview": "React Native lets developers build real mobile apps using React. Interface pieces map to native platform components, and much logic can be shared with a web product.",
    "how_we_use": "We choose React Native when a client already has a React web app, so the team shares skills, design patterns and business logic across web and mobile.",
    "how_we_deliver": [
      "We define the core user journeys and must have features",
      "We design screens and share a clickable flow for review",
      "We build the app and connect accounts and data",
      "We test on real Android and iOS devices",
      "We prepare store listings and support the release"
    ],
    "use_cases": [
      "Companion apps for web products",
      "Marketplace and social apps",
      "Rapid mobile prototypes"
    ],
    "related_services": [
      "App Development"
    ],
    "features": [
      "Native interface components",
      "Shared logic with React web",
      "Over the air updates",
      "Large community support"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 7
  },
  {
    "name": "Firebase",
    "slug": "firebase",
    "category": "Mobile Apps",
    "description": "Google backend services for auth, data and notifications.",
    "overview": "Firebase provides ready backend building blocks such as user sign in, a realtime database, file storage, push notifications and analytics, without running your own server.",
    "how_we_use": "We use Firebase to launch apps quickly with secure sign in, realtime updates and push notifications, then add custom server logic only where the product truly needs it.",
    "how_we_deliver": [
      "We define the core user journeys and must have features",
      "We design screens and share a clickable flow for review",
      "We build the app and connect accounts and data",
      "We test on real Android and iOS devices",
      "We prepare store listings and support the release"
    ],
    "use_cases": [
      "Apps with user accounts",
      "Realtime chat and tracking",
      "Push notification campaigns"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 8
  },
  {
    "name": "Supabase",
    "slug": "supabase",
    "category": "Mobile Apps",
    "description": "Open source backend with a real PostgreSQL database.",
    "overview": "Supabase gives a project a PostgreSQL database, authentication, storage and instant APIs. It keeps the power of SQL while removing much backend setup work.",
    "how_we_use": "We use Supabase for apps and dashboards that need structured data, row level security rules and realtime updates with a clean admin view of every table.",
    "how_we_deliver": [
      "We define the core user journeys and must have features",
      "We design screens and share a clickable flow for review",
      "We build the app and connect accounts and data",
      "We test on real Android and iOS devices",
      "We prepare store listings and support the release"
    ],
    "use_cases": [
      "Event and booking platforms",
      "Dashboards with user roles",
      "Apps needing SQL reporting"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 9
  },
  {
    "name": "Node.js",
    "slug": "node-js",
    "category": "Backend and APIs",
    "description": "Fast JavaScript runtime for APIs and server logic.",
    "overview": "Node.js runs JavaScript on the server. Its event driven design handles many simultaneous connections well, which suits APIs, realtime features and integrations.",
    "how_we_use": "We build REST APIs, payment flows, admin backends and automation services in Node.js, with validation, logging and clear error handling on every endpoint.",
    "how_we_deliver": [
      "We map your data, users and business rules",
      "We design endpoints with validation and security",
      "We build and document the service",
      "We test error cases, permissions and load behaviour",
      "We deploy with logging, backups and monitoring"
    ],
    "use_cases": [
      "REST APIs for web and mobile",
      "Payment and booking backends",
      "Realtime and notification services"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 10
  },
  {
    "name": "Python",
    "slug": "python",
    "category": "Backend and APIs",
    "description": "Versatile language for automation, data and AI work.",
    "overview": "Python is a readable, widely used language with strong libraries for data processing, automation, web backends and machine learning tasks.",
    "how_we_use": "We use Python for data pipelines, report generation, AI integrations and background jobs that clean, move or analyse information on a schedule.",
    "how_we_deliver": [
      "We map your data, users and business rules",
      "We design endpoints with validation and security",
      "We build and document the service",
      "We test error cases, permissions and load behaviour",
      "We deploy with logging, backups and monitoring"
    ],
    "use_cases": [
      "Data cleaning and reporting jobs",
      "AI feature backends",
      "Scheduled automation scripts"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 11
  },
  {
    "name": "REST APIs",
    "slug": "rest-apis",
    "category": "Backend and APIs",
    "description": "Clear contracts that connect apps, websites and services.",
    "overview": "A REST API is a standard way for software systems to exchange data over the web. Each endpoint has a clear purpose, predictable responses and proper status codes.",
    "how_we_use": "We design and document REST APIs with authentication, input validation and consistent responses, so your app, website and partner tools all speak the same language.",
    "how_we_deliver": [
      "We map your data, users and business rules",
      "We design endpoints with validation and security",
      "We build and document the service",
      "We test error cases, permissions and load behaviour",
      "We deploy with logging, backups and monitoring"
    ],
    "use_cases": [
      "Mobile app backends",
      "Third party integrations",
      "Partner and public APIs"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 12
  },
  {
    "name": "MySQL",
    "slug": "mysql",
    "category": "Database",
    "description": "Proven relational database for business applications.",
    "overview": "MySQL stores data in structured tables with relationships between them. It is battle tested for websites, stores and business systems of many sizes.",
    "how_we_use": "We design MySQL schemas with proper keys and indexes, safe migrations and backups, so records stay consistent and queries stay fast as data grows.",
    "how_we_deliver": [
      "We study your records and reporting needs",
      "We design tables, keys and relationships",
      "We build indexes and safe migration steps",
      "We test queries with realistic data volumes",
      "We set backups and document the structure"
    ],
    "use_cases": [
      "Business management systems",
      "Online stores and orders",
      "Content and user databases"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 13
  },
  {
    "name": "PostgreSQL",
    "slug": "postgresql",
    "category": "Database",
    "description": "Advanced open source database for complex data needs.",
    "overview": "PostgreSQL is a powerful relational database with strong data integrity, advanced querying, JSON support and excellent handling of complex reporting needs.",
    "how_we_use": "We choose PostgreSQL for systems with rich relationships, reporting or geospatial data, and design schemas that stay correct under heavy use.",
    "how_we_deliver": [
      "We study your records and reporting needs",
      "We design tables, keys and relationships",
      "We build indexes and safe migration steps",
      "We test queries with realistic data volumes",
      "We set backups and document the structure"
    ],
    "use_cases": [
      "Reporting heavy platforms",
      "Financial and inventory systems",
      "Apps with complex relationships"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 14
  },
  {
    "name": "SQL",
    "slug": "sql",
    "category": "Database",
    "description": "The language for asking precise questions of your data.",
    "overview": "SQL is the standard language for storing, filtering, joining and summarising data in relational databases. Well written SQL turns raw tables into answers.",
    "how_we_use": "We write and optimise SQL for dashboards, exports and reports, checking query plans so heavy reports do not slow down your live system.",
    "how_we_deliver": [
      "We study your records and reporting needs",
      "We design tables, keys and relationships",
      "We build indexes and safe migration steps",
      "We test queries with realistic data volumes",
      "We set backups and document the structure"
    ],
    "use_cases": [
      "Management reports",
      "Sales and stock summaries",
      "Data exports for finance"
    ],
    "related_services": [
      "Data Analytics",
      "Custom Software Development"
    ],
    "features": [
      "Precise filtering and joins",
      "Aggregations and summaries",
      "Works across databases",
      "Optimisable query plans"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 15
  },
  {
    "name": "AWS",
    "slug": "aws",
    "category": "Cloud and DevOps",
    "description": "Amazon cloud for hosting, storage and scaling.",
    "overview": "Amazon Web Services offers computing, storage, databases and networking on demand. You pay for what you use and can scale capacity up or down quickly.",
    "how_we_use": "We deploy websites and APIs on AWS with sensible sizing, automated backups, HTTPS and monitoring, and we document the setup so you are never locked out of your own account.",
    "how_we_deliver": [
      "We review your current setup and traffic needs",
      "We choose right sized services for your budget",
      "We configure hosting, HTTPS and backups",
      "We test deployment and rollback steps",
      "We add monitoring and cost alerts before handover"
    ],
    "use_cases": [
      "Production web hosting",
      "File and media storage",
      "Scalable API infrastructure"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 16
  },
  {
    "name": "Google Cloud",
    "slug": "google-cloud",
    "category": "Cloud and DevOps",
    "description": "Google cloud platform with strong data and AI services.",
    "overview": "Google Cloud Platform provides hosting, storage, analytics and AI services on the same infrastructure that powers Google products.",
    "how_we_use": "We use Google Cloud for app hosting, data warehousing and AI features, choosing managed services that reduce maintenance while keeping costs predictable.",
    "how_we_deliver": [
      "We review your current setup and traffic needs",
      "We choose right sized services for your budget",
      "We configure hosting, HTTPS and backups",
      "We test deployment and rollback steps",
      "We add monitoring and cost alerts before handover"
    ],
    "use_cases": [
      "App and API hosting",
      "Analytics warehouses",
      "AI powered features"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 17
  },
  {
    "name": "Microsoft Azure",
    "slug": "microsoft-azure",
    "category": "Cloud and DevOps",
    "description": "Microsoft cloud suited to business and enterprise systems.",
    "overview": "Microsoft Azure is a cloud platform with strong support for Windows workloads, business identity and hybrid setups that connect office systems with the cloud.",
    "how_we_use": "We deploy business applications on Azure where Microsoft tools are already in use, with identity integration, backups and cost alerts configured from day one.",
    "how_we_deliver": [
      "We review your current setup and traffic needs",
      "We choose right sized services for your budget",
      "We configure hosting, HTTPS and backups",
      "We test deployment and rollback steps",
      "We add monitoring and cost alerts before handover"
    ],
    "use_cases": [
      "Business application hosting",
      "Hybrid office and cloud setups",
      "Enterprise integrations"
    ],
    "related_services": [
      "Cloud Services",
      "Custom Software Development"
    ],
    "features": [
      "Microsoft identity integration",
      "Hybrid cloud options",
      "Managed SQL services",
      "Enterprise compliance tools"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 18
  },
  {
    "name": "Docker",
    "slug": "docker",
    "category": "Cloud and DevOps",
    "description": "Containers that run the same everywhere, every time.",
    "overview": "Docker packages an application with everything it needs into a container. The same container runs identically on a laptop, a test server and production.",
    "how_we_use": "We containerise projects so deployments are repeatable, rollbacks are simple and new team members can run the full system with one command.",
    "how_we_deliver": [
      "We review your current setup and traffic needs",
      "We choose right sized services for your budget",
      "We configure hosting, HTTPS and backups",
      "We test deployment and rollback steps",
      "We add monitoring and cost alerts before handover"
    ],
    "use_cases": [
      "Repeatable deployments",
      "Local development environments",
      "Microservice setups"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 19
  },
  {
    "name": "Linux",
    "slug": "linux",
    "category": "Cloud and DevOps",
    "description": "Stable open source operating system for servers.",
    "overview": "Linux powers most of the world's servers. It is stable, secure when maintained and efficient with modest hardware, which keeps hosting costs sensible.",
    "how_we_use": "We set up and maintain Linux servers with user permissions, firewall rules, automatic security updates, monitoring and tested backups.",
    "how_we_deliver": [
      "We review your current setup and traffic needs",
      "We choose right sized services for your budget",
      "We configure hosting, HTTPS and backups",
      "We test deployment and rollback steps",
      "We add monitoring and cost alerts before handover"
    ],
    "use_cases": [
      "Web and API servers",
      "Database hosting",
      "Automation and cron jobs"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 20
  },
  {
    "name": "OpenAI API",
    "slug": "openai-api",
    "category": "AI and Automation",
    "description": "AI models for chat, writing, summarising and analysis.",
    "overview": "The OpenAI API gives applications access to advanced language and vision models. It can answer questions, draft text, summarise documents and extract structured data.",
    "how_we_use": "We integrate AI features with guardrails: clear prompts, content checks, usage limits and human review where accuracy matters, so the feature helps without surprising you.",
    "how_we_deliver": [
      "We find the repetitive task worth automating",
      "We prototype with your real examples",
      "We add checks, limits and human review points",
      "We test accuracy and failure cases together",
      "We launch with usage reporting you can follow"
    ],
    "use_cases": [
      "Support chat assistants",
      "Document summarising",
      "Content drafting tools"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 21
  },
  {
    "name": "Zapier",
    "slug": "zapier",
    "category": "AI and Automation",
    "description": "Connect your apps and automate repetitive handovers.",
    "overview": "Zapier links thousands of web apps so an event in one tool triggers actions in another, such as adding a lead to a sheet and sending a welcome email.",
    "how_we_use": "We map your manual handovers, then build and test automations with error alerts, so routine work happens by itself and failures are noticed quickly.",
    "how_we_deliver": [
      "We find the repetitive task worth automating",
      "We prototype with your real examples",
      "We add checks, limits and human review points",
      "We test accuracy and failure cases together",
      "We launch with usage reporting you can follow"
    ],
    "use_cases": [
      "Lead capture to CRM flows",
      "Invoice and email handovers",
      "Social posting schedules"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 22
  },
  {
    "name": "Figma",
    "slug": "figma",
    "category": "Design and Branding",
    "description": "Collaborative design tool for interfaces and prototypes.",
    "overview": "Figma is a browser based design tool where teams design screens, build prototypes and share feedback in one live file. Developers inspect exact spacing and colours from the same file.",
    "how_we_use": "We design wireframes and full interfaces in Figma, with reusable components and clickable prototypes you can review before any code is written.",
    "how_we_deliver": [
      "We discuss your audience, style and references",
      "We explore directions and share early concepts",
      "We refine the chosen direction with your feedback",
      "We prepare final files for web, print and social",
      "We document colours, fonts and usage rules"
    ],
    "use_cases": [
      "Website and app interface design",
      "Clickable prototypes for approval",
      "Design systems for teams"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 23
  },
  {
    "name": "Adobe XD",
    "slug": "adobe-xd",
    "category": "Design and Branding",
    "description": "Interface design and prototyping from Adobe.",
    "overview": "Adobe XD is a vector design tool for websites and apps, with artboards, repeat grids and prototype links that sit naturally beside other Adobe tools.",
    "how_we_use": "We use XD when a client's brand assets already live in Adobe tools, keeping design files consistent with their existing print and media work.",
    "how_we_deliver": [
      "We discuss your audience, style and references",
      "We explore directions and share early concepts",
      "We refine the chosen direction with your feedback",
      "We prepare final files for web, print and social",
      "We document colours, fonts and usage rules"
    ],
    "use_cases": [
      "App and website mockups",
      "Client review prototypes",
      "Design handoff to developers"
    ],
    "related_services": [
      "UI/UX Design"
    ],
    "features": [
      "Artboards and repeat grids",
      "Prototype sharing links",
      "Adobe ecosystem integration",
      "Vector editing tools"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 24
  },
  {
    "name": "Photoshop",
    "slug": "photoshop",
    "category": "Design and Branding",
    "description": "Industry standard photo editing and raster design.",
    "overview": "Adobe Photoshop is the standard tool for photo retouching, compositing and detailed raster artwork. It handles everything from product photos to social media creatives.",
    "how_we_use": "We retouch product and team photos, build social creatives and prepare web ready images that stay sharp without slowing your pages down.",
    "how_we_deliver": [
      "We discuss your audience, style and references",
      "We explore directions and share early concepts",
      "We refine the chosen direction with your feedback",
      "We prepare final files for web, print and social",
      "We document colours, fonts and usage rules"
    ],
    "use_cases": [
      "Product photo retouching",
      "Social media creatives",
      "Banner and ad artwork"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 25
  },
  {
    "name": "Illustrator",
    "slug": "illustrator",
    "category": "Design and Branding",
    "description": "Vector design for logos and artwork that scales cleanly.",
    "overview": "Adobe Illustrator creates vector artwork that stays perfectly sharp at any size, from a favicon to a billboard. It is the home of professional logo design.",
    "how_we_use": "We design logos, icons and brand marks in Illustrator and deliver organised source files plus exports for web, print and social use.",
    "how_we_deliver": [
      "We discuss your audience, style and references",
      "We explore directions and share early concepts",
      "We refine the chosen direction with your feedback",
      "We prepare final files for web, print and social",
      "We document colours, fonts and usage rules"
    ],
    "use_cases": [
      "Logo and brand mark design",
      "Icon sets",
      "Print ready artwork"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 26
  },
  {
    "name": "Canva",
    "slug": "canva",
    "category": "Design and Branding",
    "description": "Fast template based design for everyday content.",
    "overview": "Canva makes everyday design quick with templates, stock media and simple editing. It suits teams that publish frequent social and marketing graphics.",
    "how_we_use": "We set up branded Canva templates with your colours, fonts and logo, so your team produces consistent posts and thumbnails without starting from zero.",
    "how_we_deliver": [
      "We discuss your audience, style and references",
      "We explore directions and share early concepts",
      "We refine the chosen direction with your feedback",
      "We prepare final files for web, print and social",
      "We document colours, fonts and usage rules"
    ],
    "use_cases": [
      "Social post templates",
      "YouTube thumbnails",
      "Presentation and flyer designs"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 27
  },
  {
    "name": "Premiere Pro",
    "slug": "premiere-pro",
    "category": "Video and Content",
    "description": "Professional video editing for polished final cuts.",
    "overview": "Adobe Premiere Pro is a professional timeline editor for cutting, colour work, audio mixing and captions, used across film, advertising and online content.",
    "how_we_use": "We edit with clean pacing, balanced audio, readable captions and export settings matched to each platform, from YouTube to vertical short form video.",
    "how_we_deliver": [
      "We agree the goal, audience and video length",
      "We plan the script, shots and on screen text",
      "We edit with pacing, sound and captions",
      "We share a review cut and apply your notes",
      "We export platform ready files with thumbnails"
    ],
    "use_cases": [
      "YouTube video editing",
      "Advert and promo cuts",
      "Event and interview edits"
    ],
    "related_services": [
      "Video Editing",
      "YouTube Automation"
    ],
    "features": [
      "Multi track timeline editing",
      "Colour and audio tools",
      "Caption workflows",
      "Platform ready exports"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 28
  },
  {
    "name": "After Effects",
    "slug": "after-effects",
    "category": "Video and Content",
    "description": "Motion graphics and visual effects for video.",
    "overview": "Adobe After Effects creates animated titles, logo reveals, lower thirds and visual effects that give video a finished, branded feel.",
    "how_we_use": "We build reusable motion templates with your logo and colours, so intros, titles and callouts stay consistent across every video you publish.",
    "how_we_deliver": [
      "We agree the goal, audience and video length",
      "We plan the script, shots and on screen text",
      "We edit with pacing, sound and captions",
      "We share a review cut and apply your notes",
      "We export platform ready files with thumbnails"
    ],
    "use_cases": [
      "Animated logo intros",
      "Title and lower third design",
      "Explainer animations"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 29
  },
  {
    "name": "DaVinci Resolve",
    "slug": "davinci-resolve",
    "category": "Video and Content",
    "description": "Editing and cinema grade colour correction in one tool.",
    "overview": "DaVinci Resolve combines editing, colour grading, audio and effects. Its colour tools are trusted in film work for a rich, consistent look.",
    "how_we_use": "We use Resolve when colour quality is the priority, matching shots, shaping skin tones and delivering a consistent grade across a whole series.",
    "how_we_deliver": [
      "We agree the goal, audience and video length",
      "We plan the script, shots and on screen text",
      "We edit with pacing, sound and captions",
      "We share a review cut and apply your notes",
      "We export platform ready files with thumbnails"
    ],
    "use_cases": [
      "Colour graded brand films",
      "Wedding and event films",
      "Series with a consistent look"
    ],
    "related_services": [
      "Video Editing"
    ],
    "features": [
      "Professional colour grading",
      "Integrated audio tools",
      "Node based effects",
      "High quality exports"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 30
  },
  {
    "name": "CapCut",
    "slug": "capcut",
    "category": "Video and Content",
    "description": "Fast short form editing for Reels, TikTok and Shorts.",
    "overview": "CapCut is a quick editor built for vertical short form video, with auto captions, trending effects and templates that suit fast publishing schedules.",
    "how_we_use": "We produce batches of shorts with hooks in the first seconds, burned in captions and safe margins, ready to post across every platform.",
    "how_we_deliver": [
      "We agree the goal, audience and video length",
      "We plan the script, shots and on screen text",
      "We edit with pacing, sound and captions",
      "We share a review cut and apply your notes",
      "We export platform ready files with thumbnails"
    ],
    "use_cases": [
      "Reels, TikTok and Shorts",
      "Auto captioned clips",
      "Trend based edits"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 31
  },
  {
    "name": "YouTube Studio",
    "slug": "youtube-studio",
    "category": "Video and Content",
    "description": "Channel management and analytics from YouTube itself.",
    "overview": "YouTube Studio is the dashboard for uploading, scheduling, titles, thumbnails and analytics. Its reports show exactly where viewers stay or leave.",
    "how_we_use": "We manage uploads with search friendly titles and descriptions, then review retention and click data to plan the next videos around what viewers actually watch.",
    "how_we_deliver": [
      "We agree the goal, audience and video length",
      "We plan the script, shots and on screen text",
      "We edit with pacing, sound and captions",
      "We share a review cut and apply your notes",
      "We export platform ready files with thumbnails"
    ],
    "use_cases": [
      "Channel upload management",
      "Retention and click analysis",
      "Thumbnail and title testing"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 32
  },
  {
    "name": "Google Search Console",
    "slug": "google-search-console",
    "category": "Marketing and SEO",
    "description": "See how Google indexes and ranks your website.",
    "overview": "Google Search Console shows which searches bring visitors, which pages are indexed and where technical problems block visibility. It is direct data from Google.",
    "how_we_use": "We connect Search Console at launch, fix indexing and mobile issues, and track the queries that matter so SEO work targets real demand.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Indexing and coverage checks",
      "Search query reporting",
      "Mobile usability fixes"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 33
  },
  {
    "name": "Google Analytics",
    "slug": "google-analytics",
    "category": "Marketing and SEO",
    "description": "Understand visitors, behaviour and conversions.",
    "overview": "Google Analytics measures where visitors come from, what they do and which actions turn into enquiries or sales, across website and app.",
    "how_we_use": "We set up clean tracking with goals for calls, forms and purchases, then build simple reports you can read in minutes each week.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Traffic source reporting",
      "Conversion tracking",
      "Campaign performance reviews"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 34
  },
  {
    "name": "Screaming Frog",
    "slug": "screaming-frog",
    "category": "Marketing and SEO",
    "description": "Technical site crawler that finds SEO problems fast.",
    "overview": "Screaming Frog crawls a website like a search engine and reports broken links, duplicate titles, missing metadata and redirect chains in one pass.",
    "how_we_use": "We run a full crawl before SEO work and after major changes, then fix issues in priority order so search engines can index every important page.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Technical SEO audits",
      "Broken link detection",
      "Metadata reviews"
    ],
    "related_services": [
      "SEO",
      "Web Development"
    ],
    "features": [
      "Full site crawling",
      "Duplicate content checks",
      "Redirect chain reports",
      "Structured data checks"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 35
  },
  {
    "name": "Ahrefs",
    "slug": "ahrefs",
    "category": "Marketing and SEO",
    "description": "Keyword, competitor and backlink research platform.",
    "overview": "Ahrefs tracks keywords, competitor rankings and backlinks. It shows which topics bring traffic in your market and where your site can realistically win.",
    "how_we_use": "We use Ahrefs to pick keywords with real demand, study competitor content and plan articles and service pages around gaps they have missed.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Keyword research",
      "Competitor analysis",
      "Backlink audits"
    ],
    "related_services": [
      "SEO",
      "Digital Marketing"
    ],
    "features": [
      "Keyword difficulty data",
      "Content gap reports",
      "Backlink profiles",
      "Rank tracking"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 36
  },
  {
    "name": "SEMrush",
    "slug": "semrush",
    "category": "Marketing and SEO",
    "description": "All in one search and competitor marketing toolkit.",
    "overview": "SEMrush combines keyword research, site audits, rank tracking and competitor advertising insight in one platform for search marketing teams.",
    "how_we_use": "We use SEMrush to audit technical health, track rankings for your target areas and benchmark competitors before planning campaigns.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Site health audits",
      "Local rank tracking",
      "Competitor ad research"
    ],
    "related_services": [
      "SEO",
      "Digital Marketing"
    ],
    "features": [
      "Technical audit scoring",
      "Keyword magic tool",
      "Position tracking",
      "Marketing calendars"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 37
  },
  {
    "name": "Meta Ads Manager",
    "slug": "meta-ads-manager",
    "category": "Marketing and SEO",
    "description": "Run and measure Facebook and Instagram advertising.",
    "overview": "Meta Ads Manager is where Facebook and Instagram campaigns are built, targeted and measured, with audiences based on interests, behaviour and your own customer lists.",
    "how_we_use": "We structure campaigns around one clear goal, test creatives in small batches and report cost per lead or sale in plain language.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Lead generation campaigns",
      "Product catalogue ads",
      "Retargeting website visitors"
    ],
    "related_services": [
      "Digital Marketing",
      "E-commerce Development"
    ],
    "features": [
      "Precise audience targeting",
      "Creative testing",
      "Pixel conversion tracking",
      "Budget controls"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 38
  },
  {
    "name": "Google Ads",
    "slug": "google-ads",
    "category": "Marketing and SEO",
    "description": "Capture ready to buy searches on Google.",
    "overview": "Google Ads places your offer in front of people actively searching for it. Campaigns can target search, YouTube, maps and partner sites with measurable results.",
    "how_we_use": "We build tightly themed campaigns with negative keyword lists and landing pages matched to each search, so budget goes to clicks that can convert.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Search lead campaigns",
      "Local service ads",
      "Shopping product ads"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 39
  },
  {
    "name": "Meta Business Suite",
    "slug": "meta-business-suite",
    "category": "Marketing and SEO",
    "description": "Plan, publish and reply across Meta platforms.",
    "overview": "Meta Business Suite manages Facebook and Instagram pages, scheduled posts, messages and basic insights from one dashboard for a whole team.",
    "how_we_use": "We set up content calendars, roles and inbox workflows in Business Suite so publishing stays consistent and customer messages are answered promptly.",
    "how_we_deliver": [
      "We audit your current visibility and competitors",
      "We agree target keywords, audiences and budget",
      "We fix technical issues and prepare content",
      "We launch campaigns or optimisations in stages",
      "We report results in plain language each cycle"
    ],
    "use_cases": [
      "Scheduled social publishing",
      "Unified inbox management",
      "Page performance insights"
    ],
    "related_services": [
      "Digital Marketing",
      "YouTube Automation"
    ],
    "features": [
      "Content calendar",
      "Team roles and permissions",
      "Message management",
      "Cross platform insights"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 40
  },
  {
    "name": "WooCommerce",
    "slug": "woocommerce",
    "category": "E-commerce",
    "description": "Flexible online store built on WordPress.",
    "overview": "WooCommerce turns a WordPress site into a full store with products, payments, shipping and coupons, while keeping content editing simple for your team.",
    "how_we_use": "We build WooCommerce stores with fast product pages, local payment options, order emails and training so you can manage stock and orders yourself.",
    "how_we_deliver": [
      "We plan products, payments and delivery areas",
      "We design the storefront around your brand",
      "We build catalogue, checkout and order emails",
      "We test real orders, refunds and notifications",
      "We train your team to manage the store"
    ],
    "use_cases": [
      "Product catalogues and checkout",
      "Local payment gateways",
      "Coupons and offers"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 41
  },
  {
    "name": "Shopify",
    "slug": "shopify",
    "category": "E-commerce",
    "description": "Hosted store platform that is quick to launch.",
    "overview": "Shopify is a hosted commerce platform handling hosting, security and checkout. It suits brands that want to sell quickly without maintaining servers.",
    "how_we_use": "We design and configure Shopify stores with branded themes, product organisation, shipping zones and analytics, ready for ads and social selling.",
    "how_we_deliver": [
      "We plan products, payments and delivery areas",
      "We design the storefront around your brand",
      "We build catalogue, checkout and order emails",
      "We test real orders, refunds and notifications",
      "We train your team to manage the store"
    ],
    "use_cases": [
      "Fast store launches",
      "Social and marketplace selling",
      "Subscription products"
    ],
    "related_services": [
      "E-commerce Development",
      "Digital Marketing"
    ],
    "features": [
      "Hosted secure checkout",
      "App ecosystem",
      "Abandoned cart recovery",
      "Built in analytics"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 42
  },
  {
    "name": "Cloudflare",
    "slug": "cloudflare",
    "category": "Security",
    "description": "Speed, DNS and protection layer in front of your site.",
    "overview": "Cloudflare sits between visitors and your server, caching content close to users, managing DNS and filtering malicious traffic before it reaches your site.",
    "how_we_use": "We put client sites behind Cloudflare for faster loading, free HTTPS, bot filtering and attack protection, with cache rules tuned per page type.",
    "how_we_deliver": [
      "We agree scope and get written authorisation",
      "We review the site, forms and access controls",
      "We test the highest risk areas first",
      "We report findings with severity and clear fixes",
      "We retest after fixes and confirm closure"
    ],
    "use_cases": [
      "Website speed caching",
      "DDoS and bot protection",
      "DNS management"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 43
  },
  {
    "name": "OWASP guidelines",
    "slug": "owasp-guidelines",
    "category": "Security",
    "description": "Industry standard checklist for web application security.",
    "overview": "OWASP publishes the most trusted guidance on web security risks, including injection, broken access control and insecure design, with practical fixes for each.",
    "how_we_use": "We review code and forms against OWASP guidance, fix the highest risk issues first and retest, so common attack paths are closed before launch.",
    "how_we_deliver": [
      "We agree scope and get written authorisation",
      "We review the site, forms and access controls",
      "We test the highest risk areas first",
      "We report findings with severity and clear fixes",
      "We retest after fixes and confirm closure"
    ],
    "use_cases": [
      "Security reviews before launch",
      "Form and login hardening",
      "API access control checks"
    ],
    "related_services": [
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
    "level": 0,
    "status": "Active",
    "display_order": 44
  },
  {
    "name": "Burp Suite",
    "slug": "burp-suite",
    "category": "Security",
    "description": "Professional toolkit for testing web application security.",
    "overview": "Burp Suite intercepts and analyses web traffic so testers can find flaws such as broken access control, injection points and session weaknesses.",
    "how_we_use": "We use Burp Suite in authorised security testing to probe logins, forms and APIs, then report each finding with severity and a clear fix.",
    "how_we_deliver": [
      "We agree scope and get written authorisation",
      "We review the site, forms and access controls",
      "We test the highest risk areas first",
      "We report findings with severity and clear fixes",
      "We retest after fixes and confirm closure"
    ],
    "use_cases": [
      "Authorised penetration testing",
      "API security checks",
      "Session and access testing"
    ],
    "related_services": [
      "Cybersecurity"
    ],
    "features": [
      "Traffic interception",
      "Automated vulnerability scanning",
      "Request replay tools",
      "Detailed reporting"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 45
  },
  {
    "name": "Power BI",
    "slug": "power-bi",
    "category": "Data and Analytics",
    "description": "Interactive dashboards from your business data.",
    "overview": "Microsoft Power BI connects to spreadsheets, databases and online services, then presents interactive dashboards that update as data changes.",
    "how_we_use": "We model your data cleanly, build dashboards around the questions managers actually ask and set scheduled refresh so numbers are always current.",
    "how_we_deliver": [
      "We list the questions your reports must answer",
      "We connect and clean the data sources",
      "We build dashboards with your definitions",
      "We check totals against source records",
      "We schedule refresh and train your team"
    ],
    "use_cases": [
      "Sales and finance dashboards",
      "Operations monitoring",
      "Executive reporting"
    ],
    "related_services": [
      "Data Analytics",
      "Custom Software Development"
    ],
    "features": [
      "Interactive visuals",
      "Scheduled data refresh",
      "Row level security",
      "Excel and SQL connectors"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 46
  },
  {
    "name": "Excel",
    "slug": "excel",
    "category": "Data and Analytics",
    "description": "Spreadsheets for analysis, models and clean data prep.",
    "overview": "Microsoft Excel remains the fastest way to explore data, build financial models and prepare clean tables for import into other systems.",
    "how_we_use": "We build structured workbooks with formulas, pivot summaries and data validation, and we clean messy exports so they import without errors.",
    "how_we_deliver": [
      "We list the questions your reports must answer",
      "We connect and clean the data sources",
      "We build dashboards with your definitions",
      "We check totals against source records",
      "We schedule refresh and train your team"
    ],
    "use_cases": [
      "Financial and pricing models",
      "Pivot summaries",
      "Data cleaning for imports"
    ],
    "related_services": [
      "Data Analytics",
      "Maintenance and Support"
    ],
    "features": [
      "Formulas and pivot tables",
      "Charts and conditional formats",
      "Data validation rules",
      "Power Query cleaning"
    ],
    "level": 0,
    "status": "Active",
    "display_order": 47
  }
];
