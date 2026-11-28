export type BeautyCategory = 'All' | 'Skincare' | 'Makeup' | 'Haircare' | 'Fragrances';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ProductSpotlight {
  id: string;
  category: Exclude<BeautyCategory, 'All'>;
  line: string;
  name: string;
  keyActive: string;
  description: string;
  image: string;
  imageAlt: string;
  advisorPrompt: string;
}

export interface PromptStarter {
  id: string;
  category: Exclude<BeautyCategory, 'All'>;
  label: string;
  prompt: string;
}
