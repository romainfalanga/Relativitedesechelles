import React, { useState, useEffect, useRef } from 'react';

export const ScaleExplorer: React.FC = () => {
  const [scalePower, setScalePower] = useState(0); // Power of 10 relative to 1m
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Calculate epsilon based on L_ref = 1m
  const epsilon = -scalePower;
  
  // Create a clean label for the LaTeX string
  const powerLabel = scalePower < 0 ? `{${scalePower.toFixed(1)}}` : scalePower.toFixed(1);

  // Trigger MathJax re-render when numbers change
  useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && containerRef.current) {
      window.MathJax.typesetPromise([containerRef.current]).catch(err => console.log(err));
    }
  }, [scalePower, epsilon]);

  const getScaleInfo = (p: number) => {
    if (p >= 26) return { label: "Univers Observable", sub: "Horizon Cosmique", icon: "🌌" };
    if (p >= 23) return { label: "Amas de Galaxies", sub: "Superamas", icon: "✨" };
    if (p >= 21) return { label: "Galaxie", sub: "Voie Lactée (~100k al)", icon: "🌀" };
    if (p >= 16) return { label: "Année-lumière", sub: "Espace Interstellaire", icon: "⭐" };
    if (p >= 13) return { label: "Système Solaire", sub: "Héliopause", icon: "☀️" };
    if (p >= 9) return { label: "Étoile", sub: "Soleil", icon: "☉" };
    if (p >= 7) return { label: "Planète", sub: "Terre", icon: "🌍" };
    if (p >= 5) return { label: "Continent", sub: "Echelle Géographique", icon: "🗺️" };
    if (p >= 3) return { label: "Ville", sub: "Kilomètre", icon: "🏙️" };
    if (p >= 0) return { label: "Être Humain", sub: "1 mètre", icon: "🧍" };
    if (p >= -2) return { label: "Insecte", sub: "Centimètre", icon: "🐞" };
    if (p >= -4) return { label: "Cellule", sub: "Biologie", icon: "🦠" };
    if (p >= -7) return { label: "ADN", sub: "Molécule", icon: "🧬" };
    if (p >= -10) return { label: "Atome", sub: "Angström", icon: "⚛️" };
    if (p >= -15) return { label: "Noyau Atomique", sub: "Proton / Neutron", icon: "🔴" };
    if (p >= -18) return { label: "Quarks", sub: "Particules Élémentaires", icon: "⚡" };
    if (p >= -35) return { label: "Échelle de Planck", sub: "Limite de la Physique", icon: "🧱" };
    return { label: "Singularité ?", sub: "Au-delà des modèles", icon: "❓" };
  };

  const info = getScaleInfo(scalePower);

  // Dynamic Background based on scale
  const getBgStyle = () => {
    if (scalePower > 10) return 'radial-gradient(circle, #000010 0%, #000000 100%)'; // Deep Space
    if (scalePower > -5) return 'radial-gradient(circle, #202030 0%, #050507 100%)'; // Macro
    return 'radial-gradient(circle, #100020 0%, #050507 100%)'; // Quantum (purple tint)
  };

  return (
    <div className="bg-black/30 border border-accent/20 rounded-xl p-6 my-8 overflow-hidden relative transition-colors duration-1000" ref={containerRef} style={{ background: getBgStyle() }}>
      <div className="absolute top-0 right-0 p-4 font-mono text-xs text-secondary opacity-50 pointer-events-none">SIMULATION: PROFONDEUR DE CHAMP</div>
      
      {/* Visualization Canvas */}
      <div className="h-80 relative flex items-center justify-center overflow-hidden mb-6 border-b border-white/5">
        
        {/* Dynamic Center Icon/Text representing current scale */}
        <div className="absolute z-30 flex flex-col items-center justify-center animate-pulse pointer-events-none drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
             <div className="text-6xl mb-2 filter drop-shadow-lg">{info.icon}</div>
             <div className="text-xl font-bold text-white tracking-widest uppercase text-center px-4">{info.label}</div>
             <div className="text-xs font-mono text-accent">{info.sub}</div>
        </div>

        {/* Tunnel Effect */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          let normalizedIndex = (i + (scalePower * 0.2)) % 7;
          if (normalizedIndex < 0) normalizedIndex += 7;

          const size = 800 / Math.pow(2, normalizedIndex);
          const opacity = Math.max(0, Math.min(0.5, (normalizedIndex) / 3)); 
          
          return (
            <div
              key={i}
              className="absolute rounded-full border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] flex items-center justify-center pointer-events-none"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                opacity: opacity,
                borderWidth: '1px',
                borderColor: scalePower < -10 ? 'rgba(188, 19, 254, 0.3)' : 'rgba(0, 242, 255, 0.3)', // Quantum vs Cosmic color
              }}
            />
          );
        })}
        
        {/* Metric Overlay */}
        <div className="absolute bottom-4 left-4 font-mono text-sm z-20 bg-black/60 p-3 rounded-lg backdrop-blur-md border border-white/10 shadow-xl">
          <div className="text-secondary text-[10px] uppercase tracking-widest mb-1 border-b border-white/10 pb-1">Coordonnées Spatio-Scalaires</div>
          <div className="flex items-baseline gap-2">
              <span className="text-secondary text-xs">$\ell =$</span>
              <span className="text-white text-lg font-bold">{`$10^{${powerLabel}}$`}</span>
              <span className="text-white text-sm">m</span>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
              <span className="text-secondary text-xs">$\varepsilon =$</span>
              <span className="text-accent text-md font-bold">{`$${epsilon.toFixed(2)}$`}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-6 relative z-20 px-4">
        
        {/* Custom Slider with Ticks */}
        <div className="relative h-8 flex items-center">
            {/* Tick Marks */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-between px-1 pointer-events-none opacity-50">
                {[-35, -25, -15, -5, 0, 5, 15, 25].map(tick => (
                    <div key={tick} className="h-2 w-px bg-white/30 group relative"></div>
                ))}
            </div>

            <input
            type="range"
            min="-35"
            max="26"
            step="0.1"
            value={scalePower}
            onChange={(e) => setScalePower(parseFloat(e.target.value))}
            className="w-full h-12 absolute opacity-0 cursor-pointer z-10"
            />
            
            {/* Visual Track */}
            <div className="w-full h-1 bg-gradient-to-r from-purple via-white to-accent rounded-full relative overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-white blur-[2px]"
                    style={{ width: `${((scalePower + 35) / (26 + 35)) * 100}%` }}
                />
            </div>
            
            {/* Visual Thumb */}
            <div 
                className="absolute top-1/2 w-6 h-6 bg-white rounded-full border-2 border-background shadow-[0_0_15px_white] pointer-events-none transition-all duration-75"
                style={{ 
                    left: `calc(${((scalePower + 35) / (26 + 35)) * 100}% - 12px)`,
                    transform: 'translateY(-50%)' 
                }}
            />
        </div>
        
        <div className="flex justify-between text-[10px] text-secondary font-mono uppercase tracking-wider">
          <span className="text-purple">Planck ($10^{-35}$)</span>
          <span className="text-white">Humain ($10^0$)</span>
          <span className="text-accent">Univers ($10^{26}$)</span>
        </div>

        <p className="text-sm text-secondary mt-2 border-l-2 border-accent/50 pl-4 py-1 leading-relaxed">
            <span className="text-white font-bold">Concept :</span> Déplacez le curseur pour explorer la <span className="text-accent">Dimension d'Échelle</span>. 
            Contrairement à une simple taille, la coordonnée $\varepsilon$ agit comme une position dans un espace 5D. 
            Notez le passage du régime Quantique (violet) au régime Cosmique (cyan).
        </p>
      </div>
    </div>
  );
};