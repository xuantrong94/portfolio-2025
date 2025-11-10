import Greeting from '@/components/Greeting';
import AboutSection from '@/components/sections/AboutSection';
import ContactSection from '@/components/sections/ContactSection';
import HeroSection from '@/components/sections/HeroSection';
import ProjectSection from '@/components/sections/ProjectSection';
import TapeSection from '@/components/sections/TapeSection';

export default function Home() {
  return (
    <div className="">
      <Greeting />
      <HeroSection />
      <ProjectSection />
      <TapeSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
