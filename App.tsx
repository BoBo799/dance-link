
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import PortfolioGrid from './components/PortfolioGrid';
import RFPFlow from './components/RFPFlow';

type ViewType = 'home' | 'talent' | 'curate' | 'about';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleViewChange = (view: ViewType) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setIsTransitioning(false);
    }, 400);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="animate-in fade-in duration-1000">
            <Hero setView={handleViewChange} />
            <Stats />
            <PhilosophySection setView={handleViewChange} />
            <CuratorManifesto />
            <PartnershipSection />
            <ProcessSection setView={handleViewChange} />
            <JournalSection />
          </div>
        );
      case 'talent':
        return (
          <div className="animate-in fade-in duration-700">
            <div className="pt-24 bg-white">
              <PortfolioGrid onInquire={() => handleViewChange('curate')} />
            </div>
          </div>
        );
      case 'curate':
        return (
          <div className="animate-in fade-in duration-700">
            <div className="pt-24 min-h-screen bg-[#FAFAFA]">
              <RFPFlow />
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="animate-in fade-in duration-700">
            <div className="pt-24 min-h-screen bg-white">
               <PhilosophySection isFullPage setView={handleViewChange} />
               <CuratorManifesto />
            </div>
          </div>
        );
      default:
        return <Hero setView={handleViewChange} />;
    }
  };

  return (
    <main className={`min-h-screen relative bg-white transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      <Navbar currentView={currentView} setView={handleViewChange} />
      
      {renderView()}

      <footer className="bg-white py-24 px-8 md:px-16 border-t border-black/[0.03]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => handleViewChange('home')}>
             <div className="flex flex-col items-center">
              <span className="text-3xl font-serif font-light tracking-[0.2em] text-black">YU</span>
              <span className="text-[12px] text-gold -mt-1 font-bold">毓</span>
            </div>
            <div className="h-10 w-[1px] bg-black/10"></div>
            <div className="text-2xl font-serif uppercase tracking-tighter text-black">
              Dance<span className="text-gold">Link</span>
            </div>
          </div>
          
          <div className="flex space-x-12 text-[10px] tracking-[0.4em] uppercase text-black/30 font-bold">
            <a href="#" className="hover:text-gold transition-colors">Social</a>
            <a href="#" className="hover:text-gold transition-colors">Vimeo</a>
            <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
          </div>
          
          <p className="text-[10px] tracking-widest uppercase text-black/20 font-medium">
            © 2024 YU | DANCE-LINK. ART OF CONNECTION.
          </p>
        </div>
      </footer>
    </main>
  );
};

const PhilosophySection: React.FC<{ isFullPage?: boolean; setView: (v: ViewType) => void }> = ({ isFullPage, setView }) => (
  <section className={`py-32 px-8 md:px-16 bg-white ${isFullPage ? 'min-h-[80vh] flex items-center' : ''}`}>
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20">
      <div className="w-full md:w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1000&auto=format&fit=crop" 
          alt="Artistry" 
          className="w-full aspect-[4/5] object-cover soft-shadow border border-black/[0.03] grayscale-[0.2]"
        />
        <div className="absolute -bottom-6 -left-6 bg-gold text-white p-8 hidden md:block">
          <p className="text-[10px] tracking-[0.5em] uppercase font-bold">Pure Art / 纯粹</p>
        </div>
      </div>
      
      <div className="w-full md:w-1/2">
        <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-[1.1] text-black">
          Sensory <br />
          <span className="text-gold italic font-light">Expansion.</span>
        </h2>
        
        <div className="space-y-12">
          <div className="group">
            <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-3">Precision / 极致</p>
            <p className="text-sm font-light text-black/40 leading-relaxed uppercase tracking-widest">
              Every frame is a curated microcosm of vision.<br />
              每一帧，皆是品牌愿景的缩影。
            </p>
          </div>
          
          <div className="group">
            <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-3">Impact / 影响</p>
            <p className="text-sm font-light text-black/40 leading-relaxed uppercase tracking-widest">
              Redefining visual borders through movement.<br />
              以肢体律动重塑视觉边界。
            </p>
          </div>
        </div>

        {!isFullPage && (
          <button 
            onClick={() => setView('about')}
            className="mt-16 text-[10px] tracking-[0.6em] uppercase border-b border-gold pb-2 hover:text-gold transition-colors font-bold text-black"
          >
            Our Values / 核心理念
          </button>
        )}
      </div>
    </div>
  </section>
);

const CuratorManifesto: React.FC = () => (
  <section className="py-40 px-8 md:px-16 bg-[#0A0A0A] text-white relative overflow-hidden">
    {/* Subtle text watermark */}
    <div className="absolute top-0 right-0 text-[300px] font-serif font-bold text-white/[0.02] leading-none select-none pointer-events-none translate-x-20 -translate-y-20">
      毓
    </div>
    
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-24 items-center relative z-10">
      <div className="w-full md:w-5/12">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" 
            alt="YU - The Curator" 
            className="w-full aspect-[3/4] object-cover grayscale brightness-90 border border-white/5"
          />
          {/* Badge is now static rotate-45 instead of animate-spin-slow */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-gold/30 flex items-center justify-center rotate-45 bg-[#0A0A0A]/50 backdrop-blur-sm">
             <div className="text-gold text-4xl font-serif -rotate-45">毓</div>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-7/12">
        <span className="text-gold text-[10px] tracking-[0.8em] uppercase font-bold mb-8 block">The Visionary / 主理人</span>
        <h3 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">
          "舞蹈不是表演，<br />
          <span className="italic font-light text-gold/80">而是品牌灵魂的呼吸。"</span>
        </h3>
        
        <p className="text-lg font-light text-white/50 leading-loose uppercase tracking-[0.1em] mb-12 max-w-lg">
          YU 致力于在全球范围内发掘极具天赋的肢体艺术家，将纯粹的艺术表达转化为奢侈品牌独有的感官叙事。在她的视角中，“毓”不仅是名字，更是一种滋养：滋养创意，滋养美学，滋养连接。
        </p>
        
        <div className="pt-10 border-t border-white/10 flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-2xl font-serif tracking-[0.4em]">YU / 毓</span>
            <span className="text-[9px] tracking-[0.2em] text-white/30 uppercase mt-1">Founder & Creative Director</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PartnershipSection: React.FC = () => (
  <section className="py-32 px-8 md:px-16 bg-[#F9F9F9]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <span className="text-[10px] tracking-[0.6em] text-gold uppercase font-bold mb-4 block">Trusted By / 合作伙伴</span>
        <h2 className="text-4xl md:text-6xl font-serif text-black">全球顶尖品牌之选</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-16 gap-x-12 grayscale opacity-30 hover:grayscale-0 transition-all duration-700">
        {['VOGUE', 'CARTIER', 'CHANEL', 'TESLA', 'HERMES', 'BMW', 'DIOR', 'AMAN', 'VIMEO', 'LVMH'].map(brand => (
          <div key={brand} className="flex items-center justify-center h-12">
            <span className="text-xl md:text-2xl font-serif tracking-[0.3em] font-medium text-black">{brand}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProcessSection: React.FC<{ setView: (v: ViewType) => void }> = ({ setView }) => (
  <section className="py-32 px-8 md:px-16 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-24 items-center">
        <div className="lg:w-1/3">
          <span className="text-gold text-[10px] tracking-[0.5em] uppercase font-bold mb-6 block">The Workflow / 策展流程</span>
          <h2 className="text-5xl font-serif mb-10 text-black leading-tight">从灵感<br />到登场。</h2>
          <p className="text-sm text-black/40 leading-relaxed uppercase tracking-widest mb-12">
            We bridge the gap between creative vision and technical execution.<br />
            我们填合了创意构思与技术执行之间的鸿沟。
          </p>
          <button 
            onClick={() => setView('curate')}
            className="px-12 py-4 bg-black text-white text-[10px] tracking-[0.4em] uppercase font-bold hover:bg-gold transition-all"
          >
            Start Curation / 开始策展
          </button>
        </div>
        
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { step: '01', title: 'Consultation / 咨询', desc: '与 YU 深入探讨品牌身份与核心讯息。' },
            { step: '02', title: 'Curation / 匹配', desc: 'AI 与主理人共同甄选全球精英舞者。' },
            { step: '03', title: 'Production / 制作', desc: '创意执导、灯光以及舞台舞美设计。' },
            { step: '04', title: 'Execution / 交付', desc: '在全球任何舞台实现无瑕的表演交付。' }
          ].map(item => (
            <div key={item.step} className="p-10 border border-black/[0.03] bg-[#FAFAFA] hover:bg-white transition-all duration-500 group">
              <span className="text-gold text-2xl font-serif italic mb-6 block group-hover:translate-x-2 transition-transform">{item.step}</span>
              <h4 className="text-[12px] tracking-widest uppercase font-bold mb-4 text-black">{item.title}</h4>
              <p className="text-[11px] text-black/30 font-light leading-relaxed uppercase tracking-widest">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const JournalSection: React.FC = () => (
  <section className="py-32 px-8 md:px-16 bg-black text-white">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-20">
      <div className="max-w-xl">
        <span className="text-gold text-[10px] tracking-[0.6em] uppercase font-bold mb-6 block">Journal / 舞蹈志</span>
        <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">订阅我们的艺术动态</h2>
        <p className="text-sm text-white/40 font-light leading-loose uppercase tracking-[0.2em]">
          Join our exclusive circle for insights into the future of luxury performance and artistic movement.<br />
          加入我们的私享圈子，洞察奢侈品表演与艺术运动的未来。
        </p>
      </div>
      
      <div className="w-full lg:w-auto">
        <form className="flex flex-col md:flex-row gap-4 w-full">
          <input 
            type="email" 
            placeholder="EMAIL ADDRESS / 邮箱地址" 
            className="bg-transparent border-b border-white/20 py-4 px-2 text-[10px] tracking-widest outline-none focus:border-gold transition-colors md:w-80"
          />
          <button className="px-10 py-4 bg-white text-black text-[10px] tracking-[0.4em] uppercase font-bold hover:bg-gold hover:text-white transition-all">
            Join / 加入
          </button>
        </form>
      </div>
    </div>
  </section>
);

export default App;
