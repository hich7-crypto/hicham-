import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { CONTENT } from '../constants';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const nav = CONTENT[lang].nav;

  const navItems = [
    { path: '/', label: nav.home },
    { path: '/ebusiness', label: nav.ebusiness },
    { path: '/marketing', label: nav.marketing },
  ];

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white md:bg-white/80 md:backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 h-20 md:h-20 flex items-center transition-all duration-300">
        {/* Logo - Left */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="relative z-50 flex items-center">
            <img 
              src="https://blogger.googleusercontent.com/img/a/AVvXsEhUcyB4TrDLEFIlXYYBBqKHRY4kX7x-sWIKQkbC1FRouziREnPDoyyZmguA2AKj4gt8JPGCrXWBNaw4D-hKjMtGzuwaBU2UgUezhVE4ZM2R7NhT91xStHgcUo2jdmTFooNKbALEVl7Fm9I_LtGo19rB78O3bkPhxpIAVSpORcLFecQTYPoAIsHc_M70x4mQ" 
              alt="Hicham SABIRI" 
              className="h-12 md:h-12 w-auto object-contain transition-all"
              referrerPolicy="no-referrer"
            />
          </Link>
        </div>

        {/* Navigation Links - Center */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-[#2b59ff] ${
                  location.pathname === item.path ? 'text-[#2b59ff]' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Language & Menu - Right */}
        <div className="flex-1 flex justify-end items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-[#2b59ff] text-white hover:bg-[#1a44ff] transition-all text-[10px] md:text-xs font-bold shadow-lg shadow-blue-500/20 relative z-50"
          >
            <Globe size={12} className="md:w-[14px] md:h-[14px]" />
            {lang.toUpperCase()}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-600 hover:text-[#2b59ff] transition-colors md:hidden relative z-50"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-40 pt-24 px-6 md:hidden"
          >
            <ul className="space-y-6">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`text-2xl font-bold block ${
                      location.pathname === item.path ? 'text-[#2b59ff]' : 'text-gray-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
