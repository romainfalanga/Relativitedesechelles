import React from 'react';

interface FormulaCardProps {
  title: string;
  formula: string;
  narrative: React.ReactNode;
}

export const FormulaCard: React.FC<FormulaCardProps> = ({ title, formula, narrative }) => {
  return (
    <div className="bg-[#050508] border border-white/20 rounded-xl p-8 mb-12 transition-all duration-300 hover:border-accent/60 hover:shadow-[0_0_30px_rgba(0,242,255,0.1)] group relative overflow-hidden">
      
      {/* Tech decoration lines - corners */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 rounded-tr-lg group-hover:border-accent transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/20 rounded-bl-lg group-hover:border-purple transition-colors"></div>
      
      {/* Sci-fi scanner line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>

      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className="w-1.5 h-8 bg-accent rounded-full shadow-[0_0_15px_cyan]"></div>
        <h3 className="text-2xl text-white font-normal tracking-wide uppercase">
          {title}
        </h3>
      </div>
      
      {/* Formula Container - High Contrast Laboratory Style */}
      <div className="my-8 bg-black relative rounded-lg border border-white/10 group-hover:border-accent/40 transition-colors overflow-hidden shadow-inner">
        {/* Grid Background inside formula */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '15px 15px' }}>
        </div>
        
        {/* The Formula - Larger and Brighter */}
        <div className="relative z-10 p-8 overflow-x-auto overflow-y-hidden text-[130%] text-white flex justify-center drop-shadow-[0_0_5px_rgba(0,242,255,0.3)]">
             {formula}
        </div>
      </div>

      <div className="mt-6 text-base text-secondary/90 leading-relaxed font-light relative z-10 border-l-2 border-white/10 pl-6 group-hover:border-purple transition-colors">
        {narrative}
      </div>
    </div>
  );
};