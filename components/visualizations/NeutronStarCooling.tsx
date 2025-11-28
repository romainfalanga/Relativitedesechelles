import React, { useState } from 'react';

export const NeutronStarCooling: React.FC = () => {
  const [model, setModel] = useState<'standard' | 'scale'>('standard');

  return (
    <div className="bg-black/30 border border-accent/20 rounded-xl p-6 my-8">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-accent font-mono text-sm uppercase tracking-wider">Simulation : Thermodynamique & Échelle</h4>
        <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
            <button 
                onClick={() => setModel('standard')}
                className={`px-3 py-1 text-xs rounded transition-all duration-300 ${model === 'standard' ? 'bg-secondary text-black font-bold' : 'text-secondary hover:text-white'}`}
            >
                Modèle Standard
            </button>
            <button 
                onClick={() => setModel('scale')}
                className={`px-3 py-1 text-xs rounded transition-all duration-300 ${model === 'scale' ? 'bg-accent text-black font-bold shadow-[0_0_10px_rgba(0,242,255,0.4)]' : 'text-secondary hover:text-white'}`}
            >
                Relativité d'Échelle
            </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center py-4 overflow-hidden relative min-h-[250px]">
        
        {/* The Star Visualization */}
        <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
            {/* Layers */}
            {[1, 2, 3, 4].map(i => (
                <div 
                    key={i}
                    className={`absolute rounded-full border transition-all duration-700`}
                    style={{
                        width: `${100 - i * 20}%`,
                        height: `${100 - i * 20}%`,
                        borderColor: model === 'scale' ? `rgba(188, 19, 254, ${0.3 + i * 0.1})` : 'rgba(255,255,255,0.1)',
                        // In scale model, layers represent different scale metrics
                        borderWidth: model === 'scale' ? '2px' : '1px',
                        transform: model === 'scale' ? `scale(${1 - i * 0.05 * Math.sin(Date.now()/1000)})` : 'none'
                    }}
                />
            ))}
            
            {/* Core */}
            <div className="absolute w-6 h-6 bg-white rounded-full shadow-[0_0_30px_white] z-20 animate-pulse" />

            {/* Heat Particles escaping */}
            <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                     <div key={`p-${i}`} className="absolute top-1/2 left-1/2 w-full h-0" style={{ transform: `rotate(${i * 45}deg)` }}>
                         <div 
                            className="w-1.5 h-1.5 bg-yellow-200 rounded-full shadow-[0_0_5px_orange] absolute left-0 top-0 opacity-0"
                            style={{
                                animation: `moveOut ${model === 'standard' ? '1.5s' : '4s'} linear infinite`,
                                animationDelay: `${i * 0.2}s`
                            }}
                         />
                     </div>
                 ))}
            </div>
            
            <style>{`
                @keyframes moveOut {
                    0% { transform: translateX(0); opacity: 1; }
                    80% { opacity: 1; }
                    100% { transform: translateX(100px); opacity: 0; }
                }
            `}</style>
        </div>

        {/* Narrative Panel */}
        <div className="flex-1 text-sm text-secondary leading-relaxed border-l border-white/10 pl-4">
             {model === 'standard' ? (
                 <>
                    <strong className="text-white block mb-2">Refroidissement Classique</strong>
                    <p>La chaleur (particules jaunes) s'échappe librement du cœur vers la surface. Rien ne freine la dissipation thermique. 
                    <br/><br/>
                    <span className="text-red-400">Problème :</span> Les observations montrent que les étoiles à neutrons se refroidissent beaucoup plus vite que ce modèle ne le prédit.</p>
                 </>
             ) : (
                 <>
                    <strong className="text-purple block mb-2">Effet de Profondeur d'Échelle</strong>
                    <p>Les couches internes ne vibrent pas à la même "échelle" que les couches externes (cercles violets).
                    Le transfert d'énergie est ralenti par ce désaccord métrique (comme un son traversant des matériaux différents).
                    <br/><br/>
                    <span className="text-accent">Solution :</span> Le refroidissement observé correspond à ce freinage structurel.</p>
                 </>
             )}
        </div>
      </div>
    </div>
  );
};