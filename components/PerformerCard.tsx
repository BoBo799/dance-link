
import React from 'react';
import { Performer } from '../types';

interface Props {
  performer: Performer;
  onOpen: (p: Performer) => void;
}

const PerformerCard: React.FC<Props> = ({ performer, onOpen }) => {
  return (
    <div className="group relative overflow-hidden bg-white cursor-pointer aspect-[3/4] border border-black/5" onClick={() => onOpen(performer)}>
      <img 
        src={performer.image} 
        alt={performer.name} 
        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
      />
      
      {/* Soft gradient overlay that only appears on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
        <p className="text-white text-[9px] tracking-[0.3em] uppercase mb-1 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          {performer.category}
        </p>
        <h3 className="text-3xl font-serif text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {performer.name}
        </h3>
        
        <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-100">
          {performer.tags.map(tag => (
            <span key={tag} className="text-[8px] tracking-widest uppercase border border-white/40 px-2 py-1 bg-black/20 text-white">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Static Info for white layout */}
      <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-white/80 to-transparent group-hover:opacity-0 transition-opacity duration-500">
         <h4 className="text-xl font-serif text-black">{performer.name}</h4>
         <p className="text-[9px] tracking-[0.2em] uppercase text-black/40">{performer.category}</p>
      </div>
      
      <div className="absolute bottom-6 right-6 w-8 h-8 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
         <div className="w-1 h-1 bg-white rounded-full"></div>
      </div>
    </div>
  );
};

export default PerformerCard;
