import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './views/Home';
import { ProjectsHub } from './views/ProjectsHub';
import { AlumniHub } from './views/AlumniHub';
import { DesignPreview } from './views/DesignPreview';
import { PROJECTS } from './data/projects';
import { Project } from './types';

import { DebugProvider } from './context/DebugContext';
import { DebugOverlay } from './components/DebugOverlay';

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
      {/* Shared Layout: Header & Navigation */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPath === '/' && (
          <Home
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
          />
        )}

        {currentPath === '/projects' && (
          <ProjectsHub
            projects={PROJECTS}
            selectedProjectSlug={selectedProjectSlug}
            onSelectProjectSlug={setSelectedProjectSlug}
          />
        )}

        {currentPath === '/alumni' && <AlumniHub />}

        {currentPath === '/design-preview' && <DesignPreview />}
      </main>

      {/* Shared Layout: Footer */}
      <Footer />

      {/* Developer Debug Overlay */}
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
