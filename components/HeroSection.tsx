import React, { useEffect, useRef } from 'react';

interface HeroSectionProps {
  id: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ id }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!contentRef.current) return;
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;
      contentRef.current.style.transform = `translateX(${x}px) translateY(${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScrollDown = () => {
    // Scroll to the start of the intro content which follows the hero
    const introElement = document.getElementById('intro-content');
    if (introElement) {
        introElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={id} className="min-h-[80vh] flex flex-col justify-center relative overflow-hidden px-4 md:px-0 mb-12">
      <div 
        ref={contentRef}
        className="transition-transform duration-100 ease-out z-10"
      >
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-thin mb-8 leading-none bg-clip-text text-transparent bg-gradient-to-r from-white to-secondary tracking-tighter">
          L'UNIVERS A UNE<br/>
          <span className="text-accent font-normal">PROFONDEUR.</span>
        </h1>
        <p className="text-xl md:text-2xl text-secondary font-light mb-12 max-w-2xl border-l-2 border-purple pl-6">
          Au-delà de l'espace et du temps, découvrez la dimension d'échelle.
          <br/>
          <span className="text-sm text-gray-500 mt-2 block font-mono">UNE NOUVELLE ARCHITECTURE DU RÉEL</span>
        </p>
      </div>

      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-sm text-secondary animate-bounce cursor-pointer flex flex-col items-center gap-2 hover:text-accent transition-colors pb-8"
        onClick={handleScrollDown}
      >
        <span>COMMENCER LE VOYAGE</span>
        <span>↓</span>
      </div>
    </section>
  );
};