
import React, { useState } from 'react';
import { StyleType } from '../types';
import { getSmartMatchAnalysis } from '../services/geminiService';

const RFPFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [styles, setStyles] = useState<StyleType[]>([]);
  const [budget, setBudget] = useState<[number, number]>([5000, 20000]);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const toggleStyle = (style: StyleType) => {
    setStyles(prev => prev.includes(style) ? prev.filter(s => s !== style) : [...prev, style]);
  };

  const handleMatch = async () => {
    setLoading(true);
    const result = await getSmartMatchAnalysis({
      style: styles,
      location: 'Shanghai, CN',
      count: 3,
      budget: budget
    });
    setAnalysis(result);
    setLoading(false);
    setStep(3);
  };

  const styleLabels: Record<string, { zh: string, en: string }> = {
    [StyleType.AVANT_GARDE]: { zh: '先锋艺术', en: 'Avant-garde' },
    [StyleType.ELEGANT]: { zh: '优雅典范', en: 'Elegant' },
    [StyleType.TENSION]: { zh: '肢体张力', en: 'Tension' }
  };

  return (
    <section id="rfp" className="py-24 bg-[#FAFAFA] px-8 md:px-16 border-t border-black/5">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-4 font-semibold">Curate Your Next Spectacle | 为您的下一场庆典策展</p>
          <h2 className="text-4xl md:text-6xl font-serif text-black">策划您的下一场盛宴</h2>
          <div className="w-8 h-[1px] bg-gold mx-auto mt-6 opacity-40"></div>
        </div>

        <div className="bg-white soft-shadow p-10 md:p-16 relative min-h-[480px] flex flex-col justify-center border border-black/5">
          {step === 1 && (
            <div className="animate-in fade-in duration-700">
              <h3 className="text-xl font-serif mb-12 text-center text-black/80">Step 01 / 定义艺术风格 Define Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.values(StyleType).map(style => (
                  <button 
                    key={style}
                    onClick={() => toggleStyle(style)}
                    className={`py-8 px-4 border transition-all duration-500 text-[10px] tracking-widest uppercase font-medium flex flex-col items-center gap-1 ${styles.includes(style) ? 'border-gold bg-gold/5 text-gold' : 'border-black/5 hover:border-black/20 text-black/40'}`}
                  >
                    <span>{styleLabels[style].zh}</span>
                    <span className="text-[8px] opacity-60 font-light">{styleLabels[style].en}</span>
                  </button>
                ))}
              </div>
              <div className="mt-12 flex justify-center">
                <button 
                  disabled={styles.length === 0}
                  onClick={() => setStep(2)}
                  className="px-14 py-4 bg-black text-white text-[10px] tracking-[0.3em] uppercase disabled:opacity-20 transition-all font-semibold hover:bg-gold"
                >
                  继续 / Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in duration-700">
              <h3 className="text-xl font-serif mb-12 text-center text-black/80">Step 02 / 设置规格与预算 Specification</h3>
              <div className="space-y-12">
                <div>
                  <label className="block text-[10px] tracking-widest uppercase text-black/30 mb-4 font-semibold">预算范围 / Budget Range (USD)</label>
                  <input 
                    type="range" 
                    min="1000" 
                    max="50000" 
                    step="1000"
                    className="w-full accent-gold bg-black/5 h-1 appearance-none cursor-pointer" 
                    onChange={(e) => setBudget([5000, parseInt(e.target.value)])}
                  />
                  <div className="flex justify-between mt-4 text-2xl font-serif text-black">
                    <span className="text-black/20">$5,000</span>
                    <span className="text-gold">${budget[1].toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-black/30 mb-3 font-semibold">地点 / Location</label>
                    <input type="text" placeholder="例如：上海, 巴黎" className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-black/30 mb-3 font-semibold">日期 / Date</label>
                    <input type="date" className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:border-gold outline-none transition-colors opacity-60" />
                  </div>
                </div>
              </div>

              <div className="mt-14 flex justify-center space-x-6">
                <button onClick={() => setStep(1)} className="px-10 py-4 border border-black/10 text-[10px] tracking-[0.3em] uppercase hover:border-black transition-all">返回 / Back</button>
                <button 
                  onClick={handleMatch}
                  className="px-14 py-4 bg-black text-white text-[10px] tracking-[0.3em] uppercase hover:bg-gold transition-all flex items-center font-semibold"
                >
                  {loading ? 'AI 分析中 / Analyzing...' : '生成艺术视觉 / Generate Vision'}
                </button>
              </div>
            </div>
          )}

          {step === 3 && analysis && (
            <div className="animate-in slide-in-from-bottom-8 duration-1000">
               <div className="mb-10 p-8 border-l-2 border-gold bg-gold/5 rounded-r-lg">
                <p className="text-[10px] tracking-widest text-gold uppercase mb-3 font-bold">AI 策展报告 / AI Curation Result</p>
                <p className="text-2xl font-serif italic text-black leading-relaxed">"{analysis.vision}"</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h4 className="text-[10px] tracking-[0.4em] uppercase text-black/40 mb-4 font-bold">艺术方向 / Artistic Direction</h4>
                  <p className="text-sm font-light leading-loose text-black/70">{analysis.direction}</p>
                </div>
                <div>
                  <h4 className="text-[10px] tracking-[0.4em] uppercase text-black/40 mb-4 font-bold">策展人笔记 / Curation Note</h4>
                  <p className="text-sm font-light leading-loose text-black/70">{analysis.curationNote}</p>
                </div>
              </div>

              <div className="mt-14 flex flex-col items-center">
                <div className="w-12 h-[1px] bg-black/10 mb-8"></div>
                <button onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})} className="px-16 py-5 bg-gold text-white uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-black transition-all shadow-xl shadow-gold/10">
                  查看匹配艺术家 / View Curated Portfolio
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RFPFlow;
