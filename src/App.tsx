import { useEffect, useState } from 'react';
import { profile, type ProjectItem } from './data/profile';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Experience } from './components/Experience';
import { Capabilities } from './components/Capabilities';
import { Footer } from './components/Footer';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

const THEME_KEY = 'nl-portfolio-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0B1120' : '#FAFAFA');
    }
  }, [theme]);

  const handleSelectProjectById = (projectId: string) => {
    const match = profile.projects.find((item) => item.id === projectId) ?? null;
    setSelectedProject(match);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main id="main-content">
        <Hero onSelectProject={handleSelectProjectById} />
        <SelectedWork onSelectProject={setSelectedProject} />
        <Experience />
        <Capabilities />
      </main>

      <Footer />

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
