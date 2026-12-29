export type BlogBlockType = "heading" | "paragraph" | "quote" | "list" | "image";
export type BlogBlock = {
  id?: string;
  type: BlogBlockType;
  text?: string;
  level?: 2 | 3;
  items?: string[];
  src?: string;
  caption?: string;
};
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  authorRole: string;
  tags: string[];
  blocks: BlogBlock[];
  featured?: boolean;
};
export const blogPosts: BlogPost[] = [];
export const blogCategories = ["All", "Web Development", "AI", "Mobile Apps", "Cybersecurity", "UI/UX", "Video Editing", "Graphic Designing", "Branding", "Programming", "Software Trends"];
