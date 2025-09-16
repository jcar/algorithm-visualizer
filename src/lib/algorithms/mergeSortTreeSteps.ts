import { VisualizationStep, MergeNode } from '@/types/visualization';

export function generateMergeSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const operations = { comparisons: 0, swaps: 0 };
  
  // Build the complete merge tree structure first
  function buildMergeTree(arr: number[], level: number = 0): MergeNode {
    if (arr.length <= 1) {
      return {
        data: [...arr],
        level,
        isMerging: false,
        isComplete: false
      };
    }
    
    const mid = Math.floor(arr.length / 2);
    const leftArr = arr.slice(0, mid);
    const rightArr = arr.slice(mid);
    
    return {
      data: [...arr],
      left: buildMergeTree(leftArr, level + 1),
      right: buildMergeTree(rightArr, level + 1),
      level,
      isMerging: false,
      isComplete: false
    };
  }
  
  const originalTree = buildMergeTree(data);
  
  // Initial state showing the complete tree structure
  steps.push({
    description: 'Merge Sort: Starting with the complete divide-and-conquer tree. We will process from bottom-up.',
    data: [...data],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'merge-tree',
    mergeTree: JSON.parse(JSON.stringify(originalTree)) // Deep copy
  });
  
  // Show the division phase
  steps.push({
    description: 'Division Phase: The array has been conceptually divided into single elements (leaf nodes). Now we merge bottom-up.',
    data: [...data],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'merge-tree',
    mergeTree: JSON.parse(JSON.stringify(originalTree))
  });
  
  const sortedArray = [...data];
  
  // Helper function to perform merge sort with tree visualization
  function mergeSortWithTree(tree: MergeNode): number[] {
    if (!tree.left || !tree.right) {
      // Leaf node - already "sorted"
      tree.isComplete = true;
      return tree.data;
    }
    
    // Recursively sort left and right subtrees
    const leftSorted = mergeSortWithTree(tree.left);
    const rightSorted = mergeSortWithTree(tree.right);
    
    // Show that we're about to merge this node
    tree.isMerging = true;
    steps.push({
      description: `Merging subarrays [${leftSorted.join(', ')}] and [${rightSorted.join(', ')}] at level ${tree.level}.`,
      data: [...sortedArray],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'merge-tree',
      mergeTree: JSON.parse(JSON.stringify(originalTree))
    });
    
    // Perform the merge
    const merged = [];
    let i = 0, j = 0;
    
    while (i < leftSorted.length && j < rightSorted.length) {
      operations.comparisons++;
      
      if (leftSorted[i] <= rightSorted[j]) {
        merged.push(leftSorted[i]);
        
        steps.push({
          description: `${leftSorted[i]} ≤ ${rightSorted[j]}, adding ${leftSorted[i]} to merged result.`,
          data: [...sortedArray],
          highlighted: [],
          comparing: [],
          operations: { ...operations },
          visualizationType: 'merge-tree',
          mergeTree: JSON.parse(JSON.stringify(originalTree))
        });
        
        i++;
      } else {
        merged.push(rightSorted[j]);
        
        steps.push({
          description: `${rightSorted[j]} < ${leftSorted[i]}, adding ${rightSorted[j]} to merged result.`,
          data: [...sortedArray],
          highlighted: [],
          comparing: [],
          operations: { ...operations },
          visualizationType: 'merge-tree',
          mergeTree: JSON.parse(JSON.stringify(originalTree))
        });
        
        j++;
      }
      operations.swaps++;
    }
    
    // Add remaining elements
    while (i < leftSorted.length) {
      merged.push(leftSorted[i]);
      i++;
      operations.swaps++;
    }
    
    while (j < rightSorted.length) {
      merged.push(rightSorted[j]);
      j++;
      operations.swaps++;
    }
    
    // Update the tree node
    tree.data = merged;
    tree.isMerging = false;
    tree.isComplete = true;
    
    // Update the array representation (for display)
    if (tree.level === 0) {
      // This is the root - update the main array
      for (let k = 0; k < merged.length; k++) {
        sortedArray[k] = merged[k];
      }
    }
    
    steps.push({
      description: `Merge complete! Result: [${merged.join(', ')}]. Node at level ${tree.level} is now complete.`,
      data: [...sortedArray],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'merge-tree',
      mergeTree: JSON.parse(JSON.stringify(originalTree))
    });
    
    return merged;
  }
  
  // Execute the merge sort with tree tracking
  mergeSortWithTree(originalTree);
  
  // Final state showing completed tree and sorted array
  steps.push({
    description: 'Merge Sort complete! The tree shows the complete merge process, and the array is now sorted.',
    data: [...sortedArray],
    highlighted: Array.from({ length: sortedArray.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array'
  });
  
  return steps;
}