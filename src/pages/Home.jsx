import { Themetoggle } from "../Components/Themetoggle";
import { StarBackground } from "../Components/StarBackground";
import { Navbar } from "../Components/Navbar";
import { HeroSection } from "../Components/HeroSection";
import { AboutMe } from "../Components/AboutMe";
import { SkillSection } from "../Components/SkillSection";
import { Projects } from "../Components/Projects";
import { ContactSection } from "../Components/Contactsection";
export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* THEME TOGGLE */}
      <Themetoggle />
      {/* backgroung Effects*/}
      <StarBackground />
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutMe />
        <SkillSection />
        <Projects />
        <ContactSection/>
      </main>
      {/* Footer */}
    </div>
  );
};
