import { VisualizationStep } from '@/types/visualization';

// Generic placeholder for algorithms that don't have specific implementations yet
export function generateGenericPlaceholder(algorithmId: string, data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  
  steps.push({
    data: [...data],
    description: `${algorithmId} algorithm visualization coming soon! For now, showing the initial array.`,
    highlighted: [],
    comparing: [],
    operations: { comparisons: 0, swaps: 0 },
    visualizationType: 'array',
  });

  return steps;
}

// Placeholder for counting sort
export function generateCountingSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };

  // Find the maximum value to determine the range
  const max = Math.max(...arr);
  
  // Create frequency array
  const freq = new Array(max + 1).fill(0);
  
  // Initial state
  steps.push({
    data: [...arr],
    description: 'Counting Sort: First, we count the frequency of each element.',
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'frequency',
    frequencyData: freq.map((count, value) => ({
      value,
      count,
      isActive: false
    })),
  });

  // Count frequencies
  for (let i = 0; i < arr.length; i++) {
    freq[arr[i]]++;
    
    steps.push({
      data: [...arr],
      description: `Counting element ${arr[i]} at index ${i}. Frequency count updated.`,
      highlighted: [i],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'frequency',
      frequencyData: freq.map((count, value) => ({
        value,
        count,
        isActive: value === arr[i]
      })),
    });
  }

  // Reconstruct sorted array
  const sorted = [];
  for (let i = 0; i <= max; i++) {
    for (let j = 0; j < freq[i]; j++) {
      sorted.push(i);
    }
  }

  steps.push({
    data: sorted,
    description: 'Counting sort complete! Array reconstructed in sorted order based on frequency counts.',
    highlighted: Array.from({ length: sorted.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}



// Linear search implementation
export function generateLinearSearchSteps(data: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };

  steps.push({
    data: [...arr],
    description: `Linear Search: Looking for target value ${target} by checking each element sequentially.`,
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'search-space',
    target,
    searchSpaceData: {
      currentRange: { start: 0, end: arr.length - 1 },
      eliminatedIndices: [],
      currentProbe: 0,
      interpolationPoint: 0,
    },
  });

  // Check each element
  for (let i = 0; i < arr.length; i++) {
    operations.comparisons++;
    
    steps.push({
      data: [...arr],
      description: `Checking element at index ${i}: ${arr[i]} ${arr[i] === target ? '== ' + target + ' (Found!)' : '!= ' + target}`,
      highlighted: arr[i] === target ? [i] : [],
      comparing: [i],
      operations: { ...operations },
      visualizationType: 'search-space',
      target,
      searchSpaceData: {
        currentRange: { start: i, end: arr.length - 1 },
        eliminatedIndices: Array.from({ length: i }, (_, idx) => idx),
        currentProbe: i,
        interpolationPoint: i,
      },
    });

    if (arr[i] === target) {
      steps.push({
        data: [...arr],
        description: `Target ${target} found at index ${i}! Linear search complete.`,
        highlighted: [i],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'array',
      });
      return steps;
    }
  }

  // Target not found
  steps.push({
    data: [...arr],
    description: `Target ${target} not found in the array. Linear search complete.`,
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}

// Binary search implementation  
export function generateBinarySearchSteps(data: number[], providedTarget?: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data].sort((a, b) => a - b); // Ensure sorted for binary search
  const operations = { comparisons: 0, swaps: 0 };
  
  // Choose an educational target if none provided
  let target = providedTarget;
  if (target === undefined) {
    // Create scenarios that demonstrate multiple binary search steps
    const scenarios = [
      // Target near the beginning (but not at exact middle)
      arr[Math.floor(arr.length * 0.1)],
      // Target near the end (but not at exact middle)
      arr[Math.floor(arr.length * 0.85)],
      // Target in first quarter
      arr[Math.floor(arr.length * 0.25)],
      // Target in third quarter
      arr[Math.floor(arr.length * 0.75)],
      // Target that doesn't exist but is in range (forces full search)
      Math.floor((arr[Math.floor(arr.length * 0.3)] + arr[Math.floor(arr.length * 0.7)]) / 2),
      // Another non-existent target
      arr[0] - 1,
      // Target between two values (doesn't exist)
      Math.floor((arr[1] + arr[2]) / 2)
    ];
    
    // Filter out scenarios that would be found immediately (at middle)
    const midIndex = Math.floor(arr.length / 2);
    const validScenarios = scenarios.filter(scenario => scenario !== arr[midIndex]);
    
    // Pick a scenario that will be interesting (multiple steps)
    target = validScenarios[Math.floor(Math.random() * validScenarios.length)];
    
    // Ensure target is within reasonable bounds
    target = Math.max(arr[0] - 10, Math.min(arr[arr.length - 1] + 10, target));
  }
  
  let left = 0;
  let right = arr.length - 1;

  steps.push({
    data: [...arr],
    description: `Binary Search: Looking for target value ${target} in sorted array. Each step eliminates half the remaining possibilities! Search space: ${arr.length} elements.`,
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'search-space',
    target,
    searchSpaceData: {
      currentRange: { start: left, end: right },
      eliminatedIndices: [],
      currentProbe: Math.floor((left + right) / 2),
      interpolationPoint: Math.floor((left + right) / 2),
    },
  });

  const eliminatedIndices: number[] = [];

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    operations.comparisons++;

    const searchSpaceSize = right - left + 1;
    steps.push({
      data: [...arr],
      description: `Search space: ${searchSpaceSize} elements. Checking middle element at index ${mid}: ${arr[mid]} vs target ${target}`,
      highlighted: [],
      comparing: [mid],
      operations: { ...operations },
      visualizationType: 'search-space',
      target,
      searchSpaceData: {
        currentRange: { start: left, end: right },
        eliminatedIndices: [...eliminatedIndices],
        currentProbe: mid,
        interpolationPoint: mid,
      },
    });

    if (arr[mid] === target) {
      const maxPossibleSteps = Math.ceil(Math.log2(arr.length));
      const actualSteps = operations.comparisons;
      steps.push({
        data: [...arr],
        description: `Target ${target} found at index ${mid}! Binary search completed in ${actualSteps} comparisons (max possible: ${maxPossibleSteps} for ${arr.length} elements). Logarithmic efficiency achieved!`,
        highlighted: [mid],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'array',
      });
      return steps;
    } else if (arr[mid] < target) {
      // Eliminate left half
      for (let i = left; i <= mid; i++) {
        eliminatedIndices.push(i);
      }
      left = mid + 1;
      
      const eliminatedCount = mid - left + 2; // +2 to account for mid and proper count
      const remainingCount = right - left + 1;
      steps.push({
        data: [...arr],
        description: `${arr[mid]} < ${target}, so target must be in right half. Eliminating ${eliminatedCount} elements (left half + middle). ${remainingCount} elements remain.`,
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: left, end: right },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: left <= right ? Math.floor((left + right) / 2) : -1,
          interpolationPoint: left <= right ? Math.floor((left + right) / 2) : -1,
        },
      });
    } else {
      // Eliminate right half
      for (let i = mid; i <= right; i++) {
        eliminatedIndices.push(i);
      }
      right = mid - 1;
      
      const eliminatedCount = right - mid + 1;
      const remainingCount = mid - left;
      steps.push({
        data: [...arr],
        description: `${arr[mid]} > ${target}, so target must be in left half. Eliminating ${eliminatedCount} elements (right half + middle). ${remainingCount} elements remain.`,
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: left, end: right },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: left <= right ? Math.floor((left + right) / 2) : -1,
          interpolationPoint: left <= right ? Math.floor((left + right) / 2) : -1,
        },
      });
    }
  }

  // Target not found - add performance analysis
  const maxPossibleSteps = Math.ceil(Math.log2(arr.length));
  const actualSteps = operations.comparisons;
  steps.push({
    data: [...arr],
    description: `Target ${target} not found in the array. Binary search completed in ${actualSteps} comparisons (max possible: ${maxPossibleSteps} for ${arr.length} elements). Each step eliminated ~half the search space!`,
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}
