import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { BeyondWorkSection } from './components/BeyondWorkSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { fetchPortfolioData } from './firebase/portfolioService';
import type { PortfolioData } from './types/portfolio';
import { summarizeInternshipProgress } from './utils/portfolioLogic';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [isSeededInFirestore, setIsSeededInFirestore] = useState(false);
  const [showAdmin, setShowAdmin] = useState(() => window.location.hash === '#admin');
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );

  const loadPortfolio = useCallback(async () => {
    const result = await fetchPortfolioData();
    setPortfolio(result.data);
    setIsSeededInFirestore(result.isSeededInFirestore);
  }, []);

  useEffect(() => {
    void loadPortfolio();
  }, [loadPortfolio]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setShowAdmin(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('sg-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage write restriction
      }
      return next;
    });
  };

  const openAdmin = () => {
    setShowAdmin(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const internshipSummary = useMemo(
    () => summarizeInternshipProgress(portfolio.internshipDepartments),
    [portfolio.internshipDepartments]
  );

  return (
    <ErrorBoundary>
      {showAdmin ? (
        <AdminDashboard
          data={portfolio}
          isSeededInFirestore={isSeededInFirestore}
          onRefresh={loadPortfolio}
          onClose={closeAdmin}
        />
      ) : (
        <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#121417] text-[#202124] dark:text-[#F1F2F0] transition-colors duration-200">
          <Navbar
            name={portfolio.settings.name}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
          />
          <main>
            <HeroSection
              settings={portfolio.settings}
              completedDepartments={internshipSummary.completed}
            />
            <AboutSection settings={portfolio.settings} />
            <EducationSection education={portfolio.education} />
            <ExperienceSection
              departments={portfolio.internshipDepartments}
              logbookUrl={portfolio.settings.logbookUrl}
            />
            <ProjectsSection projects={portfolio.projects} />
            <SkillsSection skills={portfolio.skills} />
            <CertificationsSection
              certifications={portfolio.certifications}
              onOpenAdmin={openAdmin}
            />
            <AchievementsSection achievements={portfolio.achievements} />
            <BeyondWorkSection interests={portfolio.interests} />
            <ResumeSection
              settings={portfolio.settings}
              education={portfolio.education}
            />
            <ContactSection settings={portfolio.settings} />
          </main>
          <Footer name={portfolio.settings.name} onOpenAdmin={openAdmin} />
        </div>
      )}
    </ErrorBoundary>
  );
}
