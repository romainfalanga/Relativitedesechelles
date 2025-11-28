import React, { useEffect, useRef, useState } from 'react';

export const NeutronStar3D: React.FC = () => {
  const [phase, setPhase] = useState<'stable' | 'collapsing' | 'bounce' | 'quantum'>('stable');
  const [progress, setProgress] = useState(0); // 0 to 100% of current phase
  
  // Animation loop logic
  useEffect(() => {
    let animationFrame: number;
    let startTime = Date.now();
    
    // Cycle durations (ms)
    const DURATIONS = {
      stable: 3000,
      collapsing: 2000,
      bounce: 1500,
      quantum: 6000
    };

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      
      let currentDuration = DURATIONS[phase];
      let p = Math.min(100, (elapsed / currentDuration) * 100);
      setProgress(p);

      if (elapsed >= currentDuration) {
        // Transition to next phase
        startTime = now;
        setPhase(prev => {
          if (prev === 'stable') return 'collapsing';
          if (prev === 'collapsing') return 'bounce';
          if (prev === 'bounce') return 'quantum';
          return 'stable';
        });
      }
      
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [phase]);

  // Visual parameters based on phase
  const getVisuals = () => {
    switch (phase) {
      case 'stable':
        return { 
          radius: 120, 
          color: '#ffffff', 
          coreOpacity: 0.8, 
          label: 'Étoile à Neutrons',
          desc: 'Équilibre hydrostatique (Gravité vs Pression de dégénérescence)',
          shake: false,
          innerVisible: false
        };
      case 'collapsing':
        const collapseFactor = progress / 100;
        return { 
          radius: 120 - (collapseFactor * 90), // Shrinks to 30px
          color: '#ff4444', 
          coreOpacity: 1, 
          label: 'Effondrement Gravitationnel',
          desc: 'La gravité l\'emporte. La densité critique est dépassée. L\'objet chute.',
          shake: true,
          innerVisible: false
        };
      case 'bounce':
        return { 
          radius: 30 + (Math.sin(progress/10) * 8), // More pronounced bounce
          color: '#bc13fe', 
          coreOpacity: 1, 
          label: 'REBOND QUANTIQUE',
          desc: 'Pression Négative ! Le champ d\'échelle repousse la matière vers une coquille stable.',
          shake: true,
          innerVisible: true
        };
      case 'quantum':
        return { 
          radius: 45, 
          color: '#00f2ff', 
          coreOpacity: 0.4, 
          label: 'Étoile Quantique (Gravastar)',
          desc: 'Stabilisation. Coque fine de matière + Cœur de vide métrique. Pas de singularité.',
          shake: false,
          innerVisible: true
        };
    }
  };

  const visuals = getVisuals();

  return (
    <div className="bg-black/40 border border-white/10 rounded-xl p-6 my-12 relative overflow-hidden">
      <div className="flex justify-between items-start mb-6 relative z-10">
        <h4 className="text-accent font-mono text-sm uppercase tracking-wider flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${phase === 'quantum' ? 'bg-accent' : 'bg-white'} animate-pulse`}></span>
          Simulation Automatique : Cycle de Vie
        </h4>
        <div className="text-right">
             <div className="text-xs text-secondary font-mono uppercase">État Actuel</div>
             <div className={`font-bold font-mono ${phase === 'bounce' ? 'text-purple' : phase === 'quantum' ? 'text-accent' : 'text-white'}`}>{visuals.label}</div>
        </div>
      </div>

      <div className="relative h-[400px] w-full flex items-center justify-center perspective-1000 overflow-hidden bg-[radial-gradient(circle_at_center,#1a1a2e_0%,#000000_70%)] rounded-lg border border-white/5">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20"
             style={{
               backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
               backgroundSize: '40px 40px',
               transform: 'perspective(500px) rotateX(60deg) scale(2)',
               transformOrigin: 'center 60%'
             }}
        />

        {/* The Star Object */}
        <div 
          className={`relative transition-all duration-100 preserve-3d flex items-center justify-center ${visuals.shake ? 'animate-[shake_0.1s_infinite]' : ''}`}
          style={{ width: `${visuals.radius * 2}px`, height: `${visuals.radius * 2}px` }}
        >
          {/* Outer Shell (Event Horizon boundary) */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/30 animate-[spin-slow_20s_linear_infinite]" />
          
          {/* Main Body Glow */}
          <div 
            className="absolute inset-0 rounded-full blur-md transition-colors duration-300"
            style={{ backgroundColor: visuals.color, opacity: 0.2 }}
          />

          {/* INTERNAL SKELETON (Visible in Quantum Phase) */}
          {visuals.innerVisible && (
            <>
               {/* Metric Layers (The "Skeleton") */}
               {[1, 2, 3].map(i => (
                 <div 
                    key={i}
                    className="absolute rounded-full border border-accent/60"
                    style={{
                        width: `${100 - i * 20}%`,
                        height: `${100 - i * 20}%`,
                        transform: `rotateX(${i * 45}deg) rotateY(${phase === 'quantum' ? progress * 2 : 0}deg)`,
                        boxShadow: '0 0 10px rgba(0,242,255,0.2)'
                    }}
                 />
               ))}
               {/* The Core (Vacuum Energy) */}
               <div className="absolute w-[20%] h-[20%] bg-white rounded-full shadow-[0_0_20px_white] animate-pulse" />
            </>
          )}

          {/* Standard Matter Surface (Hidden in Quantum Phase to show skeleton) */}
          {!visuals.innerVisible && (
             <div 
                className="absolute inset-2 rounded-full transition-colors duration-300"
                style={{ 
                    background: `radial-gradient(circle at 30% 30%, ${visuals.color}, black)`,
                    opacity: visuals.coreOpacity
                }}
             />
          )}

          {/* Shockwave effect on bounce */}
          {phase === 'bounce' && (
              <div className="absolute inset-0 rounded-full border-4 border-white animate-ping" />
          )}

        </div>

        {/* Info Overlay */}
        <div className="absolute bottom-4 left-0 right-0 text-center px-4">
             <div className="inline-block bg-black/70 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-sm text-secondary shadow-xl">
                 {visuals.desc}
             </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-accent transition-all duration-100 ease-linear" style={{ width: `${progress}%` }} />

      </div>

      <style>{`
        @keyframes shake {
            0% { transform: translate(1px, 1px) rotate(0deg); }
            10% { transform: translate(-1px, -2px) rotate(-1deg); }
            20% { transform: translate(-3px, 0px) rotate(1deg); }
            30% { transform: translate(3px, 2px) rotate(0deg); }
            40% { transform: translate(1px, -1px) rotate(1deg); }
            50% { transform: translate(-1px, 2px) rotate(-1deg); }
            60% { transform: translate(-3px, 1px) rotate(0deg); }
            70% { transform: translate(3px, 1px) rotate(-1deg); }
            80% { transform: translate(-1px, -1px) rotate(1deg); }
            90% { transform: translate(1px, 2px) rotate(0deg); }
            100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
};