import { Link } from 'react-router-dom';
import { Language } from '../types';

interface NotFoundProps {
  lang: Language;
}

const COPY: Record<Language, { title: string; subtitle: string; cta: string }> = {
  en: {
    title: '404 — Page not found',
    subtitle: "The page you're looking for doesn't exist or has moved.",
    cta: 'Back to home',
  },
  fr: {
    title: '404 — Page introuvable',
    subtitle: "La page que vous recherchez n'existe pas ou a été déplacée.",
    cta: "Retour à l'accueil",
  },
};

export default function NotFound({ lang }: NotFoundProps) {
  const t = COPY[lang];
  return (
    <div className="min-h-screen bg-white pt-40 pb-32 px-6 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">{t.title}</h1>
      <p className="text-lg text-gray-500 max-w-xl mb-10">{t.subtitle}</p>
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-[#2b59ff] text-white font-bold hover:bg-[#1a44ff] transition-all"
      >
        {t.cta}
      </Link>
    </div>
  );
}
