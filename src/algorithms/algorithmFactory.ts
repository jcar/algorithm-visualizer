import { VisualizationStep } from '@/types/visualization';

export function generatePlaceholderSteps(
  algorithmName: string, 
  algorithmId: string,
  initialData: number[],
  description: string
): VisualizationStep[] {
  const steps: VisualizationStep[] = [];

  // Show algorithm info
  steps.push({
    id: 0,
    description: `${algorithmName}: ${description}`,
    data: [...initialData],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: 0, swaps: 0 }
  });

  // Show coming soon message
  steps.push({
    id: 1,
    description: `🚧 ${algorithmName} visualization is coming soon! This algorithm is in our syllabus and will be implemented in a future update.`,
    data: [...initialData],
    highlighted: Array.from({ length: initialData.length }, (_, i) => i),
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: 0, swaps: 0 }
  });

  // Show algorithm properties from syllabus
  steps.push({
    id: 2,
    description: `In the meantime, you can explore other implemented algorithms or check the algorithm properties in the sidebar.`,
    data: [...initialData],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: 0, swaps: 0 }
  });

  return steps;
}

// Specific placeholder implementations
export function generateHeapSortSteps(initialData: number[]): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Heap Sort',
    'heap_sort',
    initialData,
    'Build a heap then repeatedly extract max/min to sort.'
  );
}

export function generateRadixSortSteps(initialData: number[]): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Radix Sort (LSD)',
    'radix_sort_lsd',
    initialData,
    'Sort by least significant digit first using a stable subroutine.'
  );
}

export function generateBucketSortSteps(initialData: number[]): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Bucket Sort',
    'bucket_sort',
    initialData,
    'Distributes elements into buckets, sorts each, then concatenates.'
  );
}

export function generateInterpolationSearchSteps(initialData: number[], _target: number): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Interpolation Search',
    'interpolation_search',
    initialData,
    'Estimates probe position based on value distribution in a sorted array.'
  );
}

// String algorithms
export function generateKMPSteps(_text: string, _pattern: string): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Knuth-Morris-Pratt',
    'kmp',
    [1, 2, 3], // dummy data
    'Substring search using prefix-function to avoid rechecks.'
  );
}

// Dynamic programming
export function generateKnapsackSteps(weights: number[], _values: number[], _capacity: number): VisualizationStep[] {
  return generatePlaceholderSteps(
    '0/1 Knapsack',
    'knapsack_01',
    weights,
    'Select items to maximize value without exceeding capacity.'
  );
}

export function generateCoinChangeSteps(coins: number[], _target: number): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Coin Change',
    'coin_change',
    coins,
    'Min number of coins for a sum or count ways to make a sum.'
  );
}

export function generateLISSteps(initialData: number[]): VisualizationStep[] {
  return generatePlaceholderSteps(
    'Longest Increasing Subsequence',
    'lis',
    initialData,
    'Patience sorting with tails array and predecessors.'
  );
}

// Add more placeholders as needed...
export function generateGenericPlaceholder(algorithmId: string, initialData: number[]): VisualizationStep[] {
  return generatePlaceholderSteps(
    algorithmId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    algorithmId,
    initialData,
    'This algorithm is part of our comprehensive syllabus.'
  );
}