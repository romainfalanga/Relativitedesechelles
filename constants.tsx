import React from 'react';
import { SectionData } from './types';
import { FormulaCard } from './components/FormulaCard';
import { ScaleExplorer } from './components/visualizations/ScaleExplorer';
import { CosmoViz } from './components/visualizations/CosmoViz';
import { QuantumCollapse } from './components/visualizations/QuantumCollapse';
import { GalaxyRotation } from './components/visualizations/GalaxyRotation';
import { ElasticRuler } from './components/visualizations/ElasticRuler';
import { NeutronStarCooling } from './components/visualizations/NeutronStarCooling';
import { ScaleDeformation3D } from './components/visualizations/ScaleDeformation3D';
import { NeutronStar3D } from './components/visualizations/NeutronStar3D';
// FAQSection import removed from here as it's used in App.tsx

export const SECTIONS: SectionData[] = [
  {
    id: "fondations",
    title: "I. La 5ème Dimension",
    shortTitle: "La 5ème Dimension",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          Pour formaliser cette intuition, nous introduisons une nouvelle coordonnée dans la structure de l'espace-temps. 
          Cette démarche s'inscrit dans la continuité des travaux sur la géométrie fractale de l'espace-temps (Nottale et al.), postulant que la structure de l'univers dépend de l'échelle d'observation.
        </p>
        
        <FormulaCard
          title="Coordonnée d'Échelle"
          formula="$$ \varepsilon = \log_{10}\left(\frac{\ell_{\text{ref}}}{\ell}\right) $$"
          narrative={
            <span>
              <strong>Définition formelle :</strong> <span className="font-mono text-accent">ε</span> mesure la position dans la dimension d'échelle. C'est le logarithme du rapport de zoom. Cette transformation rend le groupe de dilatation additif et isomorphe au groupe des translations, permettant de traiter l'échelle comme une dimension spatiale physique.
            </span>
          }
        />
        <FormulaCard
          title="Le Champ Scalaire Σ"
          formula="$$ T_\varepsilon = \frac{d\Sigma}{d\varepsilon} $$"
          narrative={
            <span>
              <strong>Le Concept Clé :</strong> L'univers possède une "tension" interne. Le facteur d'échelle <span className="font-mono text-accent">Σ(x, ε)</span> est le champ qui relie la géométrie locale à la profondeur. Sa dérivée, la tension <span className="font-mono text-accent">T_ε</span>, dicte comment les lois physiques s'adaptent, agissant comme un potentiel effectif dans l'équation des géodésiques.
            </span>
          }
        />
      </>
    )
  },
  {
    id: "geometrie",
    title: "II. Géométrie 5D et Mesure",
    shortTitle: "Géométrie & Mesure",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          Nous redéfinissons l'intervalle d'espace-temps invariant pour inclure les variations d'échelle, garantissant la covariance de la théorie.
        </p>
        <FormulaCard
          title="L'Intervalle Étendu"
          formula="$$ ds^2 = g_{\mu\nu}(x,\varepsilon)dx^\mu dx^\nu + \Sigma^2(x,\varepsilon)d\varepsilon^2 $$"
          narrative="L'ajout du terme Σ²dε² empêche l'univers de s'écraser en un point (singularité). Le mouvement peut se transférer vers la dimension d'échelle (dε), conservant une 'distance' physique finie dans l'espace des phases étendu."
        />
        <FormulaCard
          title="La Métrique Mesurée"
          formula="$$ \bar{g}_{\mu\nu} = \Sigma^2 g_{\mu\nu} $$"
          narrative="C'est ici que la théorie rejoint l'observation. Nos instruments sont constitués de matière et soumis à l'échelle. Ce que nous percevons (ḡ) est la métrique réelle (g) modulée par l'état du champ d'échelle (Σ), une transformation conforme locale."
        />
      </>
    )
  },
  {
    id: "action",
    title: "III. Le Formalisme Lagrangien",
    shortTitle: "L'Action 5D",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          La dynamique du système découle d'un Principe de Moindre Action étendu. C'est la pierre angulaire qui assure la cohérence mathématique du modèle.
        </p>
        <FormulaCard
          title="L'Action Universelle"
          formula="$$ S = \int d^4x d\varepsilon \sqrt{-g} \left[ \frac{R_{(5)}}{16\pi G} - \frac{1}{2}g^{AB}\partial_A\Sigma \partial_B\Sigma - V(\Sigma) + \mathcal{L}_{\text{mat}} \right] $$"
          narrative="Cette équation unifie la gravité (R), la dynamique d'échelle (termes cinétiques), et la matière. Sa variation donne les équations d'Einstein étendues et l'équation d'état du champ scalaire."
        />
        <FormulaCard
          title="Équation du Champ d'Échelle"
          formula="$$ \Box_5 \Sigma - V'(\Sigma) = \alpha T $$"
          narrative="Le champ Σ est sourcé par la trace du tenseur énergie-impulsion de la matière (T). Là où il y a de la masse, le champ d'échelle se déforme, créant des effets gravitationnels supplémentaires (simulant la Matière Noire sans particule exotique)."
        />
      </>
    )
  },
  {
    id: "cosmologie",
    title: "IV. Une Nouvelle Cosmologie",
    shortTitle: "Cosmologie Interne",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          Les formules décrivant l'expansion comme une variation métrique interne, résolvant le problème de la constante cosmologique.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormulaCard
            title="Le Glissement Global"
            formula="$$ \dot{\Sigma}_U = H_\varepsilon \Sigma_U $$"
            narrative="L'univers ne gonfle pas vers 'l'extérieur'. C'est sa règle de mesure interne Σ_U qui glisse vers l'infiniment petit, un phénomène analogue à une invariance d'échelle brisée spontanément."
          />
          <FormulaCard
            title="Redshift Métrique"
            formula="$$ 1+z = \frac{\Sigma_U(t_{\text{obs}})}{\Sigma_U(t_{\text{em}})} $$"
            narrative="Le rougissement n'est pas Doppler, mais métrique. C'est le ratio des échelles fondamentales entre l'émission et l'observation."
          />
        </div>
      </>
    )
  },
  {
    id: "astres",
    title: "V. La Fin des Singularités",
    shortTitle: "Astres Quantiques",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          La pression d'échelle contrebalance l'effondrement gravitationnel, éliminant les infinis non-physiques de la Relativité Générale.
        </p>
        <FormulaCard
          title="Pression d'Échelle"
          formula="$$ P_\varepsilon = \frac{\hbar c}{L_0^4} \Sigma^{4\xi} $$"
          narrative="Lorsque la matière s'effondre, Σ augmente drastiquement, générant une pression P_ε d'origine géométrique qui stabilise l'étoile avant la singularité."
        />
      </>
    )
  },
  {
    id: "galaxies",
    title: "VI. Galaxies & Matière Noire",
    shortTitle: "Galaxies & Amas",
    content: (
      <>
        <p className="mb-8 text-secondary text-lg font-light leading-relaxed">
          Application aux courbes de rotation galactiques. Le modèle reproduit la dynamique MOND (Modified Newtonian Dynamics) comme une approximation en champ faible de la métrique 5D.
        </p>
        
        {/* Galaxy Visualization Moved to Intro as requested, but keeping Formula here */}

        <FormulaCard
          title="Relation d'Accélération (RAR)"
          formula="$$ g_{\text{obs}} = g_{\text{bar}} \times G[\Sigma_L] $$"
          narrative="La gravité newtonienne (g_bar) est amplifiée par le champ d'échelle local. En périphérie des galaxies, le gradient de Σ_L maintient une tension métrique. C'est cette tension qui retient les étoiles."
        />
      </>
    )
  }
];

export const INTRO_CONTENT = (
  <div className="space-y-16 text-lg leading-relaxed text-gray-300 font-light">
    
    {/* Introduction Générale */}
    <div>
        <h3 className="text-2xl text-white font-normal mb-6 border-l-4 border-purple pl-4">Introduction & Contexte Scientifique</h3>
        <p className="mb-4">
            Depuis plus d’un siècle, la physique moderne repose sur deux piliers fondamentaux : la <strong>Relativité Générale</strong> (1915) et la <strong>Mécanique Quantique</strong> (1920s). Ces deux théories ont bouleversé notre vision du monde. La première décrit la géométrie de l’espace et du temps à l’échelle cosmique, tandis que la seconde explore les comportements probabilistes de la matière à l’échelle subatomique.
        </p>
        <p>
            Cependant, l'incompatibilité formelle entre ces cadres suggère l'existence d'une structure sous-jacente plus fondamentale. Entre l’infiniment grand et l’infiniment petit, un vide conceptuel subsiste : un domaine où la géométrie lisse d'Einstein et le quanta discret de Planck doivent se rejoindre.
        </p>
    </div>

    {/* Les Frontières du Savoir */}
    <div className="bg-white/5 p-8 rounded-xl border border-white/10">
        <h3 className="text-xl text-white font-normal mb-6 flex items-center gap-2">
            <span className="text-accent">⚠</span> Les Anomalies du Modèle Standard
        </h3>
        <p className="mb-4 text-secondary text-base">
            Aux limites des équations actuelles apparaissent trois ruptures majeures. Elles ne sont pas de simples détails, mais les signes d’un manque structurel dans notre ontologie physique.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <li className="bg-black/40 p-4 rounded border-t border-accent/30">
                <strong className="text-white block mb-2">Les Singularités</strong> 
                <span className="text-sm">L'apparition d'infinis (densité, courbure) dans les trous noirs signale l'effondrement de la théorie, pas de la réalité.</span>
            </li>
            <li className="bg-black/40 p-4 rounded border-t border-accent/30">
                <strong className="text-white block mb-2">Matière Noire</strong> 
                <span className="text-sm">Les galaxies tournent trop vite. Il manque 85% de la masse de l'univers selon les modèles actuels.</span>
            </li>
            <li className="bg-black/40 p-4 rounded border-t border-accent/30">
                <strong className="text-white block mb-2">L’Énergie Sombre</strong> 
                <span className="text-sm">L'accélération de l'expansion nécessite l'ajout ad-hoc d'une énergie du vide inexpliquée.</span>
            </li>
        </ul>
    </div>

    {/* La Relativité des Échelles */}
    <div>
        <h3 className="text-2xl text-accent font-normal mb-6">La Relativité des Échelles</h3>
        <p className="mb-8">
            La théorie propose que l'univers ne s'étende pas seulement dans l'espace (x, y, z) et le temps (t), mais possède une profondeur intrinsèque : l'échelle. L'invariance d'échelle devient une symétrie fondamentale, au même titre que l'invariance de Lorentz.
        </p>
        
        <ScaleExplorer />

        <h4 className="text-xl text-white font-normal mt-12 mb-4">Le Continuum Espace-Temps-Échelle</h4>
        <p className="mb-4">
            Nous introduisons une cinquième coordonnée, <span className="text-accent font-mono">ε (epsilon)</span>. Elle représente la résolution à laquelle un système est défini. L'univers devient une variété à 5 dimensions où se déplacer en échelle (zoomer) est équivalent géométriquement à se déplacer dans l'espace.
        </p>

        {/* 3D VISUALIZATION: Scale Contraction */}
        <ScaleDeformation3D />

    </div>

    {/* L'image de la règle universelle */}
    <div>
        <h3 className="text-2xl text-white font-normal mb-6">Métrique Variable & Règle Universelle</h3>
        <p className="mb-8">
            Pour comprendre l'effet physique, imaginez une règle cosmique. En Relativité d'Échelle, la "taille" des unités de mesure n'est pas absolue mais dépend du potentiel d'échelle local.
            Lorsque la densité d'énergie augmente, la "règle" interne de l'espace se dilate.
        </p>
        
        <ElasticRuler />
    </div>

    {/* La Clé des Paradoxes */}
    <div>
        <h2 className="text-3xl text-accent border-b border-white/10 pb-4 mb-8">Résolution des Paradoxes</h2>
        <p className="mb-12 text-secondary">
            L'application de ce formalisme 5D offre des solutions naturelles aux problèmes ouverts, sans paramètres libres arbitraires.
        </p>

        {/* Singularités & Étoiles Quantiques */}
        <div className="mb-16 border-l-2 border-white/10 pl-6 hover:border-accent/50 transition-colors">
            <h3 className="text-2xl text-white font-normal mb-4">1. La Fin des Trous Noirs : L'Ère des Étoiles Quantiques</h3>
            <p className="mb-6">
                L'effondrement gravitationnel n'est plus un point d'arrêt. La matière glisse vers une profondeur d'échelle élevée. Le terme de pression géométrique $P_\varepsilon$ stabilise l'astre.
                <br/><br/>
                Contrairement au trou noir qui cache une singularité (un "bug" mathématique), l'<strong>Étoile Quantique</strong> est un objet physique réel, stable, avec une structure interne organisée en couches métriques.
            </p>
            
            {/* NEW AUTOMATIC 3D VISUALIZATION */}
            <NeutronStar3D />

            <div className="mt-8 bg-purple/10 p-6 rounded border border-purple/30">
                <h4 className="text-purple font-mono mb-2">LE CONCEPT D'ÉTOILE QUANTIQUE</h4>
                <p className="text-sm">
                    Aussi appelée "Gravastar" ou "Étoile de Planck", cette structure remplace la singularité centrale. C'est une bulle d'espace-temps où la métrique s'est inversée pour contrer la gravité. L'intérieur n'est pas du vide, mais un état de condensat de Bose-Einstein gravitationnel.
                </p>
            </div>
        </div>

        {/* Refroidissement */}
        <div className="mb-16 border-l-2 border-white/10 pl-6 hover:border-accent/50 transition-colors">
            <h3 className="text-2xl text-white font-normal mb-4">2. Thermodynamique des Échelles</h3>
            <p className="mb-6">
                Dans une étoile à neutrons, le gradient de la coordonnée d'échelle agit comme une barrière entropique. Les couches internes et externes sont "désaccordées" métriquement, ralentissant le flux thermique radial.
            </p>
            <NeutronStarCooling />
        </div>

        {/* Matière Noire & Galaxies (MOVED HERE) */}
        <div className="mb-16 border-l-2 border-white/10 pl-6 hover:border-accent/50 transition-colors">
            <h3 className="text-2xl text-white font-normal mb-4">3. Galaxies : L'illusion de la Matière Noire</h3>
            <p className="mb-6">
                Pourquoi les étoiles en périphérie des galaxies tournent-elles si vite ? Pas besoin de matière invisible. 
                C'est le champ d'échelle $\Sigma$ qui, tendu par la masse de la galaxie, modifie la loi de la gravité à grande distance.
            </p>
            <GalaxyRotation />
        </div>

        {/* Expansion */}
        <div className="mb-16 border-l-2 border-white/10 pl-6 hover:border-accent/50 transition-colors">
            <h3 className="text-2xl text-white font-normal mb-4">4. L’Expansion sans Énergie Sombre</h3>
            <p className="mb-6">
                L'accélération cosmique est un effet de perspective 5D. La "règle" universelle subit une dérive séculaire vers les petites échelles. Ce glissement métrique, perçu depuis notre référentiel, imite parfaitement une fuite des galaxies.
            </p>
            <CosmoViz />
        </div>
    </div>
    
    <div className="bg-gradient-to-r from-purple/10 to-transparent border border-purple/20 p-8 rounded-xl mt-16">
        <h3 className="text-xl text-purple mb-4 font-mono">Formalisme & Équations de Champ</h3>
        <p className="text-sm mb-4">
            La force de cette théorie réside dans sa capacité à dériver ces résultats à partir d'un principe variationnel unique (Action 5D). 
            La section suivante détaille les équations lagrangiennes qui gouvernent cette nouvelle physique.
        </p>
        <p className="text-xs text-secondary uppercase tracking-widest">
            ↓ Analyse Mathématique Détaillée
        </p>
    </div>

  </div>
);