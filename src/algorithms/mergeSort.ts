import { VisualizationStep } from '@/types/visualization';

export function generateMergeSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  let totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Merge Sort. We will recursively divide the array and then merge sorted subarrays.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  function mergeSort(arr: number[], left: number, right: number): void {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      
      // Show division
      steps.push({
        id: stepId++,
        description: `Dividing array from position ${left} to ${right} at middle position ${mid}.`,
        data: [...data],
        highlighted: Array.from({ length: right - left + 1 }, (_, i) => left + i),
        comparing: [mid, mid + 1],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      // Recursively sort both halves
      mergeSort(arr, left, mid);
      mergeSort(arr, mid + 1, right);
      
      // Merge the sorted halves
      merge(arr, left, mid, right);
    }
  }

  function merge(arr: number[], left: number, mid: number, right: number): void {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    steps.push({
      id: stepId++,
      description: `Merging subarrays [${leftArr.join(', ')}] and [${rightArr.join(', ')}].`,
      data: [...data],
      highlighted: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    let i = 0, j = 0, k = left;

    // Merge the two arrays
    while (i < leftArr.length && j < rightArr.length) {
      totalComparisons++;
      
      if (leftArr[i] <= rightArr[j]) {
        steps.push({
          id: stepId++,
          description: `${leftArr[i]} ≤ ${rightArr[j]}, placing ${leftArr[i]} at position ${k}.`,
          data: [...data],
          highlighted: [k],
          comparing: [],
          swapped: [],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
        
        arr[k] = leftArr[i];
        data[k] = leftArr[i];
        i++;
      } else {
        steps.push({
          id: stepId++,
          description: `${rightArr[j]} < ${leftArr[i]}, placing ${rightArr[j]} at position ${k}.`,
          data: [...data],
          highlighted: [k],
          comparing: [],
          swapped: [],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
        
        arr[k] = rightArr[j];
        data[k] = rightArr[j];
        j++;
      }
      k++;
      totalSwaps++;
    }

    // Copy remaining elements
    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      data[k] = leftArr[i];
      
      steps.push({
        id: stepId++,
        description: `Copying remaining element ${leftArr[i]} to position ${k}.`,
        data: [...data],
        highlighted: [k],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      
      i++;
      k++;
      totalSwaps++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      data[k] = rightArr[j];
      
      steps.push({
        id: stepId++,
        description: `Copying remaining element ${rightArr[j]} to position ${k}.`,
        data: [...data],
        highlighted: [k],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      
      j++;
      k++;
      totalSwaps++;
    }

    // Show merged subarray
    steps.push({
      id: stepId++,
      description: `Merged subarray from position ${left} to ${right}.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  mergeSort(data, 0, data.length - 1);

  // Final step
  steps.push({
    id: stepId++,
    description: 'Merge Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}