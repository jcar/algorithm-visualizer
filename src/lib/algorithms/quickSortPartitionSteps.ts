import { VisualizationStep } from '@/types/visualization';

export function generateQuickSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };

  // Initial state
  steps.push({
    description: 'Quick Sort: We will partition the array around pivots and recursively sort each partition.',
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array'
  });

  function quickSort(low: number, high: number): void {
    if (low < high) {
      // Show current subarray being processed
      steps.push({
        description: `Processing subarray from index ${low} to ${high}. Selecting pivot and preparing to partition.`,
        data: [...arr],
        highlighted: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        comparing: [],
        operations: { ...operations },
        visualizationType: 'array'
      });

      const pivotIndex = partition(low, high);
      
      // Show final partition result with pivot in place
      const leftPartition = arr.slice(low, pivotIndex);
      const rightPartition = arr.slice(pivotIndex + 1, high + 1);
      
      steps.push({
        description: `Partitioning complete! Pivot ${arr[pivotIndex]} is in its final position. Left partition has ${leftPartition.length} elements, right partition has ${rightPartition.length} elements.`,
        data: [...arr],
        highlighted: [pivotIndex],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'partitioning',
        partitionData: {
          pivotIndex,
          pivotValue: arr[pivotIndex],
          leftPartition,
          rightPartition
        }
      });

      // Recursively sort partitions
      quickSort(low, pivotIndex - 1);
      quickSort(pivotIndex + 1, high);
    }
  }

  function partition(low: number, high: number): number {
    const pivot = arr[high]; // Choose last element as pivot
    
    steps.push({
      description: `Choosing pivot: ${pivot} (rightmost element at index ${high}). Starting partitioning process.`,
      data: [...arr],
      highlighted: [high],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'array'
    });

    let i = low - 1; // Index of smaller element
    const currentLeft: number[] = [];
    const currentRight: number[] = [];

    for (let j = low; j < high; j++) {
      operations.comparisons++;
      
      steps.push({
        description: `Comparing ${arr[j]} with pivot ${pivot}...`,
        data: [...arr],
        highlighted: [high],
        comparing: [j],
        operations: { ...operations },
        visualizationType: 'array'
      });

      if (arr[j] < pivot) {
        i++;
        currentLeft.push(arr[j]);
        
        if (i !== j) {
          // Swap elements
          [arr[i], arr[j]] = [arr[j], arr[i]];
          operations.swaps++;
          
          steps.push({
            description: `${arr[i]} < ${pivot}, moving to left partition. Swapped positions ${i} and ${j}.`,
            data: [...arr],
            highlighted: [high],
            comparing: [i, j],
            operations: { ...operations },
            visualizationType: 'partitioning',
            partitionData: {
              pivotIndex: high,
              pivotValue: pivot,
              leftPartition: [...currentLeft],
              rightPartition: [...currentRight]
            }
          });
        } else {
          steps.push({
            description: `${arr[j]} < ${pivot}, belongs in left partition.`,
            data: [...arr],
            highlighted: [high],
            comparing: [j],
            operations: { ...operations },
            visualizationType: 'partitioning',
            partitionData: {
              pivotIndex: high,
              pivotValue: pivot,
              leftPartition: [...currentLeft],
              rightPartition: [...currentRight]
            }
          });
        }
      } else {
        currentRight.push(arr[j]);
        steps.push({
          description: `${arr[j]} ≥ ${pivot}, belongs in right partition.`,
          data: [...arr],
          highlighted: [high],
          comparing: [j],
          operations: { ...operations },
          visualizationType: 'partitioning',
          partitionData: {
            pivotIndex: high,
            pivotValue: pivot,
            leftPartition: [...currentLeft],
            rightPartition: [...currentRight]
          }
        });
      }
    }

    // Place pivot in correct position
    const finalPivotIndex = i + 1;
    if (finalPivotIndex !== high) {
      [arr[finalPivotIndex], arr[high]] = [arr[high], arr[finalPivotIndex]];
      operations.swaps++;
      
      steps.push({
        description: `Placing pivot ${pivot} in its final position at index ${finalPivotIndex}.`,
        data: [...arr],
        highlighted: [finalPivotIndex],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'array'
      });
    }

    return finalPivotIndex;
  }

  quickSort(0, arr.length - 1);

  // Final sorted state
  steps.push({
    description: 'Quick Sort complete! All elements are now in their correct sorted positions.',
    data: [...arr],
    highlighted: Array.from({ length: arr.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array'
  });

  return steps;
}