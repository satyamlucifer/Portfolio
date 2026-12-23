import { getBlogs } from "@/utils/get-blogs";
import AboutSection from "./components/homepage/about";
import Blog from "./components/homepage/blog";
import ContactSection from "./components/homepage/contact";
import Education from "./components/homepage/education";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <div suppressHydrationWarning >
      <HeroSection />
      <AboutSection />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      {blogs.length > 0 && <Blog blogs={blogs} />}
      <ContactSection />
    </div>
  )
};