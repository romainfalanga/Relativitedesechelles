import React, { useState, useEffect, useRef } from 'react';

export const GalaxyRotation: React.FC = () => {
  const [model, setModel] = useState<'newton' | 'scale'>('scale');
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Physics Constants for Simulation
  const CORE_RADIUS = 2; // Arbitrary units
  const PEAK_VELOCITY = 80;
  
  // Calculate velocity based on radius and model
  const calculateVelocity = (r: number, mode: 'newton' | 'scale') => {
      // Inner Core: Rigid body rotation (linear rise)
      if (r < CORE_RADIUS) {
          return (r / CORE_RADIUS) * PEAK_VELOCITY;
      }
      
      // Outer Disk
      if (mode === 'scale') {
          // Flat rotation curve
          return PEAK_VELOCITY;
      } else {
          // Newtonian/Keplerian decline: v ~ 1/sqrt(r)
          // Match continuity at Core Radius
          const k = PEAK_VELOCITY * Math.sqrt(CORE_RADIUS);
          return k / Math.sqrt(r);
      }
  };

  // Generate Data for SVG Graph
  const graphData = [];
  const maxR = 8;
  const step = 0.1;
  for (let r = 0; r <= maxR; r += step) {
      graphData.push({ r, v: calculateVelocity(r, model) });
  }

  // Generate path d attribute for SVG
  const generatePath = (data: {r: number, v: number}[]) => {
      // Map r: 0->8 to x: 0->100%
      // Map v: 0->100 to y: 100%->0%
      return data.map((pt, i) => {
          const x = (pt.r / maxR) * 100;
          const y = 100 - (pt.v / 100) * 100;
          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
      }).join(' ');
  };

  // Generate Static Stars for Animation
  // We use a ref to keep star positions constant across re-renders, only changing their speed
  const stars = useRef(
      [...Array(60)].map(() => ({
          r: Math.random() * 6 + 0.5, // Radius 0.5 to 6.5
          angle: Math.random() * 360,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.5
      })).sort((a, b) => a.r - b.r) // Sort for rendering order if needed
  ).current;

  useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && containerRef.current) {
      window.MathJax.typesetPromise([containerRef.current]).catch(err => console.log(err));
    }
  }, [model]);

  return (
    <div className="bg-black/30 border border-accent/20 rounded-xl p-6 my-8" ref={containerRef}>
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h4 className="text-accent font-mono text-sm uppercase tracking-wider">Simulation : Courbes de Rotation</h4>
        <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
            <button 
                onClick={() => setModel('newton')}
                className={`px-4 py-1 text-xs rounded transition-all duration-300 font-mono ${model === 'newton' ? 'bg-secondary text-black shadow-lg font-bold' : 'text-secondary hover:text-white'}`}
            >
                Newton (Classique)
            </button>
            <button 
                onClick={() => setModel('scale')}
                className={`px-4 py-1 text-xs rounded transition-all duration-300 font-mono ${model === 'scale' ? 'bg-accent text-black font-bold shadow-[0_0_10px_rgba(0,242,255,0.4)]' : 'text-secondary hover:text-white'}`}
            >
                Relativité d'Échelle
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 1. Visual Galaxy Simulation */}
          <div className="aspect-square relative flex items-center justify-center bg-black/50 rounded-full border border-white/5 overflow-hidden group shadow-2xl mx-auto w-full max-w-[300px] lg:max-w-none">
               {/* Background Grid for depth effect */}
               <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)]" />

               {/* Galactic Core */}
               <div className="absolute w-12 h-12 bg-yellow-100 rounded-full blur-md z-20 shadow-[0_0_50px_orange]" />
               <div className="absolute w-4 h-4 bg-white rounded-full z-30" />
               
               {/* Spiral Structure Hint */}
               <div className="absolute w-[160%] h-[160%] bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.03),transparent,rgba(255,255,255,0.03),transparent)] animate-[spin-slow_30s_linear_infinite]" />

               {/* Stars */}
               {stars.map((star, i) => {
                   const velocity = calculateVelocity(star.r, model);
                   // Orbital Period T = 2*pi*r / v
                   // We verify T to avoid division by zero.
                   // Multiplier '20' adjusts for visual speed preference.
                   const period = velocity > 0 ? (2 * Math.PI * star.r) / velocity * 20 : 0;
                   
                   return (
                       <div 
                        key={i}
                        className="absolute rounded-full border border-white/5 will-change-transform"
                        style={{
                            width: `${star.r * 12}%`,
                            height: `${star.r * 12}%`,
                            animation: `spin ${period}s linear infinite`,
                        }}
                       >
                           {/* The Star */}
                           <div 
                             className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_4px_white]" 
                             style={{
                                 width: `${star.size}px`, 
                                 height: `${star.size}px`,
                                 backgroundColor: model === 'scale' && star.r > CORE_RADIUS ? '#00f2ff' : 'white',
                                 opacity: star.opacity,
                                 transition: 'background-color 0.5s'
                             }}
                           />
                       </div>
                   );
               })}
               
               <div className="absolute bottom-4 text-center text-[10px] text-secondary font-mono bg-black/60 px-2 rounded backdrop-blur-sm border border-white/5">
                   VUE DE DESSUS
               </div>
          </div>

          {/* 2. Scientific Plot (SVG) */}
          <div className="flex flex-col h-[300px] lg:h-auto bg-white/5 rounded-xl p-4 relative border border-white/5 backdrop-blur-sm">
              <div className="absolute top-4 left-4 text-[10px] text-accent font-mono tracking-widest uppercase">Vitesse Orbitale ($v$)</div>
              <div className="absolute bottom-2 right-4 text-[10px] text-secondary font-mono tracking-widest uppercase">Distance du Centre ($r$)</div>
              
              <div className="flex-1 w-full h-full relative mt-4 mb-4 ml-2">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 border-l border-b border-white/20"></div>
                  
                  {/* Theoretical Reference (Dashed Line - Newton) if Scale is active */}
                  {model === 'scale' && (
                       <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <path 
                            d={generatePath(graphData.map(d => ({...d, v: calculateVelocity(d.r, 'newton')}))) }
                            fill="none" 
                            stroke="rgba(255,255,255,0.2)" 
                            strokeWidth="2" 
                            strokeDasharray="4 4"
                          />
                       </svg>
                  )}

                  {/* Active Curve */}
                  <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path 
                        d={generatePath(graphData)}
                        fill="none" 
                        stroke={model === 'scale' ? '#00f2ff' : '#94a3b8'} 
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-out"
                        style={{ filter: model === 'scale' ? 'drop-shadow(0 0 8px rgba(0,242,255,0.5))' : 'none' }}
                      />
                  </svg>
              </div>

              {/* Legend */}
              <div className="flex justify-end gap-4 text-[10px] font-mono">
                  {model === 'scale' && (
                     <div className="flex items-center gap-2">
                        <div className="w-4 h-0.5 bg-white/20 border-t border-dashed border-white"></div>
                        <span className="text-secondary">Prédiction Newton</span>
                     </div>
                  )}
                  <div className="flex items-center gap-2">
                      <div className={`w-4 h-1 rounded ${model === 'scale' ? 'bg-accent shadow-[0_0_5px_cyan]' : 'bg-secondary'}`}></div>
                      <span className={model === 'scale' ? 'text-accent' : 'text-secondary'}>
                          {model === 'scale' ? 'Observation / Modèle Échelle' : 'Modèle Classique'}
                      </span>
                  </div>
              </div>
          </div>
      </div>

      <div className="mt-6 p-4 bg-card rounded border-l-2 border-accent text-sm text-secondary leading-relaxed transition-colors duration-500">
          {model === 'scale' ? (
              <p>
                  <strong className="text-white">Résultat :</strong> Les étoiles périphériques (en cyan) maintiennent une vitesse élevée et constante, contrairement à la chute prévue par Newton.
                  <br className="mb-2"/>
                  Dans la Relativité des Échelles, ce n'est pas une "Matière Noire" qui les accélère, mais la tension du champ scalaire <span className="text-accent font-mono">$\Sigma$</span> qui modifie la métrique effective $G[\Sigma_L]$. L'espace lui-même compense la chute de gravité.
              </p>
          ) : (
              <p>
                  <strong className="text-white">Problème Classique :</strong> Au-delà du noyau central, la gravité diminue avec la distance ($1/r^2$). 
                  Les étoiles devraient ralentir drastiquement pour rester en orbite (courbe descendante). 
                  Or, dans la réalité, nous observons qu'elles tournent beaucoup trop vite pour ce modèle, comme si la galaxie était plus lourde qu'elle n'en a l'air.
              </p>
          )}
      </div>
    </div>
  );
};