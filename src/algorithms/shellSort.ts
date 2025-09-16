import { VisualizationStep } from '@/types/visualization';

export function generateShellSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Shell Sort. We will use decreasing gap sizes to sort elements far apart first.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  const n = data.length;
  
  // Start with gap = n/2, reduce by half each iteration
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    steps.push({
      id: stepId++,
      description: `Using gap size ${gap}. Sorting elements that are ${gap} positions apart.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Perform insertion sort for elements gap apart
    for (let i = gap; i < n; i++) {
      const temp = data[i];
      let j = i;

      // Show current element being processed
      steps.push({
        id: stepId++,
        description: `Processing element ${temp} at position ${i} (gap = ${gap}).`,
        data: [...data],
        highlighted: [i],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      // Shift elements
      while (j >= gap && data[j - gap] > temp) {
        totalComparisons++;
        
        steps.push({
          id: stepId++,
          description: `${data[j - gap]} > ${temp}, shifting ${data[j - gap]} forward by gap ${gap}.`,
          data: [...data],
          highlighted: [i],
          comparing: [j - gap, j],
          swapped: [],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });

        data[j] = data[j - gap];
        totalSwaps++;
        j -= gap;
      }

      if (j >= gap) {
        totalComparisons++;
      }

      data[j] = temp;
      
      if (j !== i) {
        steps.push({
          id: stepId++,
          description: `Placed ${temp} at position ${j}.`,
          data: [...data],
          highlighted: [],
          comparing: [],
          swapped: [j],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
      }
    }

    steps.push({
      id: stepId++,
      description: `Completed sorting with gap ${gap}.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Final step
  steps.push({
    id: stepId++,
    description: 'Shell Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}