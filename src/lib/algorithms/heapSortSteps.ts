import { VisualizationStep, HeapNode } from '@/types/visualization';

// Helper function to convert array to heap nodes
function arrayToHeapNodes(arr: number[], heapSize: number): HeapNode[] {
  return arr.map((value, index) => ({
    id: `node-${index}`,
    value,
    index,
    x: 0, // Will be calculated by the component
    y: 0, // Will be calculated by the component
    level: Math.floor(Math.log2(index + 1)),
    isActive: index < heapSize,
    isComparing: false,
    isHighlighted: false,
    isRoot: index === 0,
    parentIndex: index === 0 ? undefined : Math.floor((index - 1) / 2),
    leftChildIndex: 2 * index + 1 < heapSize ? 2 * index + 1 : undefined,
    rightChildIndex: 2 * index + 2 < heapSize ? 2 * index + 2 : undefined,
  }));
}

function heapify(arr: number[], n: number, i: number, steps: VisualizationStep[], operations: { comparisons: number; swaps: number }) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  // Add step showing the current node being heapified
  const heapNodes = arrayToHeapNodes([...arr], n);
  heapNodes[i].isHighlighted = true;
  if (left < n) heapNodes[left].isComparing = true;
  if (right < n) heapNodes[right].isComparing = true;

  steps.push({
    data: [...arr],
    description: `Heapifying node at index ${i} (value: ${arr[i]}). Comparing with children.`,
    highlighted: [i],
    comparing: left < n && right < n ? [left, right] : left < n ? [left] : right < n ? [right] : [],
    operations: { ...operations },
    visualizationType: 'heap',
    heapData: heapNodes,
  });

  // Check if left child exists and is greater than root
  if (left < n) {
    operations.comparisons++;
    if (arr[left] > arr[largest]) {
      largest = left;
    }
  }

  // Check if right child exists and is greater than largest so far
  if (right < n) {
    operations.comparisons++;
    if (arr[right] > arr[largest]) {
      largest = right;
    }
  }

  // If largest is not root
  if (largest !== i) {
    // Swap
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    operations.swaps++;

    // Add step showing the swap
    const heapNodesAfterSwap = arrayToHeapNodes([...arr], n);
    heapNodesAfterSwap[i].isHighlighted = true;
    heapNodesAfterSwap[largest].isHighlighted = true;

    steps.push({
      data: [...arr],
      description: `Swapped ${arr[largest]} (index ${largest}) with ${arr[i]} (index ${i}) to maintain heap property.`,
      highlighted: [i, largest],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'heap',
      heapData: heapNodesAfterSwap,
    });

    // Recursively heapify the affected sub-tree
    heapify(arr, n, largest, steps, operations);
  }
}

export function generateHeapSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };

  // Initial state
  steps.push({
    data: [...arr],
    description: 'Initial unsorted array. We will first build a max heap, then repeatedly extract the maximum.',
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'heap',
    heapData: arrayToHeapNodes([...arr], arr.length),
  });

  // Build heap (rearrange array)
  steps.push({
    data: [...arr],
    description: 'Building max heap: Starting from the last non-leaf node, heapify all nodes bottom-up.',
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'heap',
    heapData: arrayToHeapNodes([...arr], arr.length),
  });

  // Start from the last non-leaf node and heapify each node
  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    heapify(arr, arr.length, i, steps, operations);
  }

  // Add step showing completed max heap
  steps.push({
    data: [...arr],
    description: 'Max heap built! The largest element is now at the root. We will now sort by repeatedly extracting the maximum.',
    highlighted: [0],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'heap',
    heapData: arrayToHeapNodes([...arr], arr.length),
  });

  // One by one extract elements from heap
  for (let i = arr.length - 1; i > 0; i--) {
    // Move current root to end (this is the extraction)
    [arr[0], arr[i]] = [arr[i], arr[0]];
    operations.swaps++;

    // Add step showing the extraction
    const extractHeapNodes = arrayToHeapNodes([...arr], i); // Heap size is now i
    extractHeapNodes[i].isHighlighted = true; // Show the extracted element
    
    steps.push({
      data: [...arr],
      description: `Extracted maximum ${arr[i]} from heap to position ${i}. Heap size is now ${i}.`,
      highlighted: [0, i],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'heap',
      heapData: extractHeapNodes,
    });

    // Call heapify on the reduced heap
    heapify(arr, i, 0, steps, operations);
  }

  // Final sorted state
  steps.push({
    data: [...arr],
    description: 'Heap sort complete! The array is now sorted in ascending order.',
    highlighted: Array.from({ length: arr.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}