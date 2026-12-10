/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { GetStartedModal } from './components/ui/GetStartedModal';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { NewsArticlePage } from './pages/NewsArticlePage';
import { NewsPage } from './pages/NewsPage';
import { SolutionsPage } from './pages/SolutionsPage';

function PageView() {
  const { currentPath, routeState } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/solutions':
        return <SolutionsPage />;
      case '/impact':
        return <ImpactPage />;
      case '/get-involved':
        return <GetInvolvedPage />;
      case '/contact':
        return <ContactPage />;
      case '/news':
        return routeState?.slug ? <NewsArticlePage /> : <NewsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={currentPath}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        {renderPage()}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#172B43]">
          <Navbar />
          <PageView />
          <Footer />
          <GetStartedModal />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
