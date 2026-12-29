import { useEffect } from "react";

const BASE = "ElyvoraTech";

const TITLES: Record<string, string> = {
  "/": `${BASE}. Software House | Web, Mobile, AI & Cloud`,
  "/about": `About Us. ${BASE}`,
  "/services": `Services. ${BASE}`,
  "/portfolio": `Portfolio. ${BASE}`,
  "/technologies": `Technologies. ${BASE}`,
  "/team": `Our Team. ${BASE}`,
  "/careers": `Careers. ${BASE}`,
  "/blog": `Blog. ${BASE}`,
  "/contact": `Contact. ${BASE}`,
  "/privacy-policy": `Privacy Policy. ${BASE}`,
  "/terms-and-conditions": `Terms and Conditions. ${BASE}`,
  "/admin": `Admin. ${BASE}`,
};

export function usePageTitle(pathname: string) {
  useEffect(() => {
    const detailTitles: [string, string][] = [["/blog/", "Blog"], ["/services/", "Services"], ["/portfolio/", "Portfolio"], ["/team/", "Our Team"], ["/technologies/", "Technologies"], ["/careers/", "Careers"]];
    const detail = detailTitles.find(([prefix]) => pathname.startsWith(prefix));
    document.title = TITLES[pathname] ?? (detail ? `${detail[1]}. ${BASE}` : pathname.startsWith("/admin") ? TITLES["/admin"] : `Page Not Found. ${BASE}`);
  }, [pathname]);
}
