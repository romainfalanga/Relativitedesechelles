import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: React.ReactNode;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-6 flex justify-between items-start md:items-center group"
      >
        <span className={`text-lg font-light transition-colors pr-4 leading-snug ${isOpen ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>
          {question}
        </span>
        <span className={`text-2xl font-thin transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-45 text-accent' : 'text-secondary'}`}>
          +
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[800px] opacity-100 pb-8' : 'max-h-0 opacity-0'}`}>
        <div className="text-secondary leading-relaxed pl-4 border-l-2 border-accent/20 text-base md:text-lg font-light">
          {answer}
        </div>
      </div>
    </div>
  );
};

export const FAQSection: React.FC = () => {
  return (
    <div className="bg-white/5 rounded-xl border border-white/10 p-6 md:p-12 my-24 scroll-mt-24" id="faq">
      <h3 className="text-3xl text-white font-normal mb-12 flex items-center gap-4 border-b border-white/10 pb-6">
        <span className="text-purple text-4xl font-thin">?</span> 
        Questions Fréquentes & Analyse Scientifique
      </h3>
      
      <div className="flex flex-col">
        <FAQItem 
          question="Le modèle est-il compatible avec la Relativité Générale d'Einstein ?"
          answer="Oui, absolument. La Relativité des Échelles est une extension, pas une réfutation. À notre échelle macroscopique, les termes liés à la dimension d'échelle (ε) deviennent négligeables, et l'on retrouve exactement les équations d'Einstein (g_μν). C'est le principe de correspondance : Newton est un cas limite d'Einstein, qui est un cas limite de la Relativité d'Échelle."
        />
        <FAQItem 
          question="Pourquoi ne voit-on pas cette 5ème dimension ?"
          answer="Nous la voyons tout le temps, mais nous l'appelons 'zoom' ou 'résolution'. Contrairement aux dimensions spatiales supplémentaires de la théorie des cordes (qui sont enroulées et microscopiques), la dimension d'échelle est macroscopique. C'est la liberté de parcourir l'univers du proton à la galaxie. Le modèle la géométrise simplement au lieu de la traiter comme un paramètre passif."
        />
        <FAQItem 
          question="En quoi diffère-t-elle de la Théorie des Cordes ?"
          answer="La Théorie des Cordes ajoute des dimensions spatiales compactes pour unifier les forces. La Relativité des Échelles n'ajoute pas d'espace supplémentaire, mais redéfinit la structure de l'espace-temps existant en le rendant fractal (non-différentiable). Elle est 'background independent' et ne nécessite pas de supersymétrie non-observée."
        />
        <FAQItem 
          question="Comment expliquez-vous le 'Bullet Cluster' sans Matière Noire ?"
          answer="Dans le Bullet Cluster, le centre de gravité est décalé par rapport à la matière visible. Les défenseurs de la Matière Noire y voient une preuve de particules invisibles. Dans la Relativité des Échelles, lors d'une collision violente, le champ scalaire Σ (la tension de l'espace) peut se découpler transitoirement de la matière baryonique. Ce que l'on observe n'est pas un nuage de particules fantômes, mais une 'vague' de déformation métrique persistante, un soliton d'échelle."
        />
        <FAQItem 
          question="Le problème de la Constante Cosmologique est-il résolu ?"
          answer="Le modèle standard prédit une énergie du vide 10^120 fois trop grande (la pire prédiction de la physique). Dans la Relativité des Échelles, l'énergie du vide n'est pas une constante, mais dépend de l'échelle. En intégrant correctement sur la dimension fractale, la valeur renormalisée à l'échelle cosmologique correspond naturellement à l'accélération observée, sans ajustement fin."
        />
        <FAQItem 
          question="Est-ce cohérent avec les ondes gravitationnelles (LIGO/Virgo) ?"
          answer="Oui. La théorie prédit que les ondes gravitationnelles tensorielles se propagent à la vitesse c, en accord avec GW170817. Cependant, elle prédit aussi l'existence potentielle de modes scalaires longitudinaux (ondes de respiration de l'espace) qui pourraient être détectés par de futurs interféromètres plus sensibles (LISA, Einstein Telescope), offrant un moyen de falsifier ou valider le modèle."
        />
        <FAQItem 
          question="Le Rasoir d'Ockham ne favorise-t-il pas le modèle standard ?"
          answer="Au contraire. Le modèle standard actuel nécessite : l'Inflaton, la Matière Noire froide, l'Énergie Sombre et le réglage fin de la constante cosmologique (4 entités hypothétiques inconnues) pour fonctionner. La Relativité des Échelles n'ajoute qu'un seul principe géométrique (la covariance d'échelle) et explique ces phénomènes comme des manifestations de la géométrie. Elle est donc plus économe en hypothèses ad-hoc."
        />
        <FAQItem 
          question="Quelles sont les prédictions testables ?"
          answer="1. Des déviations subtiles des orbites planétaires à très longue période. 2. Une relation universelle précise entre la masse des trous noirs supermassifs et la dispersion des vitesses galactiques (relation M-sigma) dérivée géométriquement. 3. La structure fractale de la distribution des galaxies à très grande échelle."
        />
      </div>
    </div>
  );
};