import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTemplate from './components/PageTemplate';
import NotFound from './components/NotFound';
import { Language } from './types';
import { CONTENT } from './constants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes({ lang }: { lang: Language }) {
  const location = useLocation();
  const content = CONTENT[lang];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<PageTemplate content={content.home} />} />
          <Route path="/ebusiness" element={<PageTemplate content={content.ebusiness} />} />
          <Route path="/marketing" element={<PageTemplate content={content.marketing} />} />
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  // Keep the <html lang="..."> attribute in sync with the language the
  // visitor has selected. This matters for accessibility (screen readers)
  // and for search engines / translation tools that rely on it to know
  // which language the visible content is actually in.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Router>
      <div className="min-h-screen bg-[#0a192f] selection:bg-[#233554] selection:text-[#64ffda]">
        <ScrollToTop />
        <Header lang={lang} setLang={setLang} />
        <main>
          <AnimatedRoutes lang={lang} />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
