import { VisualizationStep } from '@/types/visualization';

export function generateBinarySearchSteps(initialData: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  // Binary search requires sorted array
  const data = [...initialData].sort((a, b) => a - b);
  let stepId = 0;
  let totalComparisons = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: `Starting Binary Search on sorted array. Looking for target value ${target} by repeatedly halving the search space.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx), // Show array is sorted
    operations: { comparisons: totalComparisons, swaps: 0 }
  });

  let left = 0;
  let right = data.length - 1;
  let found = false;
  let foundIndex = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    totalComparisons++;

    // Show current search space and middle element
    steps.push({
      id: stepId++,
      description: `Search space: positions ${left} to ${right}. Checking middle element at position ${mid}: ${data[mid]}`,
      data: [...data],
      highlighted: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      comparing: [mid],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: 0 }
    });

    if (data[mid] === target) {
      found = true;
      foundIndex = mid;
      
      steps.push({
        id: stepId++,
        description: `Found target ${target} at position ${mid}!`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [mid],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      break;
    } else if (data[mid] < target) {
      steps.push({
        id: stepId++,
        description: `${data[mid]} < ${target}, searching right half (positions ${mid + 1} to ${right}).`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: mid - left + 1 }, (_, i) => left + i), // Mark left half as eliminated
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      left = mid + 1;
    } else {
      steps.push({
        id: stepId++,
        description: `${data[mid]} > ${target}, searching left half (positions ${left} to ${mid - 1}).`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: right - mid + 1 }, (_, i) => mid + i), // Mark right half as eliminated
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      right = mid - 1;
    }
  }

  // Final result
  if (found) {
    steps.push({
      id: stepId++,
      description: `Binary Search complete! Target ${target} found at position ${foundIndex}.`,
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
      description: `Binary Search complete! Target ${target} not found in the array.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: data.length }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: 0 }
    });
  }

  return steps;
}