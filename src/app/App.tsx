import React, { useState, useEffect } from 'react';
import { Navbar } from '@/shared/components/layout/Navbar/Navbar';
import { Footer } from '@/shared/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { AlumniPage } from '@/pages/AlumniPage';
import { DesignPreviewPage } from '@/pages/DesignPreviewPage';
import { PROJECTS } from '@/features/projects/data/projects';
import { Project } from '@/features/projects/types';
import { DebugProvider } from '@/app/providers/DebugProvider';
import { DebugOverlay } from '@/shared/components/ui/DebugOverlay';

export const AppContent: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');

  // Handle Dark Mode
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.removeAttribute('data-theme');
    }
  }, [isDark]);

  // Handle Multilingual Language Tag
  useEffect(() => {
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Scroll to top on navigation
  const handleNavigate = (path: string) => {
    if (path.startsWith('/#')) {
      const id = path.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setCurrentPath(path);
    setSelectedProjectSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project) => {
    setCurrentPath('/projects');
    setSelectedProjectSlug(project.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen flex flex-col bg-base text-content-primary transition-colors">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
      />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
          />
        )}

        {currentPath === '/projects' && (
          <ProjectsPage
            projects={PROJECTS}
            selectedProjectSlug={selectedProjectSlug}
            onSelectProjectSlug={setSelectedProjectSlug}
          />
        )}

        {currentPath === '/alumni' && <AlumniPage />}

        {currentPath === '/design-preview' && <DesignPreviewPage />}
      </main>

      <Footer />
      <DebugOverlay />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <DebugProvider>
      <AppContent />
    </DebugProvider>
  );
};

export default App;
