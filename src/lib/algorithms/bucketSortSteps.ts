import { VisualizationStep, Bucket } from '@/types/visualization';

export function generateBucketSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };
  
  // Use a reasonable number of buckets (around sqrt of array length, but at least 3)
  const numBuckets = Math.max(3, Math.min(10, Math.ceil(Math.sqrt(arr.length))));
  
  // Find min and max values to determine range
  const minValue = Math.min(...arr);
  const maxValue = Math.max(...arr);
  const range = maxValue - minValue;
  
  // Initial state
  steps.push({
    description: `Bucket Sort: Distributing ${arr.length} elements into ${numBuckets} buckets. Range: ${minValue} to ${maxValue} (span: ${range}).`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  // Initialize empty buckets
  const buckets: number[][] = Array.from({ length: numBuckets }, () => []);
  
  // Show empty buckets
  steps.push({
    description: `Created ${numBuckets} empty buckets. Each bucket will hold elements in a specific range.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'buckets',
    bucketsData: Array.from({ length: numBuckets }, (_, i) => {
      const bucketMin = minValue + (i * range) / numBuckets;
      const bucketMax = minValue + ((i + 1) * range) / numBuckets;
      return {
        id: i,
        label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
        items: [],
        isActive: false,
      };
    }),
  });

  // Distribute elements into buckets
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    
    // Calculate bucket index
    let bucketIndex;
    if (value === maxValue) {
      // Edge case: put max value in last bucket
      bucketIndex = numBuckets - 1;
    } else {
      bucketIndex = Math.floor(((value - minValue) / range) * numBuckets);
    }
    
    buckets[bucketIndex].push(value);
    
    // Show distribution step
    const currentBuckets: Bucket[] = buckets.map((bucket, idx) => {
      const bucketMin = minValue + (idx * range) / numBuckets;
      const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
      return {
        id: idx,
        label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
        items: [...bucket],
        isActive: idx === bucketIndex,
      };
    });

    steps.push({
      description: `Element ${value} belongs in bucket ${bucketIndex}. Added to bucket.`,
      data: [...arr],
      highlighted: [i],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'buckets',
      bucketsData: currentBuckets,
    });
  }

  // Show all buckets filled
  const filledBuckets: Bucket[] = buckets.map((bucket, idx) => {
    const bucketMin = minValue + (idx * range) / numBuckets;
    const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
    return {
      id: idx,
      label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
      items: [...bucket],
      isActive: false,
    };
  });

  steps.push({
    description: `All elements distributed into buckets. Now sorting each bucket individually using insertion sort.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'buckets',
    bucketsData: filledBuckets,
  });

  // Sort individual buckets (using insertion sort)
  for (let bucketIndex = 0; bucketIndex < numBuckets; bucketIndex++) {
    const bucket = buckets[bucketIndex];
    
    if (bucket.length <= 1) continue; // Skip empty or single-element buckets
    
    steps.push({
      description: `Sorting bucket ${bucketIndex} with ${bucket.length} elements using insertion sort.`,
      data: [...arr],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'buckets',
      bucketsData: buckets.map((b, idx) => {
        const bucketMin = minValue + (idx * range) / numBuckets;
        const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
        return {
          id: idx,
          label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
          items: [...b],
          isActive: idx === bucketIndex,
        };
      }),
    });

    // Insertion sort on this bucket
    for (let i = 1; i < bucket.length; i++) {
      const key = bucket[i];
      let j = i - 1;
      
      // Show current element being inserted
      steps.push({
        description: `In bucket ${bucketIndex}: Inserting ${key} into its correct position.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'buckets',
        bucketsData: buckets.map((b, idx) => {
          const bucketMin = minValue + (idx * range) / numBuckets;
          const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
          return {
            id: idx,
            label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
            items: idx === bucketIndex ? [...b] : [...b],
            isActive: idx === bucketIndex,
          };
        }),
      });

      // Move elements greater than key one position ahead
      while (j >= 0 && bucket[j] > key) {
        operations.comparisons++;
        bucket[j + 1] = bucket[j];
        j--;
      }
      bucket[j + 1] = key;
      operations.comparisons++; // for the final comparison
      
      if (j >= 0) { // Only show if we actually moved something
        steps.push({
          description: `In bucket ${bucketIndex}: Placed ${key} at its correct position.`,
          data: [...arr],
          highlighted: [],
          comparing: [],
          operations: { ...operations },
          visualizationType: 'buckets',
          bucketsData: buckets.map((b, idx) => {
            const bucketMin = minValue + (idx * range) / numBuckets;
            const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
            return {
              id: idx,
              label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
              items: [...b],
              isActive: idx === bucketIndex,
            };
          }),
        });
      }
    }
  }

  // Show all buckets sorted
  const sortedBuckets: Bucket[] = buckets.map((bucket, idx) => {
    const bucketMin = minValue + (idx * range) / numBuckets;
    const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
    return {
      id: idx,
      label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
      items: [...bucket],
      isActive: false,
    };
  });

  steps.push({
    description: `All buckets are now individually sorted. Concatenating buckets in order to get final sorted array.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'buckets',
    bucketsData: sortedBuckets,
  });

  // Concatenate buckets back into array
  let index = 0;
  for (let bucketIndex = 0; bucketIndex < numBuckets; bucketIndex++) {
    const bucket = buckets[bucketIndex];
    
      for (const item of buckets[i]) {
      arr[index] = item;
      
      // Show concatenation step
      const concatenatingBuckets: Bucket[] = buckets.map((b, idx) => {
        const bucketMin = minValue + (idx * range) / numBuckets;
        const bucketMax = minValue + ((idx + 1) * range) / numBuckets;
        return {
          id: idx,
          label: `[${Math.floor(bucketMin)}-${Math.floor(bucketMax)})`,
          items: idx === bucketIndex ? b.slice(bucket.indexOf(item) + 1) : [...b],
          isActive: idx === bucketIndex,
        };
      });

      steps.push({
        description: `Taking ${item} from bucket ${bucketIndex} and placing it at position ${index} in final array.`,
        data: [...arr],
        highlighted: [index],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'buckets',
        bucketsData: concatenatingBuckets,
      });

      index++;
    }
  }

  // Final sorted state
  steps.push({
    description: `Bucket Sort complete! Array is now sorted. Each bucket was sorted individually, then concatenated in order.`,
    data: [...arr],
    highlighted: Array.from({ length: arr.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}