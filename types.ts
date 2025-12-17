
// FIX: Import React to provide the type for 'React.ComponentType'.
import type * as React from 'react';

export interface MindMapNode {
  name: string;
  children?: MindMapNode[];
  width?: number; // Optional property to store calculated text width
}

export type InputMode = 'suggestion' | 'pdf' | 'text' | 'web' | 'image';

export interface Tab {
  id: InputMode;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Flashcard {
  question: string;
  answer: string;
}
