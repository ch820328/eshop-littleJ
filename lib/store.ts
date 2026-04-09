import { create } from 'zustand';

interface CustomizationState {
  text: string;
  font: string;
  fontSize: number;
  color: string;
  position: { x: number; y: number };
  scale: number;
  imageUrl?: string;
  setText: (text: string) => void;
  setFont: (font: string) => void;
  setFontSize: (size: number) => void;
  setPosition: (pos: { x: number; y: number }) => void;
  setScale: (scale: number) => void;
  setImageUrl: (url: string | undefined) => void;
  reset: () => void;
}

export const useCustomizationStore = create<CustomizationState>((set) => ({
  text: '',
  font: 'Inter',
  fontSize: 24,
  color: '#D4AF37', // Gold 
  position: { x: 50, y: 50 },
  scale: 1,
  imageUrl: undefined,
  setText: (text) => set({ text }),
  setFont: (font) => set({ font }),
  setFontSize: (fontSize) => set({ fontSize }),
  setPosition: (position) => set({ position }),
  setScale: (scale) => set({ scale }),
  setImageUrl: (imageUrl) => set({ imageUrl }),
  reset: () => set({ text: '', font: 'Inter', fontSize: 24, position: { x: 50, y: 50 }, scale: 1, imageUrl: undefined }),
}));
