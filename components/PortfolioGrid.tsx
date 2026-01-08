
import React, { useState } from 'react';
import { PERFORMERS } from '../constants';
import { Performer } from '../types';
import PerformerCard from './PerformerCard';

const PortfolioGrid: React.FC = () => {
  const [selected, setSelected] = useState<Performer | null>(null);

  return (
    <section id="discover" className="py-32 px-8 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-black/[0.03] pb-12">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-serif text-black leading-none mb-6">
              Infinite <span className="italic text-gold font-light">Flow.</span>
            </h2>
            <p className="text-[10px] tracking-[0.4em] text-black/30 uppercase font-bold">
              Curated Talent / 甄选艺术家
            </p>
          </div>
          
          <div className="flex space-x-8 text-[9px] tracking-[0.4em] uppercase pb-1 overflow-x-auto w-full md:w-auto font-bold">
            <button className="text-gold border-b border-gold pb-4 -mb-1 whitespace-nowrap">All / 全部</button>
            <button className="text-black/30 hover:text-black transition-colors whitespace-nowrap">Contemporary</button>
            <button className="text-black/30 hover:text-black transition-colors whitespace-nowrap">Avant-garde</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PERFORMERS.map((p) => (
            <PerformerCard key={p.id} performer={p} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {/* Quick View Modal - Simplified */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-white/98 backdrop-blur-xl">
          <div className="relative w-full max-w-5xl flex flex-col md:flex-row gap-16 overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => setSelected(null)}
              className="absolute top-0 right-0 text-black/20 hover:text-gold transition-colors text-2xl"
            >
              ✕
            </button>
            
            <div className="w-full md:w-1/2 aspect-[3/4] overflow-hidden">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover grayscale-[0.2]" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <p className="text-gold tracking-[0.5em] uppercase text-[10px] mb-4 font-bold">{selected.category}</p>
              <h2 className="text-5xl md:text-7xl font-serif mb-8 text-black">{selected.name}</h2>
              
              <div className="flex gap-12 mb-10 border-y border-black/[0.03] py-8">
                <div>
                  <p className="text-[9px] text-black/30 uppercase tracking-[0.4em] mb-2 font-bold">Height</p>
                  <p className="text-sm font-light text-black">{selected.height}</p>
                </div>
                <div>
                  <p className="text-[9px] text-black/30 uppercase tracking-[0.4em] mb-2 font-bold">Partners</p>
                  <p className="text-sm font-light text-black">{selected.brands[0]}</p>
                </div>
              </div>

              <p className="text-lg font-light leading-relaxed text-black/50 mb-12 italic serif">
                "{selected.description.split('|')[0]}"
              </p>

              <button className="w-full py-5 bg-black text-white uppercase text-[10px] tracking-[0.5em] font-bold hover:bg-gold transition-colors duration-500 shadow-xl shadow-black/5">
                Inquire / 洽谈
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioGrid;
