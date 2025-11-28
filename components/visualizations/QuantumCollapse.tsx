import React, { useState, useEffect, useRef } from 'react';

export const QuantumCollapse: React.FC = () => {
  const [mass, setMass] = useState(50); // Solar masses
  const [useScaleTheory, setUseScaleTheory] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const criticalMass = 70;
  const isCollapsing = mass > criticalMass;
  
  let radius = 100 - (mass * 0.8);
  if (radius < 5) radius = 5; 

  let status = "Stable";
  let coreColor = "#00f2ff"; // Cyan

  if (isCollapsing) {
    if (useScaleTheory) {
      radius = 15; // Stops at quantum radius
      status = "Étoile Quantique";
      coreColor = "#bc13fe"; 
    } else {
      radius = 2; // Singularity
      status = "Singularité";
      coreColor = "#ffffff";
    }
  }

  useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && containerRef.current) {
      window.MathJax.typesetPromise([containerRef.current]).catch(err => console.log(err));
    }
  }, [mass, useScaleTheory, status]);

  return (
    <div className="bg-black/30 border border-white/10 rounded-xl p-6 my-8" ref={containerRef}>
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-accent font-mono text-sm">SIMULATION: EFFONDREMENT</h4>
        <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
          <label className="text-xs text-secondary cursor-pointer select-none" htmlFor="scale-toggle">Relativité d'Échelle</label>
          <input 
            id="scale-toggle"
            type="checkbox" 
            checked={useScaleTheory}
            onChange={(e) => setUseScaleTheory(e.target.checked)}
            className="w-4 h-4 accent-accent cursor-pointer"
          />
        </div>
      </div>

      <div className="h-48 relative flex items-center justify-center border border-white/5 rounded-lg bg-[radial-gradient(circle,rgba(30,30,40,1)_0%,rgba(0,0,0,1)_100%)] overflow-hidden">
        
        {/* Gravity Arrows Visualization when collapsing */}
        {isCollapsing && (
            <div className="absolute inset-0 flex items-center justify-center animate-pulse opacity-30 pointer-events-none">
                <div className="w-[200px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent absolute animate-[spin_3s_linear_infinite]" />
                <div className="w-[1px] h-[200px] bg-gradient-to-b from-transparent via-white to-transparent absolute animate-[spin_3s_linear_infinite_reverse]" />
            </div>
        )}

        {/* The Star Core */}
        <div 
          className="rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center justify-center relative z-10"
          style={{
            width: `${radius}px`,
            height: `${radius}px`,
            backgroundColor: coreColor,
            boxShadow: `0 0 ${isCollapsing ? '40px' : '20px'} ${coreColor}`,
            filter: isCollapsing && !useScaleTheory ? 'brightness(200%)' : 'none'
          }}
        >
            {/* Pressure visualization (internal arrows pushing out) */}
            {isCollapsing && useScaleTheory && (
                <div className="absolute w-full h-full border-2 border-white rounded-full animate-ping opacity-50" />
            )}
        </div>

        {/* Event Horizon (visual guide) */}
        {isCollapsing && (
             <div className="absolute rounded-full border border-dashed border-gray-600 w-24 h-24 opacity-30" />
        )}
        
        {/* Text overlay for Singularity */}
        {isCollapsing && !useScaleTheory && (
            <div className="absolute top-4 text-xs text-red-500 font-mono animate-pulse">
                ERREUR: DENSITÉ INFINIE
            </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
         <div className="flex justify-between text-sm items-end">
             <span className="text-secondary text-xs">Masse de l'objet<br/><span className="text-white text-lg font-mono">{mass} $M_{\odot}$</span></span>
             <span className={`text-right ${isCollapsing ? (useScaleTheory ? 'text-purple' : 'text-red-500') : 'text-accent'} font-mono font-bold transition-colors duration-300`}>
                 {status}
             </span>
         </div>
         
         <input
          type="range"
          min="10"
          max="100"
          value={mass}
          onChange={(e) => setMass(parseFloat(e.target.value))}
          className="w-full cursor-pointer"
        />

        <div className={`p-4 rounded text-sm text-secondary border-l-2 transition-colors duration-300 ${isCollapsing && useScaleTheory ? 'bg-purple/10 border-purple' : 'bg-card border-white/10'}`}>
            {isCollapsing && useScaleTheory ? (
                <span>
                    <strong>Pression d'Échelle Active :</strong> Le terme $P_\varepsilon \approx \Sigma^{4\xi}$ contrebalance la gravité. 
                    L'effondrement s'arrête sur une structure compacte finie sans atteindre l'infini mathématique.
                </span>
            ) : isCollapsing && !useScaleTheory ? (
                <span>
                    <strong>Modèle Standard (RG) :</strong> La gravité gagne. La densité devient infinie. 
                    Les mathématiques (et la physique) se brisent à la singularité.
                </span>
            ) : (
                <span>Augmentez la masse au-delà de 70 $M_{\odot}$ pour déclencher l'effondrement gravitationnel.</span>
            )}
        </div>
      </div>
    </div>
  );
};