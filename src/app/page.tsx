import Navbar              from "@/components/Navbar";
import Hero                from "@/components/Hero";
import AboutSection        from "@/components/sections/AboutSection";
import SkillsSection       from "@/components/sections/SkillsSection";
import ProjectsSection     from "@/components/sections/ProjectsSection";
import EducationSection    from "@/components/sections/EducationSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import LeadershipSection   from "@/components/sections/LeadershipSection";
import MakerSection        from "@/components/sections/MakerSection";
import ContactSection      from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <AchievementsSection />
        <LeadershipSection />
        <MakerSection />
        <ContactSection />
      </main>

      <footer
        className="py-8 text-center"
        style={{ borderTop: "3px solid #1e1e4a", background: "#07071a" }}
      >
        <p className="font-pixel text-[6px] text-gray-700 tracking-widest">
          JINATTA SRIBOONJAREANCHAI — BUILT WITH NEXT.JS + TAILWIND + R3F
        </p>
        <p className="font-pixel text-[5px] text-[#1e1e4a] mt-2">
          &lt;/BETA&gt; 2025
        </p>
      </footer>
    </>
  );
}
