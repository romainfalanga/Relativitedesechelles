import React, { useState, useEffect, useRef } from 'react';

export const CosmoViz: React.FC = () => {
  const [time, setTime] = useState(0.5); // 0 (past) to 1 (present)
  const containerRef = useRef<HTMLDivElement>(null);
  
  const sigma = 1 - (time * 0.5); // Starts at 1.0, goes down to 0.5
  
  // The distance between two galaxies in coordinate space is CONSTANT (comoving)
  const coordDistance = 140; 
  
  // The MEASURED distance increases because the ruler (Sigma) shrinks
  const measuredDistance = coordDistance / sigma;

  // Redshift z = (Sigma_old / Sigma_new) - 1
  const sigmaEmission = 1.0;
  const redshift = (sigmaEmission / sigma) - 1;

  // Calculate Color based on Redshift
  // z=0 (Close/Present) -> Blue/White (Hue 220)
  // z=1 (Far/Past) -> Red (Hue 0)
  const hue = Math.max(0, 260 - (redshift * 260));
  const waveColor = `hsl(${hue}, 100%, 70%)`;

  useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && containerRef.current) {
      window.MathJax.typesetPromise([containerRef.current]).catch(err => console.log(err));
    }
  }, [redshift, time]);

  return (
    <div className="bg-black/30 border border-purple/20 rounded-xl p-6 my-8" ref={containerRef}>
      <div className="flex justify-between items-start mb-6">
        <h4 className="text-accent font-mono text-sm">SIMULATION: LE GLISSEMENT MÉTRIQUE</h4>
        <div className="text-right">
          <div className="text-xs text-secondary mb-1">Redshift Mesuré ($z$)</div>
          <div className="text-2xl font-mono font-bold transition-colors duration-300" style={{ color: waveColor }}>
            +{redshift.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Universe Canvas */}
      <div className="h-40 relative flex items-center justify-center border-x border-white/5 bg-gradient-to-r from-transparent via-purple/5 to-transparent overflow-hidden">
        
        {/* The Grid (Ruler) */}
        <div 
          className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none transition-all duration-75"
          style={{ 
            backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
            backgroundSize: `${20 * sigma}px 100%`, 
            backgroundPosition: 'center'
          }}
        />

        {/* Galaxy Left */}
        <div 
          className="absolute w-8 h-8 bg-white rounded-full blur-[2px] flex items-center justify-center transition-all duration-75 z-10 shadow-[0_0_15px_white]"
          style={{ transform: `translateX(-${measuredDistance/2}px) scale(${0.8 * sigma + 0.2})` }}
        >
            <div className="w-2 h-2 bg-purple rounded-full animate-pulse" />
        </div>

        {/* Galaxy Right */}
        <div 
          className="absolute w-8 h-8 bg-white rounded-full blur-[2px] flex items-center justify-center transition-all duration-75 z-10 shadow-[0_0_15px_white]"
          style={{ transform: `translateX(${measuredDistance/2}px) scale(${0.8 * sigma + 0.2})` }}
        >
             <div className="w-2 h-2 bg-purple rounded-full animate-pulse" />
        </div>
        
        {/* Light Wave Connecting Them */}
        <svg className="absolute w-full h-full pointer-events-none opacity-80" viewBox="-200 -80 400 160" preserveAspectRatio="none">
             <path 
               d={`M ${-measuredDistance/2} 0 Q 0 ${-(30/sigma)} ${measuredDistance/2} 0`}
               fill="none" 
               stroke={waveColor}
               strokeWidth="3"
               strokeDasharray="5 5"
               className="animate-pulse transition-colors duration-300"
               style={{ filter: `drop-shadow(0 0 5px ${waveColor})` }}
             />
        </svg>

        <div className="absolute bottom-2 text-[10px] text-secondary font-mono bg-black/50 px-2 rounded">
            Distance Mesurée: ~{Math.round(measuredDistance)} Mpc
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between text-xs font-mono text-secondary">
          <span>Passé (Bleu)</span>
          <span>Expansion (Rouge)</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={time}
          onChange={(e) => setTime(parseFloat(e.target.value))}
          className="w-full cursor-pointer"
        />
        <p className="text-sm text-secondary mt-2 leading-relaxed border-l-2 border-purple pl-4">
          <strong>Observation :</strong> Les galaxies restent à leurs coordonnées fixes. C'est la grille de mesure qui change.
          Observez la couleur de l'onde : plus la règle se contracte (vers la droite), plus la lumière émise dans le passé (où la règle était grande) paraît étirée aujourd'hui. C'est le <span style={{ color: waveColor }}>Décalage Spectral</span>.
        </p>
      </div>
    </div>
  );
};