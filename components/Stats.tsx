
import React from 'react';

const Stats: React.FC = () => {
  const data = [
    { label: '艺术家', value: '300+', sub: 'Talent' },
    { label: '品牌伙伴', value: '50+', sub: 'Partners' },
    { label: '舞种', value: '15', sub: 'Styles' },
    { label: '累计时长', value: '12k', sub: 'Hours' }
  ];

  return (
    <section className="bg-white py-20 border-y border-black/[0.03]">
      <div className="max-w-6xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center group">
            <span className="text-4xl md:text-5xl font-serif text-black mb-3 transition-colors duration-500 group-hover:text-gold tracking-tighter">{item.value}</span>
            <div className="flex flex-col items-center">
              <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-black/80">{item.label}</span>
              <span className="text-[8px] tracking-[0.3em] uppercase font-light text-black/20">{item.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
