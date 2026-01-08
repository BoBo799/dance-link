
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  currentView?: string;
  setView?: (view: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'talent', zh: '艺术家', en: 'TALENT' },
    { id: 'about', zh: '理念', en: 'PHILOSOPHY' },
    { id: 'curate', zh: '策展', en: 'CURATE' },
    { id: 'concierge', zh: '礼宾', en: 'CONCIERGE' },
  ];

  const handleNavClick = (id: string) => {
    if (setView) {
      setView(id === 'concierge' ? 'home' : id);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-8 md:px-16 py-8 flex justify-between items-center ${scrolled ? 'bg-white/95 backdrop-blur-md py-4 border-b border-black/5 shadow-sm' : 'bg-transparent'}`}>
      {/* Logo with YU Branding */}
      <div 
        className="flex items-center gap-4 cursor-pointer group"
        onClick={() => setView?.('home')}
      >
        <div className="flex flex-col items-center">
          <span className="text-2xl font-serif font-light tracking-[0.2em] text-black">YU</span>
          <span className="text-[10px] text-gold -mt-1 font-bold">毓</span>
        </div>
        <div className="h-8 w-[1px] bg-black/10 mx-1"></div>
        <div className="text-lg font-serif tracking-[0.15em] uppercase text-black font-bold">
          DANCE<span className="text-gold">LINK</span>
        </div>
      </div>
      
      {/* Centered Navigation */}
      <div className="hidden lg:flex space-x-12 xl:space-x-16 text-[9px] tracking-[0.25em] uppercase font-bold">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`transition-all flex flex-col items-center group ${currentView === item.id ? 'text-gold' : 'text-black/80 hover:text-gold'}`}
          >
            <span>{item.zh}</span>
            <span className={`text-[7px] font-medium tracking-[0.15em] mt-0.5 transition-opacity ${currentView === item.id ? 'opacity-100' : 'opacity-30 group-hover:opacity-60'}`}>
              {item.en}
            </span>
          </button>
        ))}
      </div>

      {/* Login Button */}
      <div className="flex items-center">
        <button className="text-[9px] tracking-[0.2em] uppercase border border-black/10 px-8 py-2.5 hover:border-gold hover:text-gold transition-all duration-500 text-black font-bold bg-white/50 backdrop-blur-sm">
          登录 / LOGIN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
