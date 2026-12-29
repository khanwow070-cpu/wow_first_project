import { projectsConfig } from "./projects.js";
import { servicesConfig, testimonialsConfig, blogConfig, technologiesConfig } from "./content.js";
import { teamConfig, careersConfig } from "./people.js";
import { applicationsConfig, messagesConfig, quotesConfig } from "./inbox.js";

// Module name (as used in /api/admin/:module) -> repository config.
// "jobs" is an alias of "careers": the site data calls them jobs, the
// admin panel calls the endpoint careers.
export const moduleConfigs = {
  projects: projectsConfig,
  services: servicesConfig,
  technologies: technologiesConfig,
  team: teamConfig,
  testimonials: testimonialsConfig,
  blog: blogConfig,
  careers: careersConfig,
  jobs: careersConfig,
  applications: applicationsConfig,
  messages: messagesConfig,
  quotes: quotesConfig,
};
