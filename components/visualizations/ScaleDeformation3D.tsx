import React, { useState, useRef, useEffect } from 'react';

export const ScaleDeformation3D: React.FC = () => {
  const [density, setDensity] = useState(0); // 0 to 1
  const [isRotating, setIsRotating] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Math: Scale factor shrinks as density increases
  // Sigma ~ 1 + Density. Length ~ 1/Sigma
  const scaleFactor = 1 / (1 + density * 2); 
  const metricTension = (density * 10).toFixed(2);
  const planckScaleApparent = (1.616 * scaleFactor).toFixed(3);

  useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && containerRef.current) {
      window.MathJax.typesetPromise([containerRef.current]).catch(err => console.log(err));
    }
  }, [density]);

  return (
    <div className="bg-black/40 border border-white/10 rounded-xl p-6 my-12 relative overflow-hidden group" ref={containerRef}>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div>
            <h4 className="text-accent font-mono text-sm uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                Simulation 3D : Contraction Métrique
            </h4>
            <p className="text-xs text-secondary mt-1 font-light">
                Visualisation de la déformation de l'unité de mesure locale en présence d'énergie.
            </p>
        </div>
        <div className="text-right font-mono text-xs">
            <div className="text-secondary">Tenseur Énergie-Impulsion</div>
            <div className="text-accent font-bold text-lg">$T_{00} \approx {density.toFixed(2)}$</div>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="relative h-[400px] w-full perspective-1000 overflow-hidden rounded-lg bg-gradient-to-b from-[#050510] to-[#000000] border border-white/5 shadow-inner">
        
        {/* Grid Floor (The Space-Time Fabric) */}
        <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700"
            style={{ 
                transform: `rotateX(60deg) scale(${1 + density * 0.2})`, // The grid stretches slightly
                transformStyle: 'preserve-3d'
            }}
        >
            {/* Grid Lines */}
            <div 
                className="w-[200%] h-[200%] absolute top-[-50%] left-[-50%]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(0, 242, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 242, 255, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)'
                }}
            />
        </div>

        {/* The "Atom" / Probe Object */}
        <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 preserve-3d transition-transform duration-100 ease-linear"
            style={{
                transform: `translate(-50%, -50%) scale(${scaleFactor})`
            }}
        >
            {/* Electron Orbits */}
            <div className={`absolute inset-0 rounded-full border border-purple/60 border-t-transparent shadow-[0_0_15px_rgba(188,19,254,0.2)] ${isRotating ? 'animate-[spin_3s_linear_infinite]' : ''}`}></div>
            <div className={`absolute inset-0 rounded-full border border-accent/60 border-b-transparent shadow-[0_0_15px_rgba(0,242,255,0.2)] ${isRotating ? 'animate-[spin_4s_linear_infinite_reverse]' : ''} rotate-45`}></div>
            <div className={`absolute inset-0 rounded-full border border-white/40 border-l-transparent ${isRotating ? 'animate-[spin_5s_linear_infinite]' : ''} rotate-90`}></div>

            {/* Nucleus */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-[0_0_30px_white] animate-pulse"></div>
            
            {/* Label attached to object */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono text-white/70 bg-black/50 px-2 rounded backdrop-blur-sm">
                Atome Témoin
            </div>
        </div>

        {/* Measurement Scale Visualization (The "Ruler") */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 h-48 w-2 bg-white/10 rounded-full overflow-hidden flex flex-col justify-between py-1 items-center">
            {[...Array(10)].map((_, i) => (
                <div key={i} className="w-full h-px bg-white/30"></div>
            ))}
            {/* The "Active" Ruler Size */}
            <div 
                className="absolute top-0 w-full bg-accent/50 transition-all duration-300"
                style={{ height: `${100 * (1 - scaleFactor)}%` }} // Fills up as object shrinks
            ></div>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[10px] text-accent font-mono [writing-mode:vertical-rl] rotate-180">
            Dilatation de la Règle
        </div>

        {/* HUD Data */}
        <div className="absolute bottom-4 left-4 font-mono text-xs text-secondary bg-black/60 p-3 rounded border border-white/5 backdrop-blur-md">
            <div className="flex justify-between gap-4 mb-1">
                <span>Facteur d'Échelle ($\Sigma$):</span>
                <span className="text-white">{(1/scaleFactor).toFixed(2)}</span>
            </div>
            <div className="flex justify-between gap-4 mb-1">
                <span>Taille Apparente ($\ell$):</span>
                <span className="text-accent">{scaleFactor.toFixed(3)} u.a.</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/10 pt-1 mt-1">
                <span className="text-purple">Tension ($T_\varepsilon$):</span>
                <span>{metricTension}</span>
            </div>
        </div>

        {/* Scientific Warning/Disclaimer */}
        <div className="absolute top-4 left-4 bg-red-500/10 border border-red-500/20 text-red-200 text-[10px] px-2 py-1 rounded max-w-[200px]">
            <strong>Note de représentation :</strong> L'atome ne rétrécit pas physiquement. C'est la métrique de l'espace environnant qui se dilate, rendant l'atome "plus petit" relativement aux coordonnées locales.
        </div>

      </div>

      {/* Controls */}
      <div className="mt-6 flex gap-4 items-center bg-white/5 p-4 rounded-lg border border-white/5">
        <div className="flex-1">
            <label className="flex justify-between text-xs font-mono text-secondary mb-2 uppercase">
                <span>Densité d'Énergie ($T_{00}$)</span>
                <span className="text-white">{Math.round(density * 100)}%</span>
            </label>
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={density}
                onChange={(e) => setDensity(parseFloat(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:shadow-[0_0_10px_cyan]"
            />
        </div>
        <button 
            onClick={() => setIsRotating(!isRotating)}
            className="p-2 border border-white/10 rounded hover:bg-white/5 text-secondary transition-colors"
            title="Pause Animation"
        >
            {isRotating ? '⏸' : '▶'}
        </button>
      </div>

    </div>
  );
};