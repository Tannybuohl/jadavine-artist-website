/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import { PageCurtain, initGlobalSafetyFallback } from './components/animations';

export default function App() {
  const getPageFromHash = (): string => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (['home', 'music', 'about', 'connect'].includes(hash)) {
      return hash;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<string>(getPageFromHash);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  useEffect(() => {
    initGlobalSafetyFallback();

    const handleHashChange = () => {
      const newPage = getPageFromHash();
      if (newPage !== currentPage) {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentPage(newPage);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }, 200);
        setTimeout(() => setIsTransitioning(false), 600);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.location.hash = page;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 200);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#171310] text-[#F5EEDD] flex flex-col font-sans selection:bg-[#D9A441] selection:text-[#171310]">
      {/* Page Wipe Curtain */}
      <PageCurtain isTransitioning={isTransitioning} />

      {/* Top Bar Contract Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className="flex-1 w-full overflow-hidden">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'music' && <MusicPage />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'connect' && <ConnectPage />}
      </main>

      {/* Unified Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
