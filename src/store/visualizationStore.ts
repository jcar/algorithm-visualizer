import { create } from 'zustand';
import { VisualizationState, VisualizationStep } from '@/types/visualization';

interface VisualizationStore extends VisualizationState {
  setSteps: (steps: VisualizationStep[]) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
}

export const useVisualizationStore = create<VisualizationStore>((set, get) => ({
  steps: [],
  currentStep: 0,
  isPlaying: false,
  speed: 1000, // 1 second by default

  setSteps: (steps) => set({ steps, currentStep: 0 }),
  
  setCurrentStep: (step) => {
    const { steps } = get();
    const clampedStep = Math.max(0, Math.min(step, steps.length - 1));
    set({ currentStep: clampedStep });
  },

  nextStep: () => {
    const { currentStep, steps } = get();
    if (currentStep < steps.length - 1) {
      set({ currentStep: currentStep + 1 });
    } else {
      set({ isPlaying: false });
    }
  },

  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 });
    }
  },

  play: () => set({ isPlaying: true }),
  
  pause: () => set({ isPlaying: false }),
  
  reset: () => set({ currentStep: 0, isPlaying: false }),
  
  setSpeed: (speed) => set({ speed }),
}));