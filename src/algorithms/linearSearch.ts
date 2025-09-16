import { VisualizationStep } from '@/types/visualization';

export function generateLinearSearchSteps(initialData: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: `Starting Linear Search. Looking for target value ${target} by checking each element sequentially.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: 0 }
  });

  let found = false;
  let foundIndex = -1;

  // Search through array
  for (let i = 0; i < data.length; i++) {
    totalComparisons++;
    
    // Show current element being checked
    steps.push({
      id: stepId++,
      description: `Checking element at position ${i}: ${data[i]}`,
      data: [...data],
      highlighted: [i],
      comparing: [i],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: 0 }
    });

    if (data[i] === target) {
      found = true;
      foundIndex = i;
      
      steps.push({
        id: stepId++,
        description: `Found target ${target} at position ${i}!`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [i], // Use swapped to highlight the found element
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      break;
    } else {
      steps.push({
        id: stepId++,
        description: `${data[i]} ≠ ${target}, continuing search...`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx), // Mark as checked
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
    }
  }

  // Final result
  if (found) {
    steps.push({
      id: stepId++,
      description: `Linear Search complete! Target ${target} found at position ${foundIndex}.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [foundIndex],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: 0 }
    });
  } else {
    steps.push({
      id: stepId++,
      description: `Linear Search complete! Target ${target} not found in the array.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: data.length }, (_, idx) => idx), // All checked
      operations: { comparisons: totalComparisons, swaps: 0 }
    });
  }

  return steps;
}