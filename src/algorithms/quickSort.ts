import { VisualizationStep } from '@/types/visualization';

export function generateQuickSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Quick Sort. We will partition around a pivot and recursively sort partitions.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  function quickSort(arr: number[], low: number, high: number): void {
    if (low < high) {
      // Show current subarray being processed
      steps.push({
        id: stepId++,
        description: `Processing subarray from position ${low} to ${high}. Choosing pivot.`,
        data: [...data],
        highlighted: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      const pivotIndex = partition(arr, low, high);
      
      // Show pivot in final position
      steps.push({
        id: stepId++,
        description: `Pivot ${arr[pivotIndex]} is now in its correct position at index ${pivotIndex}.`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: [pivotIndex],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      // Recursively sort left and right partitions
      quickSort(arr, low, pivotIndex - 1);
      quickSort(arr, pivotIndex + 1, high);
    }
  }

  function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high]; // Choose last element as pivot
    
    steps.push({
      id: stepId++,
      description: `Using ${pivot} as pivot (rightmost element). Partitioning around pivot.`,
      data: [...data],
      highlighted: [high],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    let i = low - 1; // Index of smaller element

    for (let j = low; j < high; j++) {
      totalComparisons++;
      
      steps.push({
        id: stepId++,
        description: `Comparing ${arr[j]} with pivot ${pivot}.`,
        data: [...data],
        highlighted: [high], // pivot
        comparing: [j],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          // Swap elements
          [arr[i], arr[j]] = [arr[j], arr[i]];
          [data[i], data[j]] = [data[j], data[i]];
          totalSwaps++;
          
          steps.push({
            id: stepId++,
            description: `${arr[i]} < ${pivot}, swapping ${arr[i]} with ${arr[j]}.`,
            data: [...data],
            highlighted: [high], // pivot
            comparing: [],
            swapped: [i, j],
            sorted: [],
            operations: { comparisons: totalComparisons, swaps: totalSwaps }
          });
        }
      }
    }

    // Place pivot in correct position
    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      [data[i + 1], data[high]] = [data[high], data[i + 1]];
      totalSwaps++;
      
      steps.push({
        id: stepId++,
        description: `Placing pivot ${arr[i + 1]} in its correct position at index ${i + 1}.`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [i + 1, high],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    }

    return i + 1;
  }

  quickSort(data, 0, data.length - 1);

  // Final step
  steps.push({
    id: stepId++,
    description: 'Quick Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}