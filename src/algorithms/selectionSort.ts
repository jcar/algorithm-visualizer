import { VisualizationStep } from '@/types/visualization';

export function generateSelectionSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Selection Sort. We will find the minimum element and place it at the beginning.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  const n = data.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    
    // Start of pass - show current position
    steps.push({
      id: stepId++,
      description: `Pass ${i + 1}: Finding the minimum element in the unsorted portion (positions ${i} to ${n-1}).`,
      data: [...data],
      highlighted: Array.from({ length: n - i }, (_, idx) => i + idx),
      comparing: [i],
      swapped: [],
      sorted: Array.from({ length: i }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Find minimum element
    for (let j = i + 1; j < n; j++) {
      totalComparisons++;
      
      if (data[j] < data[minIndex]) {
        // Found new minimum
        minIndex = j;
        steps.push({
          id: stepId++,
          description: `Found new minimum: ${data[j]} at position ${j}.`,
          data: [...data],
          highlighted: Array.from({ length: n - i }, (_, idx) => i + idx),
          comparing: [minIndex],
          swapped: [],
          sorted: Array.from({ length: i }, (_, idx) => idx),
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
      }
    }

    // Swap if necessary
    if (minIndex !== i) {
      [data[i], data[minIndex]] = [data[minIndex], data[i]];
      totalSwaps++;
      
      steps.push({
        id: stepId++,
        description: `Swapping minimum element ${data[i]} with element at position ${i}.`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [i, minIndex],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    }

    // Show element in correct position
    steps.push({
      id: stepId++,
      description: `Element ${data[i]} is now in its correct position.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Final step - all elements sorted
  steps.push({
    id: stepId++,
    description: 'Selection Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}