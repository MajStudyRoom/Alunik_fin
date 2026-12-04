/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { MainPage } from './components/MainPage';
import { CheckoutPage } from './components/CheckoutPage';

type PageRoute = 'main' | 'checkout';

function getInitialRoute(): PageRoute {
  if (typeof window !== 'undefined' && window.location.hash === '#checkout') {
    return 'checkout';
  }
  return 'main';
}

export default function App() {
  const [page, setPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#checkout' ? 'checkout' : 'main');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (next: PageRoute) => {
    setPage(next);
    if (typeof window !== 'undefined') {
      if (next === 'checkout') {
        window.history.pushState(null, '', '#checkout');
      } else {
        window.history.pushState(null, '', window.location.pathname || '/');
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }
        }}
      >
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: 'easeInOut' }}
        >
          {page === 'checkout' ? (
            <CheckoutPage onBackHome={() => navigateTo('main')} />
          ) : (
            <MainPage onBuyClick={() => navigateTo('checkout')} />
          )}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
