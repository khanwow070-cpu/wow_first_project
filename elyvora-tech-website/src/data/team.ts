export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  skills: string[];
  image: string;
  location: string;
  email?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
};
// Founder fallback so the team page shows him even if the API is down.
// The live record is managed in the admin panel and seeded on API start.
export const team: TeamMember[] = [
  {
    slug: "muhammad-ibrahim",
    name: "Muhammad Ibrahim",
    role: "Founder and CEO",
    department: "Leadership",
    bio: "Technology should not just look impressive. It should solve real problems, earn trust, and help people move forward with confidence. At ElyvoraTech, we build intelligent solutions with honesty, quality, and care in every detail, so our clients can focus on growth while we take responsibility for the technology behind it. Your success is the standard we measure ourselves by, and we are committed to earning it on every project.",
    skills: ["Leadership", "Business Strategy", "Client Success", "Innovation"],
    image: "/images/muhammad-ibrahim-founder.jpg",
    location: "Hazara University",
  },
];
