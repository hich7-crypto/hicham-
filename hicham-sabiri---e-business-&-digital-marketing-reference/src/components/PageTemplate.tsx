import { motion } from 'motion/react';
import { Mail, Linkedin } from 'lucide-react';
import { PageContent } from '../types';

interface PageTemplateProps {
  content: PageContent;
}

export default function PageTemplate({ content }: PageTemplateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen bg-white pt-32 md:pt-44 px-6 relative overflow-hidden ${content.sections.length > 0 ? 'pb-32' : 'pb-0'}`}
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `radial-gradient(#2b59ff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} 
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <header className={content.sections.length > 0 ? 'mb-32' : 'mb-0'}>
          <div className={`grid grid-cols-1 ${content.hero.image ? 'lg:grid-cols-2 gap-12 items-center' : ''}`}>
            <div>
              {content.hero.badge && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block px-4 py-1.5 bg-blue-50 text-[#2b59ff] text-xs font-bold tracking-widest uppercase rounded-full mb-8"
                >
                  {content.hero.badge}
                </motion.div>
              )}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-gray-900 mb-10 tracking-tight leading-[1.1]"
              >
                {content.hero.title.includes('E-business & Digital Marketing') ? (
                  <>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2b59ff] to-[#8b5cf6]">
                      E-business & Digital Marketing
                    </span>
                    {content.hero.title.split('E-business & Digital Marketing')[1]}
                  </>
                ) : content.hero.title.includes('E-business & Marketing Digital') ? (
                  <>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2b59ff] to-[#8b5cf6]">
                      E-business & Marketing Digital
                    </span>
                    {content.hero.title.split('E-business & Marketing Digital')[1]}
                  </>
                ) : (
                  content.hero.title
                )}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed font-light mb-12"
              >
                {content.hero.subtitle}
              </motion.p>

              {/* Mobile Image - Shown only on small screens, placed above links */}
              {content.hero.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative lg:hidden mb-12"
                >
                  <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                  <img 
                    src={content.hero.image} 
                    alt={content.hero.title}
                    className="relative z-10 w-full max-w-[300px] mx-auto rounded-3xl shadow-2xl shadow-blue-500/20"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )}

              {(content.hero.email || content.hero.linkedin) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-wrap gap-6 items-center"
                >
                  {content.hero.email && (
                    <a 
                      href={`mailto:${content.hero.email}`}
                      className="flex items-center gap-3 text-gray-600 hover:text-[#2b59ff] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                        <Mail size={18} />
                      </div>
                      <span className="text-sm font-medium">{content.hero.email}</span>
                    </a>
                  )}
                  {content.hero.linkedin && (
                    <a 
                      href={content.hero.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-600 hover:text-[#2b59ff] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                        <Linkedin size={18} />
                      </div>
                      <span className="text-sm font-medium">LinkedIn Profile</span>
                    </a>
                  )}
                </motion.div>
              )}
            </div>

            {/* Desktop Image - Hidden on small screens */}
            {content.hero.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative hidden lg:block"
              >
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                <img 
                  src={content.hero.image} 
                  alt={content.hero.title}
                  className="relative z-10 w-full max-w-[400px] mx-auto rounded-3xl shadow-2xl shadow-blue-500/20"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '140px' }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className={`h-2.5 bg-[#2b59ff] rounded-full shadow-lg shadow-blue-500/20 ${content.sections.length > 0 ? 'mt-16' : 'mt-8'}`}
          />
        </header>

        <div className="space-y-40">
          {content.sections.map((section, idx) => (
            <div key={idx} className="relative">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-6 mb-12"
              >
                <span className="text-5xl font-black text-gray-100 select-none">0{idx + 1}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight italic">
                  {section.title}
                </h2>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {section.content.map((p, pIdx) => (
                  <motion.div
                    key={pIdx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: pIdx * 0.1 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className="group bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-2 h-full bg-[#2b59ff] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-gray-600 text-lg leading-relaxed relative z-10">
                      {p}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
