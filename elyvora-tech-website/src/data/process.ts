export const processSteps = [
  { n: "01", title: "Discover", icon: "Search", text: "We dig into your goals, users and constraints through workshops and research. So we solve the right problem." },
  { n: "02", title: "Plan", icon: "Map", text: "Scope, milestones, tech stack and architecture. You get a transparent roadmap with fixed timelines." },
  { n: "03", title: "Design", icon: "PenTool", text: "Wireframes to polished UI in Figma. You review clickable prototypes before a line of code is written." },
  { n: "04", title: "Develop", icon: "Code2", text: "Agile sprints with weekly demos. Clean code, code reviews and CI/CD from day one." },
  { n: "05", title: "Test", icon: "FlaskConical", text: "Automated + manual QA across devices. Security checks, performance budgets and UAT with your team." },
  { n: "06", title: "Launch", icon: "Rocket", text: "Zero-drama deployment with monitoring, backups and rollback plans. We stay online through go-live." },
  { n: "07", title: "Support", icon: "LifeBuoy", text: "Maintenance plans, analytics reviews and continuous improvement. We grow with you long-term." },
];

export type ProcessStep = (typeof processSteps)[number];
