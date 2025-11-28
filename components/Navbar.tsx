import React from 'react';
import { SectionData } from '../types';

interface NavbarProps {
  sections: SectionData[];
  activeSectionId: string;
  onNavigate: (id: string) => void;
  isMobileOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ sections, activeSectionId, onNavigate, isMobileOpen }) => {
  return (
    <nav className={`
      fixed top-0 left-0 w-64 h-screen bg-background/80 backdrop-blur-md border-r border-white/5 
      flex flex-col p-8 z-50 transition-transform duration-300 ease-in-out
      ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="font-mono font-bold text-xl text-accent mb-12 tracking-tighter leading-tight select-none cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        Σ RELATIVITÉ<br />DES ÉCHELLES
      </div>
      
      <ul className="flex-1 overflow-y-auto space-y-4">
        <li>
          <a 
            href="#intro"
            onClick={(e) => { e.preventDefault(); onNavigate('intro'); }}
            className={`
              block pl-3 text-sm transition-all duration-300 border-l-2
              ${activeSectionId === 'intro' 
                ? 'text-primary border-accent pl-4 text-shadow-glow' 
                : 'text-secondary border-transparent hover:text-primary hover:pl-4 hover:border-accent/50'}
            `}
          >
            Manifeste
          </a>
        </li>
        {sections.map((section) => (
          <li key={section.id}>
            <a 
              href={`#${section.id}`}
              onClick={(e) => { e.preventDefault(); onNavigate(section.id); }}
              className={`
                block pl-3 text-sm transition-all duration-300 border-l-2
                ${activeSectionId === section.id 
                  ? 'text-primary border-accent pl-4 text-shadow-glow' 
                  : 'text-secondary border-transparent hover:text-primary hover:pl-4 hover:border-accent/50'}
              `}
            >
              {section.shortTitle}
            </a>
          </li>
        ))}
        <li>
            <a 
              href="#conclusion"
              onClick={(e) => { e.preventDefault(); onNavigate('conclusion'); }}
              className={`
                block pl-3 text-sm transition-all duration-300 border-l-2
                ${activeSectionId === 'conclusion' 
                  ? 'text-primary border-accent pl-4 text-shadow-glow' 
                  : 'text-secondary border-transparent hover:text-primary hover:pl-4 hover:border-accent/50'}
              `}
            >
              Synthèse
            </a>
        </li>
      </ul>

      <div className="mt-8 pt-8 border-t border-white/5 text-xs text-secondary font-mono">
        v1.0.4 // Alpha
      </div>
    </nav>
  );
};