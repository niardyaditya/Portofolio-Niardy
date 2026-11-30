import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechStackSection } from './components/TechStackSection';
import { SkillMatrixSection } from './components/SkillMatrixSection';
import { WorksSection } from './components/WorksSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { LifeLogsSection } from './components/LifeLogsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0d1117] text-gray-950 dark:text-[#e6edf3]">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />
      <main className="w-full relative">
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <SkillMatrixSection />
        <WorksSection />
        <EducationExperienceSection />
        <LifeLogsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
