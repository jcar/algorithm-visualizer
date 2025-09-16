import { VisualizationStep } from '@/types/visualization';

export function generateBucketSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  const totalComparisons = 0; // Bucket sort doesn't use comparisons for distribution
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Bucket Sort. We will distribute elements into buckets and sort each bucket.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  if (data.length === 0) {
    return steps;
  }

  // Find min and max for normalization
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min + 1;
  
  // Create buckets - use data.length buckets for good distribution
  const bucketCount = Math.max(1, Math.min(data.length, 10)); // Limit to 10 for visualization
  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);

  steps.push({
    id: stepId++,
    description: `Range: ${min} to ${max}. Creating ${bucketCount} buckets to distribute elements evenly.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Distribute elements into buckets
  for (let i = 0; i < data.length; i++) {
    // Calculate bucket index - normalize the value to [0, 1) range then scale to bucket count
    const normalizedValue = (data[i] - min) / range;
    let bucketIndex = Math.floor(normalizedValue * bucketCount);
    // Handle edge case where value equals max
    if (bucketIndex >= bucketCount) bucketIndex = bucketCount - 1;

    buckets[bucketIndex].push(data[i]);

    steps.push({
      id: stepId++,
      description: `Placing ${data[i]} into bucket ${bucketIndex} (normalized value: ${normalizedValue.toFixed(2)}).`,
      data: [...data],
      highlighted: [i],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Show buckets
  const bucketDescription = buckets.map((bucket, idx) => 
    `${idx}: [${bucket.join(', ')}]`
  ).filter((_, idx) => buckets[idx].length > 0).join(', ');

  steps.push({
    id: stepId++,
    description: `Elements distributed into buckets: ${bucketDescription}`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Sort each bucket using insertion sort (simple and efficient for small buckets)
  for (let i = 0; i < bucketCount; i++) {
    if (buckets[i].length > 1) {
      steps.push({
        id: stepId++,
        description: `Sorting bucket ${i} with ${buckets[i].length} elements: [${buckets[i].join(', ')}]`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });

      // Simple insertion sort for the bucket
      const bucket = buckets[i];
      for (let j = 1; j < bucket.length; j++) {
        const key = bucket[j];
        let k = j - 1;

        while (k >= 0 && bucket[k] > key) {
          bucket[k + 1] = bucket[k];
          k--;
          totalSwaps++;
        }
        bucket[k + 1] = key;
      }

      steps.push({
        id: stepId++,
        description: `Bucket ${i} sorted: [${buckets[i].join(', ')}]`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    } else if (buckets[i].length === 1) {
      steps.push({
        id: stepId++,
        description: `Bucket ${i} has only one element: ${buckets[i][0]} (already sorted)`,
        data: [...data],
        highlighted: [],
        comparing: [],
        swapped: [],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
    }
  }

  // Concatenate buckets back into the original array
  steps.push({
    id: stepId++,
    description: 'All buckets sorted. Now concatenating buckets back into the array.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  let index = 0;
  for (let i = 0; i < bucketCount; i++) {
    for (let j = 0; j < buckets[i].length; j++) {
      data[index] = buckets[i][j];
      
      steps.push({
        id: stepId++,
        description: `Placing ${buckets[i][j]} from bucket ${i} at position ${index}.`,
        data: [...data],
        highlighted: [index],
        comparing: [],
        swapped: [index],
        sorted: [],
        operations: { comparisons: totalComparisons, swaps: totalSwaps }
      });
      
      index++;
      totalSwaps++;
    }
  }

  // Final step
  steps.push({
    id: stepId++,
    description: 'Bucket Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}