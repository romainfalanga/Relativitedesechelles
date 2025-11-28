import React from 'react';

export interface SectionData {
  id: string;
  title: string;
  shortTitle: string; // For sidebar
  content: React.ReactNode;
}

export interface MathJaxGlobal {
  typesetPromise?: (elements?: HTMLElement[]) => Promise<void>;
  typeset?: (elements?: HTMLElement[]) => void;
}

declare global {
  interface Window {
    MathJax?: MathJaxGlobal;
  }
}