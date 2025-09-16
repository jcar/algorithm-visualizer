import { VisualizationStep } from '@/types/visualization';

export function generateInterpolationSearchSteps(initialData: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  // Interpolation search requires sorted array
  const data = [...initialData].sort((a, b) => a - b);
  let stepId = 0;
  let totalComparisons = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: `Starting Interpolation Search on sorted array. Looking for target ${target} using value-based position estimation.`,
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
  let iterations = 0;
  const maxIterations = data.length; // Prevent infinite loops

  while (left <= right && target >= data[left] && target <= data[right] && iterations < maxIterations) {
    iterations++;

    // If we have only one element
    if (left === right) {
      totalComparisons++;
      if (data[left] === target) {
        found = true;
        foundIndex = left;
        
        steps.push({
          id: stepId++,
          description: `Single element left at position ${left}: ${data[left]}. Found target!`,
          data: [...data],
          highlighted: [],
          comparing: [],
          swapped: [left],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: 0 }
        });
      }
      break;
    }

    // Calculate interpolated position
    // Formula: pos = left + [(target - arr[left]) * (right - left)] / (arr[right] - arr[left])
    const leftValue = data[left];
    const rightValue = data[right];
    const valueRange = rightValue - leftValue;
    
    let pos: number;
    if (valueRange === 0) {
      // All values in range are the same
      pos = left;
    } else {
      const ratio = (target - leftValue) / valueRange;
      pos = Math.floor(left + ratio * (right - left));
      // Ensure pos is within bounds
      pos = Math.max(left, Math.min(right, pos));
    }

    steps.push({
      id: stepId++,
      description: `Search range: [${left}, ${right}] with values [${leftValue}, ${rightValue}]. Interpolated position: ${pos}`,
      data: [...data],
      highlighted: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      comparing: [pos],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: 0 },
      searchSpace: { left, right }
    });

    totalComparisons++;
    
    // Show the interpolation calculation
    if (valueRange > 0) {
      const ratio = ((target - leftValue) / valueRange).toFixed(3);
      steps.push({
        id: stepId++,
        description: `Interpolation: pos = ${left} + [(${target} - ${leftValue}) / (${rightValue} - ${leftValue})] * ${right - left} = ${left} + ${ratio} * ${right - left} = ${pos}`,
        data: [...data],
        highlighted: [pos],
        comparing: [pos],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: 0 },
        searchSpace: { left, right }
      });
    }

    // Check if we found the target
    if (data[pos] === target) {
      found = true;
      foundIndex = pos;
      
      steps.push({
        id: stepId++,
        description: `Found target ${target} at interpolated position ${pos}!`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [pos],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      break;
    }

    // Determine which side to search next
    if (data[pos] < target) {
      steps.push({
        id: stepId++,
        description: `${data[pos]} < ${target}, searching right half (positions ${pos + 1} to ${right}).`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: pos - left + 1 }, (_, i) => left + i), // Mark left portion as eliminated
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      left = pos + 1;
    } else {
      steps.push({
        id: stepId++,
        description: `${data[pos]} > ${target}, searching left half (positions ${left} to ${pos - 1}).`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: right - pos + 1 }, (_, i) => pos + i), // Mark right portion as eliminated
        operations: { comparisons: totalComparisons, swaps: 0 }
      });
      right = pos - 1;
    }
  }

  // Handle cases where search terminates without finding target
  if (!found && iterations >= maxIterations) {
    steps.push({
      id: stepId++,
      description: `Maximum iterations reached. Target ${target} not found.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: data.length }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: 0 }
    });
  } else if (!found && (target < data[left] || target > data[right])) {
    steps.push({
      id: stepId++,
      description: `Target ${target} is outside the remaining search range [${data[left]}, ${data[right]}]. Not found.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: data.length }, (_, idx) => idx),
      operations: { comparisons: totalComparisons, swaps: 0 }
    });
  }

  // Final result
  if (found) {
    steps.push({
      id: stepId++,
      description: `Interpolation Search complete! Target ${target} found at position ${foundIndex} in ${iterations} iteration(s).`,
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
      description: `Interpolation Search complete! Target ${target} not found after ${iterations} iteration(s).`,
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