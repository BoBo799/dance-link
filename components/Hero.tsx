
import React from 'react';

interface HeroProps {
  setView?: (view: any) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white">
      {/* Background Motion Layer - Abstract Ethereal Flow */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-110 transition-opacity duration-[3000ms] grayscale brightness-[1.1] contrast-[1.05]"
          poster="https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2000&auto=format&fit=crop"
        >
          {/* Using an extremely minimalist, high-key abstract flowing silk video for maximum elegance and zero distraction */}
          <source src="https://player.vimeo.com/external/517090025.hd.mp4?s=59469275143a492040b190f898f04b2a883738f71&profile_id=175" type="video/mp4" />
        </video>
        
        {/* Refined Luxury Overlays - Softening the background to prioritize text */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/20 to-white/95"></div>
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 text-center max-w-6xl px-6 flex flex-col items-center">
        {/* Personalized Branding Badge - Establishing Authority */}
        <div className="mb-14 flex flex-col items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="text-[10px] tracking-[0.8em] uppercase text-black/40 font-bold">
            Curated by
          </span>
          <div className="flex items-center gap-3">
             <span className="text-xl font-serif tracking-[0.3em] text-gold font-light">YU</span>
             <span className="text-lg text-gold font-bold">毓</span>
          </div>
        </div>
        
        {/* Master Headline - High-contrast typography for maximum presence */}
        <h1 className="text-[64px] md:text-[90px] lg:text-[110px] xl:text-[140px] font-serif leading-[0.82] text-black tracking-tighter mb-16 select-none animate-in fade-in zoom-in-95 duration-1000 delay-200">
          <span className="block font-bold">Capture the</span>
          <span className="block text-gold italic font-light mt-4">Fleeting Spirit.</span>
        </h1>
        
        {/* Description Text - Clean, balanced, and evocative */}
        <div className="mb-24 space-y-3 opacity-40 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <p className="text-[11px] md:text-[13px] tracking-[0.5em] uppercase font-bold text-black">
            ELITE EXPRESSION / 极致表达
          </p>
          <p className="text-[11px] md:text-[13px] tracking-[0.5em] uppercase font-bold text-black">
            LUXURY STORYTELLING / 奢品叙事
          </p>
        </div>

        {/* Call to Actions - Architectural buttons for a definitive finish */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full max-w-xl lg:max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          <button 
            onClick={() => setView?.('talent')}
            className="w-full md:flex-1 py-5 bg-black text-white text-[11px] tracking-[0.5em] uppercase font-bold transition-all duration-500 hover:bg-gold hover:translate-y-[-2px] shadow-2xl shadow-black/10 active:scale-95"
          >
            DISCOVER / 探索
          </button>
          
          <button 
            onClick={() => setView?.('curate')}
            className="w-full md:flex-1 py-5 bg-white text-black text-[11px] tracking-[0.5em] uppercase font-bold transition-all duration-500 hover:translate-y-[-2px] border border-black/10 hover:border-gold hover:text-gold active:scale-95"
          >
            PARTNER / 合作
          </button>
        </div>
      </div>

      {/* Vertical Axis Anchor */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-[1px] bg-black/10"></div>
    </section>
  );
};

export default Hero;
