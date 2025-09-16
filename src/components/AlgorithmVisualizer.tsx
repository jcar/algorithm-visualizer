'use client';

import { useEffect, useCallback } from 'react';
import { useVisualizationStore } from '@/store/visualizationStore';
import DynamicVisualization from './DynamicVisualization';
import VisualizationControls from './VisualizationControls';
// Sorting algorithms
import { generateBubbleSortSteps } from '@/algorithms/bubbleSort';
import { generateSelectionSortSteps } from '@/algorithms/selectionSort';
import { generateInsertionSortSteps } from '@/algorithms/insertionSort';
import { generateShellSortSteps } from '@/algorithms/shellSort';
import { generateMergeSortSteps } from '@/lib/algorithms/mergeSortTreeSteps';
import { generateQuickSortSteps } from '@/lib/algorithms/quickSortPartitionSteps';
import { generateHeapSortSteps } from '@/lib/algorithms/heapSortSteps';
// New specialized implementations
import { generateRadixSortSteps } from '@/lib/algorithms/radixSortSteps';
import { generateBucketSortSteps } from '@/lib/algorithms/bucketSortSteps';
import { generateInterpolationSearchSteps } from '@/lib/algorithms/interpolationSearchSteps';
// Tree algorithms
import { generateAVLSteps } from '@/lib/algorithms/avlSteps';
import { generateBSTSteps } from '@/lib/algorithms/bstSteps';
import { generateRedBlackSteps } from '@/lib/algorithms/redBlackSteps';
// Search algorithms and placeholders
import { 
  generateGenericPlaceholder,
  generateCountingSortSteps,
  generateLinearSearchSteps,
  generateBinarySearchSteps
} from '@/lib/algorithms/placeholderSteps';
import { VisualizationStep } from '@/types/visualization';

interface AlgorithmVisualizerProps {
  algorithmId: string;
  initialData: number[];
}

export default function AlgorithmVisualizer({ algorithmId, initialData }: AlgorithmVisualizerProps) {
  const {
    steps,
    currentStep,
    isPlaying,
    speed,
    setSteps,
    setCurrentStep,
    nextStep,
    prevStep,
    play,
    pause,
    reset,
    setSpeed,
  } = useVisualizationStore();

  // Generate algorithm steps
  useEffect(() => {
    let algorithmSteps: VisualizationStep[] = [];
    
    switch (algorithmId) {
      // Sorting Algorithms
      case 'bubble_sort':
        algorithmSteps = generateBubbleSortSteps(initialData);
        break;
      case 'selection_sort':
        algorithmSteps = generateSelectionSortSteps(initialData);
        break;
      case 'insertion_sort':
        algorithmSteps = generateInsertionSortSteps(initialData);
        break;
      case 'shell_sort':
        algorithmSteps = generateShellSortSteps(initialData);
        break;
      case 'merge_sort':
        algorithmSteps = generateMergeSortSteps(initialData);
        break;
      case 'quick_sort':
        algorithmSteps = generateQuickSortSteps(initialData);
        break;
      case 'heap_sort':
        algorithmSteps = generateHeapSortSteps(initialData);
        break;
      case 'counting_sort':
        algorithmSteps = generateCountingSortSteps(initialData);
        break;
      case 'radix_sort_lsd':
        algorithmSteps = generateRadixSortSteps(initialData);
        break;
      case 'bucket_sort':
        algorithmSteps = generateBucketSortSteps(initialData);
        break;
        
      // Searching Algorithms
      case 'linear_search': {
        // Use a target that exists in the array for demonstration
        const target = initialData[Math.floor(Math.random() * initialData.length)];
        algorithmSteps = generateLinearSearchSteps(initialData, target);
        break;
      }
      case 'binary_search': {
        // Let binary search choose an educational target
        algorithmSteps = generateBinarySearchSteps(initialData);
        break;
      }
      case 'interpolation_search': {
        // Let the interpolation search choose an educational target
        algorithmSteps = generateInterpolationSearchSteps(initialData);
        break;
      }

      // Tree Algorithms
      case 'bst_ops': {
        // Generate operations for BST demonstration
        const operations = initialData.slice(0, 7).map(value => ({ type: 'insert' as const, value }));
        algorithmSteps = generateBSTSteps(operations);
        break;
      }
      case 'avl_tree': {
        // Generate operations for AVL tree demonstration
        const operations = initialData.slice(0, 7).map(value => ({ type: 'insert' as const, value }));
        algorithmSteps = generateAVLSteps(operations);
        break;
      }
      case 'red_black_tree': {
        // Generate operations for Red-Black tree demonstration
        const operations = initialData.slice(0, 6).map(value => ({ type: 'insert' as const, value }));
        algorithmSteps = generateRedBlackSteps(operations);
        break;
      }
      
      default:
        // Use generic placeholder for any algorithm not explicitly implemented
        algorithmSteps = generateGenericPlaceholder(algorithmId, initialData);
    }
    
    setSteps(algorithmSteps);
  }, [algorithmId, initialData, setSteps]);

  // Auto-play functionality
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (isPlaying && steps.length > 0) {
      intervalId = setInterval(() => {
        nextStep();
      }, speed);
    }
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isPlaying, speed, nextStep, steps.length]);

  // Control handlers
  const handlePlay = useCallback(() => {
    if (currentStep >= steps.length - 1) {
      reset();
    }
    play();
  }, [currentStep, steps.length, reset, play]);

  const handleStep = useCallback((direction: 'forward' | 'backward') => {
    pause();
    if (direction === 'forward') {
      nextStep();
    } else {
      prevStep();
    }
  }, [pause, nextStep, prevStep]);

  if (steps.length === 0) {
    return <div className="flex items-center justify-center h-64">Loading visualization...</div>;
  }

  const currentStepData = steps[currentStep];

  return (
    <div className="space-y-6">
      {/* Current Step Description */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Step {currentStep + 1} of {steps.length}
        </h3>
        <p className="text-blue-800">{currentStepData.description}</p>
        
        {/* Operations Counter */}
        <div className="mt-3 flex space-x-6 text-sm text-blue-700">
          <div>
            <span className="font-medium">Comparisons:</span> {currentStepData.operations.comparisons}
          </div>
          <div>
            <span className="font-medium">Swaps:</span> {currentStepData.operations.swaps}
          </div>
        </div>
      </div>

      {/* Visualization */}
        <DynamicVisualization step={currentStepData} />

      {/* Controls */}
      <VisualizationControls
        isPlaying={isPlaying}
        currentStep={currentStep}
        totalSteps={steps.length}
        speed={speed}
        onPlay={handlePlay}
        onPause={pause}
        onStep={handleStep}
        onReset={reset}
        onSpeedChange={setSpeed}
        onStepChange={setCurrentStep}
      />
    </div>
  );
}