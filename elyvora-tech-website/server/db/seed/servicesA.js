// Real creative services offered by ElyvoraTech. Seeded by slug with
// INSERT IGNORE in seed/index.js, so they appear on the services page
// and admin panel without overwriting any admin edits on restart.
export const servicesA = [
  {
    name: "Video Editing", slug: "video-editing", category: "Creative",
    short_description: "Clean, engaging edits for brands and creators.",
    description: "Professional video editing for social media, presentations, product demos and brand stories, with clear pacing, captions and polished sound.",
    long_description: "We turn raw footage into a finished video that holds attention from the first second. Every edit is planned around your message, with clean cuts, readable captions, balanced audio, colour correction and motion titles that match your brand. You receive versions sized correctly for the platforms where the video will be published.",
    icon: "Clapperboard", image: "",
    features: ["Short form reels and shorts", "Product and presentation videos", "Captions and subtitles", "Motion titles and lower thirds", "Colour correction and audio cleanup", "Platform ready exports"],
    benefits: ["Clear message in less time", "Consistent brand look", "Ready to publish files", "Revisions handled in an organised way"],
    technologies: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"],
    deliverables: ["Edited master video", "Social media sizes", "Caption file on request"],
    delivery_time: "Depends on video length and scope",
    status: "Published", visibility: "Published", active: 1, featured: 0, display_order: 1,
  },
  {
    name: "Graphic Designing", slug: "graphic-designing", category: "Creative",
    short_description: "Designs that make your brand look professional.",
    description: "Graphic design for social media, marketing material, presentations and print, built around your colours, logo and audience.",
    long_description: "Good design makes a business look trustworthy before a single word is read. We design social media posts, banners, flyers, presentation slides and marketing material with a consistent visual system, so every piece looks like it belongs to the same brand. Files are delivered ready for screen and print.",
    icon: "Palette", image: "",
    features: ["Social media post design", "Banners and posters", "Flyers and brochures", "Presentation design", "Business cards and stationery", "Print ready files"],
    benefits: ["Professional first impression", "Consistent colours and typography", "Files for screen and print", "Designs sized for each platform"],
    technologies: ["Photoshop", "Illustrator", "Figma", "Canva"],
    deliverables: ["Final design files", "Social media sizes", "Print ready PDF on request"],
    delivery_time: "Depends on design scope",
    status: "Published", visibility: "Published", active: 1, featured: 0, display_order: 2,
  },
  {
    name: "Branding", slug: "branding", category: "Creative",
    short_description: "A complete identity your audience remembers.",
    description: "Brand identity design covering logo usage, colours, typography and guidelines, so your business looks consistent everywhere.",
    long_description: "Branding is more than a logo. We build a complete identity system for your business: logo variations, colour palette, typography, and clear usage guidelines for documents, social media, website and print. The result is a brand that looks the same and professional at every touchpoint.",
    icon: "Fingerprint", image: "",
    features: ["Logo variations and usage", "Colour palette", "Typography selection", "Brand guidelines document", "Social media identity kit", "Document and presentation templates"],
    benefits: ["Recognisable identity", "Consistent look everywhere", "Clear rules for your team", "Professional documents and profiles"],
    technologies: ["Illustrator", "Photoshop", "Figma"],
    deliverables: ["Logo file pack", "Brand guidelines", "Social media kit"],
    delivery_time: "Depends on brand scope",
    status: "Published", visibility: "Published", active: 1, featured: 0, display_order: 3,
  },
];
