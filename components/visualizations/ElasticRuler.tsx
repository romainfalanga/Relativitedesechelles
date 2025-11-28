import React, { useState } from 'react';

export const ElasticRuler: React.FC = () => {
  const [tension, setTension] = useState(0.5); // 0 to 1

  // Generate ticks
  const getTicks = (isElastic: boolean) => {
    const ticks = [];
    const count = 11; 
    
    for (let i = 0; i < count; i++) {
      let position;
      if (!isElastic) {
        position = i * 10;
      } else {
        // Elastic: The ruler stretches based on tension
        const stretch = 1 + (tension * 0.6); // 1.0 to 1.6
        position = i * 10 * stretch;
      }
      ticks.push({ id: i, pos: position });
    }
    return ticks;
  };

  return (
    <div className="bg-black/30 border border-purple/20 rounded-xl p-6 my-8">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-purple font-mono text-sm uppercase tracking-wider">Simulation : La Règle Élastique (Verticale)</h4>
      </div>

      <div className="flex justify-center gap-16 mb-8 h-[400px] overflow-hidden relative border-y border-white/5 bg-black/20 p-4">
        
        {/* Standard Ruler (Fixed) */}
        <div className="relative w-16 h-full border-r border-white/10 flex flex-col items-end pr-2">
            <div className="absolute -top-6 right-0 text-xs text-secondary font-mono whitespace-nowrap">Règle Fixe</div>
            <div className="absolute top-0 right-0 h-full w-4">
                {getTicks(false).map(t => (
                    <div 
                        key={t.id} 
                        className="absolute right-0 h-px w-4 bg-secondary" 
                        style={{ top: `${t.pos}%` }} 
                    >
                        <span className="absolute -left-6 -top-1.5 text-[10px] text-secondary">{t.id}</span>
                    </div>
                ))}
            </div>
            
            {/* Object */}
            <div className="absolute top-[20%] right-0 w-8 h-[20%] bg-blue-500/20 border border-blue-500/50 rounded-l flex items-center justify-center text-[10px] text-blue-200 backdrop-blur-sm">
                <span className="-rotate-90">Objet</span>
            </div>
            <div className="absolute top-[20%] -left-20 text-[10px] text-blue-400 text-right w-16">
                Taille: 2u
            </div>
        </div>

        {/* Elastic Ruler (Variable) */}
        <div className="relative w-16 h-full border-l border-white/10 flex flex-col items-start pl-2">
            <div className="absolute -top-6 left-0 text-xs text-purple font-mono whitespace-nowrap">Règle Variable</div>
            <div className="absolute top-0 left-0 h-full w-4 transition-all duration-300">
                {getTicks(true).map(t => (
                    <div 
                        key={t.id} 
                        className="absolute left-0 h-px w-4 bg-purple transition-all duration-300" 
                        style={{ top: `${t.pos}%` }} 
                    >
                         <span className="absolute -right-6 -top-1.5 text-[10px] text-purple">{t.id}</span>
                    </div>
                ))}
            </div>
            
            {/* Object: Physical size stays constant on screen, but grid moves */}
            <div className="absolute top-[20%] left-0 w-8 h-[20%] bg-accent/20 border border-accent/50 rounded-r flex items-center justify-center text-[10px] text-accent backdrop-blur-sm z-10">
                 <span className="-rotate-90">Objet</span>
            </div>
             <div className="absolute top-[20%] -right-32 text-[10px] text-accent text-left w-28 transition-all">
                Mesure: {(2 / (1 + tension * 0.6)).toFixed(2)}u
            </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between text-xs font-mono text-secondary">
          <span>Tension Nulle</span>
          <span>Tension Forte (Dilatation Verticale)</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={tension}
          onChange={(e) => setTension(parseFloat(e.target.value))}
          className="w-full cursor-pointer accent-purple"
        />
        <p className="text-sm text-secondary mt-2 leading-relaxed border-l-2 border-purple pl-4">
            L'échelle est une dimension de profondeur. Ici, la règle de droite s'étire verticalement. 
            L'objet (cyan) garde sa taille physique, mais couvre moins de "graduations" violettes. 
            Sa taille <em>mesurée</em> diminue alors que rien n'a bougé physiquement.
        </p>
      </div>
    </div>
  );
};