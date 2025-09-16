import { VisualizationStep } from '@/types/visualization';

export function generateCountingSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  const totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Counting Sort. We will count occurrences of each value and reconstruct the sorted array.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Find max value to determine range
  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal - minVal + 1;

  steps.push({
    id: stepId++,
    description: `Array range: ${minVal} to ${maxVal}. Creating counting array of size ${range}.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Create counting array
  const count = new Array(range).fill(0);

  // Count occurrences
  for (let i = 0; i < data.length; i++) {
    count[data[i] - minVal]++;
    steps.push({
      id: stepId++,
      description: `Counting element ${data[i]}. Count[${data[i]}] = ${count[data[i] - minVal]}`,
      data: [...data],
      highlighted: [i],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Show counting phase complete
  steps.push({
    id: stepId++,
    description: `Counting complete. Now reconstructing the sorted array from counts.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Reconstruct sorted array
  const sortedArray = [];
  let outputIndex = 0;
  
  for (let i = 0; i < range; i++) {
    const value = i + minVal;
    const frequency = count[i];
    
    if (frequency > 0) {
      steps.push({
        id: stepId++,
        description: `Placing ${frequency} occurrence(s) of value ${value} at positions ${outputIndex} to ${outputIndex + frequency - 1}.`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      
      for (let j = 0; j < frequency; j++) {
        sortedArray[outputIndex] = value;
        data[outputIndex] = value;
        totalSwaps++;
        outputIndex++;
      }
      
      steps.push({
        id: stepId++,
        description: `Placed all occurrences of ${value}.`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: Array.from({ length: frequency }, (_, idx) => outputIndex - frequency + idx),
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    }
  }

  // Final step
  steps.push({
    id: stepId++,
    description: 'Counting Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}