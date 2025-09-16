import { VisualizationStep } from '@/types/visualization';

export function generateHeapSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Heap Sort. We will build a max heap and repeatedly extract the maximum element.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  const n = data.length;

  // Helper function to heapify a subtree rooted at index i
  function heapify(arr: number[], n: number, i: number, isBuilding = false): void {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    // Show current subtree being heapified
    const subtreeNodes = [i];
    if (left < n) subtreeNodes.push(left);
    if (right < n) subtreeNodes.push(right);

    steps.push({
      id: stepId++,
      description: `${isBuilding ? 'Building heap:' : 'Maintaining heap:'} Checking subtree rooted at index ${i} (value ${arr[i]}).`,
      data: [...data],
      highlighted: subtreeNodes,
      comparing: [i],
      swapped: [],
      sorted: isBuilding ? [] : Array.from({ length: data.length - n }, (_, idx) => data.length - 1 - idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Find largest among root, left child, and right child
    if (left < n) {
      totalComparisons++;
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }
    
    if (right < n) {
      totalComparisons++;
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    // If largest is not root, swap and continue heapifying
    if (largest !== i) {
      steps.push({
        id: stepId++,
        description: `Swapping ${arr[i]} at index ${i} with ${arr[largest]} at index ${largest} to maintain heap property.`,
        data: [...data],
        highlighted: subtreeNodes,
        comparing: [i, largest],
        swapped: [i, largest],
        sorted: isBuilding ? [] : Array.from({ length: data.length - n }, (_, idx) => data.length - 1 - idx),
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      [data[i], data[largest]] = [data[largest], data[i]];
      totalSwaps++;

      // Recursively heapify the affected subtree
      heapify(arr, n, largest, isBuilding);
    }
  }

  // Build max heap (heapify)
  steps.push({
    id: stepId++,
    description: 'Phase 1: Building max heap from bottom up, starting from the last non-leaf node.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Start from the last non-leaf node and heapify each node
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(data, n, i, true);
  }

  // Show max heap built
  steps.push({
    id: stepId++,
    description: 'Max heap built! The largest element is now at the root (index 0).',
    data: [...data],
    highlighted: [0], // Highlight root
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Phase 2: Extract elements from heap one by one
  steps.push({
    id: stepId++,
    description: 'Phase 2: Extracting maximum elements one by one and placing them at the end.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end (it's the maximum)
    steps.push({
      id: stepId++,
      description: `Extracting maximum element ${data[0]} and placing it at position ${i}.`,
      data: [...data],
      highlighted: [0, i],
      comparing: [0, i],
      swapped: [],
      sorted: Array.from({ length: n - i - 1 }, (_, idx) => n - 1 - idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    [data[0], data[i]] = [data[i], data[0]];
    totalSwaps++;

    steps.push({
      id: stepId++,
      description: `Swapped! Now ${data[i]} is in its final sorted position.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [0, i],
      sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx),
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Call heapify on the reduced heap
    if (i > 1) {
      steps.push({
        id: stepId++,
        description: `Restoring heap property for the remaining ${i} elements.`,
        data: [...data],
        highlighted: Array.from({ length: i }, (_, idx) => idx),
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx),
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    }

    heapify(data, i, 0, false);
  }

  // Final step
  steps.push({
    id: stepId++,
    description: 'Heap Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}