/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { CvModal } from './components/CvModal';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PortfolioView } from './components/PortfolioView';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectItem, ViewId } from './data/portfolioData';

const VALID_VIEWS: ViewId[] = ['home', 'portfolio', 'about', 'contact'];

function getInitialView(): ViewId {
  const hash = window.location.hash.replace('#', '') as ViewId;
  return VALID_VIEWS.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [prefilledTopic, setPrefilledTopic] = useState('');

  const navigate = useCallback((view: ViewId) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialView();
      setActiveView(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleDiscussProject = useCallback(
    (projectTitle: string) => {
      setPrefilledTopic(projectTitle);
      navigate('contact');
    },
    [navigate]
  );

  const handleClearTopic = useCallback(() => {
    setPrefilledTopic('');
  }, []);

  const isHome = activeView === 'home';

  return (
    <div
      className={`min-h-screen flex flex-col justify-between bg-pure-alabaster pb-16 lg:pb-0 ${
        isHome ? 'lg:h-[100dvh] lg:max-h-[100dvh] lg:overflow-hidden' : ''
      }`}
    >
      <Header activeView={activeView} onNavigate={navigate} />

      {activeView === 'home' && (
        <HomeView onNavigate={navigate} onOpenCv={() => setIsCvOpen(true)} />
      )}
      {activeView === 'portfolio' && (
        <PortfolioView
          onSelectProject={setSelectedProject}
          onDiscussProject={handleDiscussProject}
        />
      )}
      {activeView === 'about' && <AboutView />}
      {activeView === 'contact' && (
        <ContactView prefilledTopic={prefilledTopic} onClearTopic={handleClearTopic} />
      )}

      <MobileBottomNav activeView={activeView} onNavigate={navigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscuss={handleDiscussProject}
      />

      <CvModal open={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}
