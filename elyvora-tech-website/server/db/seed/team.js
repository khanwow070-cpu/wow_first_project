// Founder record. Ensured on API start (see ensureFounder in
// seed/index.js) so he appears on the team page and in the admin
// panel even when other team members already exist. Admin edits are
// never overwritten. No email or social links are invented.
export const founder = {
  name: "Muhammad Ibrahim",
  role: "Founder and CEO",
  department: "Leadership",
  location: "Hazara University",
  email: null,
  phone: null,
  portfolio_url: null,
  linkedin_url: null,
  github_url: null,
  bio: "Technology should not just look impressive. It should solve real problems, earn trust, and help people move forward with confidence. At ElyvoraTech, we build intelligent solutions with honesty, quality, and care in every detail, so our clients can focus on growth while we take responsibility for the technology behind it. Your success is the standard we measure ourselves by, and we are committed to earning it on every project.",
  image: "/images/muhammad-ibrahim-founder.jpg",
  skills: ["Leadership", "Business Strategy", "Client Success", "Innovation"],
  social_links: null,
  status: "Active",
  display_order: 0,
};

export const team = [founder];
