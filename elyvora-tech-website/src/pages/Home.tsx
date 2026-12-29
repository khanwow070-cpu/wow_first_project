import { Hero } from "../sections/home/Hero";
import { Stats } from "../sections/home/Stats";
import { Services } from "../sections/home/Services";
import { AboutTeaser } from "../sections/home/AboutTeaser";
import { WhyChoose } from "../sections/home/WhyChoose";
import { Process } from "../sections/home/Process";
import { FeaturedWork } from "../sections/home/FeaturedWork";
import { TechPreview } from "../sections/home/TechPreview";
import { TeamPreview } from "../sections/home/TeamPreview";
import { Founder } from "../sections/home/Founder";
import { Testimonials } from "../sections/home/Testimonials";
import { BlogPreview } from "../sections/home/BlogPreview";
import { HomeCTA } from "../sections/home/HomeCTA";

export default function Home() {
  return (
    <div className="home-page bg-white text-charcoal">
      <Hero />
      <Stats />
      <Services />
      <AboutTeaser />
      <WhyChoose />
      <Process />
      <FeaturedWork />
      <TechPreview />
      <TeamPreview />
      <Founder />
      <Testimonials />
      <BlogPreview />
      <HomeCTA />
    </div>
  );
}
