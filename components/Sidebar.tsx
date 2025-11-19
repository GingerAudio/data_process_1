import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'intro', label: '1. מבוא לניתוח נתונים' },
  { id: 'sheets', label: '2. מדריך Google Sheets' },
  { id: 'excel', label: '3. מדריך Excel' },
  { id: 'summary', label: 'סיכום ומונחים' },
];

export const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  // Optimized scroll spy
  useEffect(() => {
    let timeoutId: number;
    
    const handleScroll = () => {
      if (timeoutId) return;
      
      timeoutId = window.setTimeout(() => {
        const scrollPosition = window.scrollY + 200; 
        const sections = NAV_ITEMS.map(item => document.getElementById(item.id));

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          if (section && section.offsetTop <= scrollPosition) {
            setActiveSection(NAV_ITEMS[i].id);
            break;
          }
        }
        timeoutId = 0;
      }, 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 bg-primary-600 text-white p-4 rounded-full shadow-lg md:hidden hover:bg-primary-700 transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 right-0 h-screen w-72 bg-white border-l border-slate-200 shadow-xl transform transition-transform duration-300 z-40
        md:translate-x-0 md:sticky md:top-0 md:h-screen md:shadow-none md:z-auto
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-10 text-primary-700">
            <div className="bg-primary-100 p-2 rounded-lg">
              <BookOpen size={24} />
            </div>
            <span className="font-bold text-lg leading-tight">מדריך למידה<br/><span className="text-sm font-normal text-slate-500">ניתוח נתונים</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-right block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-500' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              פותח עבור סדנת ניתוח נתונים
            </p>
          </div>
        </div>
      </aside>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};