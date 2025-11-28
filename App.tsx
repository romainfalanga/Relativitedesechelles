import React, { useEffect, useState, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SECTIONS, INTRO_CONTENT } from './constants';
import { SectionData } from './types';
import { FAQSection } from './components/FAQSection';

function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('intro');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  
  // Ref to track if initial MathJax render is done
  const mathJaxRendered = useRef(false);

  // MathJax handling
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const renderMath = () => {
      if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise().then(() => {
            mathJaxRendered.current = true;
        }).catch((err: any) => console.log('MathJax error:', err));
      } else if (window.MathJax && window.MathJax.typeset) {
        window.MathJax.typeset();
        mathJaxRendered.current = true;
      }
    };

    // Attempt render immediately (if script loaded) or retry
    renderMath();
    
    // Safety check for delayed script load
    timeoutId = setTimeout(renderMath, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  // Intersection Observer for scroll highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section is near top/middle
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSectionId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe all sections including FAQ
    const ids = ['intro', ...SECTIONS.map(s => s.id), 'faq', 'conclusion'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSectionId(id);
      setIsMobileNavOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(29,29,65,0.2)_0%,transparent_60%)] opacity-70"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple/5 blur-[120px] rounded-full mix-blend-screen opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 blur-[100px] rounded-full mix-blend-screen opacity-20"></div>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="fixed top-4 right-4 z-[60] md:hidden p-2 bg-card backdrop-blur-md border border-white/10 rounded-lg text-accent"
        onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
      >
        {isMobileNavOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        )}
      </button>

      {/* Sidebar Navigation */}
      <Navbar 
        sections={SECTIONS} 
        activeSectionId={activeSectionId} 
        onNavigate={handleNavigate} 
        isMobileOpen={isMobileNavOpen}
      />

      {/* Main Content Area */}
      <main className="md:ml-64 p-6 md:p-16 lg:p-24 max-w-7xl mx-auto transition-all duration-300">
        
        {/* Intro Section Wrapper */}
        <div id="intro">
            <HeroSection id="hero" />
            <div id="intro-content" className="scroll-mt-24">
                {INTRO_CONTENT}
            </div>
        </div>

        <div className="space-y-24 md:space-y-32 pb-24 mt-32">
          {SECTIONS.map((section: SectionData) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 fade-in-section border-t border-white/5 pt-16">
              <h2 className="text-2xl md:text-3xl font-mono text-accent pb-4 mb-12 flex flex-col md:flex-row md:items-baseline gap-2">
                <span>{section.title}</span>
              </h2>
              {section.content}
            </section>
          ))}
          
          {/* FAQ Section before Conclusion */}
          <div id="faq" className="scroll-mt-24">
            <FAQSection />
          </div>
          
          <section id="conclusion" className="mt-32 pt-16 md:pt-32 pb-16 px-4 md:px-16 text-center relative border-t border-white/5">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none rounded-3xl"></div>
             <h2 className="text-3xl text-accent font-mono mb-8 inline-block border-b border-accent/20 pb-2">Vers une Physique Unifiée</h2>
             <p className="text-lg md:text-xl text-secondary leading-relaxed max-w-3xl mx-auto">
                La Relativité des Échelles ne détruit pas les anciennes théories, elle les englobe. 
                De Newton à Einstein, chaque modèle est une approximation valide à une échelle donnée. 
                En ajoutant la profondeur <span className="text-accent font-mono">ε</span>, nous fermons la boucle géométrique de l'univers.
                Le cosmos n'est pas vide et froid ; c'est un tissu élastique, vivant, qui s'ajuste en permanence à son propre contenu.
             </p>
             <div className="mt-12 font-mono text-purple text-sm tracking-widest opacity-80 uppercase">
               Romain Falanga
             </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;