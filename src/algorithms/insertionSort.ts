import { VisualizationStep } from '@/types/visualization';

export function generateInsertionSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Insertion Sort. We will build the sorted portion one element at a time.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [0], // First element is considered sorted
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  const n = data.length;
  
  for (let i = 1; i < n; i++) {
    const key = data[i];
    
    // Show current element to be inserted
    steps.push({
      id: stepId++,
      description: `Inserting element ${key} (at position ${i}) into the sorted portion.`,
      data: [...data],
      highlighted: [i],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    let j = i - 1;
    
    // Shift elements to the right to make space
    while (j >= 0 && data[j] > key) {
      totalComparisons++;
      
      // Show comparison
      steps.push({
        id: stepId++,
        description: `${data[j]} > ${key}, so we shift ${data[j]} to the right.`,
        data: [...data],
        highlighted: [i],
        comparing: [j, j + 1],
        swapped: [],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      
      data[j + 1] = data[j];
      totalSwaps++;
      j--;
    }
    
    // Final comparison (if needed)
    if (j >= 0) {
      totalComparisons++;
    }
    
    // Insert the key in its correct position
    data[j + 1] = key;
    
    steps.push({
      id: stepId++,
      description: `Inserted ${key} at position ${j + 1}. Sorted portion now contains ${i + 1} elements.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [j + 1],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Final step - all elements sorted
  steps.push({
    id: stepId++,
    description: 'Insertion Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}