import { VisualizationStep } from '@/types/visualization';

export function generateBubbleSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Bubble Sort. We will compare adjacent elements and swap if they are out of order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  const n = data.length;
  
  for (let i = 0; i < n - 1; i++) {
    // Start of pass - show what we're working on
    steps.push({
      id: stepId++,
      description: `Pass ${i + 1}: Finding the largest element in the unsorted portion.`,
      data: [...data],
      highlighted: Array.from({ length: n - i }, (_, idx) => idx),
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    let swapOccurred = false;
    for (let j = 0; j < n - i - 1; j++) {
      totalComparisons++;
      
      if (data[j] > data[j + 1]) {
        // Swap elements
        [data[j], data[j + 1]] = [data[j + 1], data[j]];
        totalSwaps++;
        swapOccurred = true;

        // Show the swap
        steps.push({
          id: stepId++,
          description: `Swapping ${data[j]} and ${data[j + 1]} because ${data[j + 1]} < ${data[j]}.`,
          data: [...data],
          highlighted: Array.from({ length: n - i }, (_, idx) => idx),
          comparing: [j, j + 1],
          swapped: [j, j + 1],
          sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx),
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
      }
    }

    // End of pass - element is now in correct position
    steps.push({
      id: stepId++,
      description: `Pass ${i + 1} complete. Element ${data[n - i - 1]} is now in its correct position.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i + 1 }, (_, idx) => n - 1 - idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Early termination if no swaps occurred
    if (!swapOccurred) {
      steps.push({
        id: stepId++,
        description: 'No swaps occurred in this pass. The array is already sorted!',
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: n }, (_, idx) => idx),
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      break;
    }
  }

  // Final step - all elements sorted
  steps.push({
    id: stepId++,
    description: `Bubble Sort complete! All elements are now in sorted order.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}
