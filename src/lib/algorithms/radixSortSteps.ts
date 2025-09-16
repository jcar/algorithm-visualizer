import { VisualizationStep, Bucket } from '@/types/visualization';

export function generateRadixSortSteps(data: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data];
  const operations = { comparisons: 0, swaps: 0 };

  // Find the maximum number to know number of digits
  const max = Math.max(...arr);
  const maxDigits = max.toString().length;

  // Initial state
  steps.push({
    description: `Radix Sort LSD: Starting with array. Maximum value is ${max} (${maxDigits} digits). We'll sort digit by digit from right to left.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  // Perform counting sort for every digit
  for (let digit = 1; digit <= maxDigits; digit++) {
    const digitPosition = Math.pow(10, digit - 1);
    
    steps.push({
      description: `Processing digit ${digit} (${digit === 1 ? 'ones' : digit === 2 ? 'tens' : digit === 3 ? 'hundreds' : `10^${digit-1}`} place). Distributing elements into buckets 0-9.`,
      data: [...arr],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'buckets',
      bucketsData: Array.from({ length: 10 }, (_, i) => ({
        id: i,
        label: `${i}`,
        items: [],
        isActive: false,
      })),
    });

    // Create buckets for this digit (0-9)
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    
    // Distribute elements into buckets based on current digit
    for (let i = 0; i < arr.length; i++) {
      const digitValue = Math.floor(arr[i] / digitPosition) % 10;
      buckets[digitValue].push(arr[i]);
      
      // Show distribution step
      const currentBuckets: Bucket[] = buckets.map((bucket, bucketIndex) => ({
        id: bucketIndex,
        label: `${bucketIndex}`,
        items: [...bucket],
        isActive: bucketIndex === digitValue,
      }));

      steps.push({
        description: `Element ${arr[i]} has digit ${digitValue} in position ${digit}. Adding to bucket ${digitValue}.`,
        data: [...arr],
        highlighted: [i],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'buckets',
        bucketsData: currentBuckets,
      });
    }

    // Show all buckets filled
    const filledBuckets: Bucket[] = buckets.map((bucket, bucketIndex) => ({
      id: bucketIndex,
      label: `${bucketIndex}`,
      items: [...bucket],
      isActive: false,
    }));

    steps.push({
      description: `All elements distributed into buckets based on digit ${digit}. Now collecting elements in order.`,
      data: [...arr],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'buckets',
      bucketsData: filledBuckets,
    });

    // Collect elements back from buckets in order
    let index = 0;
    for (let bucketIndex = 0; bucketIndex < 10; bucketIndex++) {
      for (const item of buckets[digit]) {
        arr[index] = item;
        
        // Show collection step
        const collectingBuckets: Bucket[] = buckets.map((bucket, idx) => ({
          id: idx,
          label: `${idx}`,
          items: idx === bucketIndex ? bucket.slice(buckets[bucketIndex].indexOf(item) + 1) : [...bucket],
          isActive: idx === bucketIndex,
        }));

        steps.push({
          description: `Collecting ${item} from bucket ${bucketIndex} to position ${index}.`,
          data: [...arr],
          highlighted: [index],
          comparing: [],
          operations: { ...operations },
          visualizationType: 'buckets',
          bucketsData: collectingBuckets,
        });

        index++;
      }
    }

    // Show array after this digit pass
    steps.push({
      description: `Array after sorting by digit ${digit}: Elements are now ordered by their ${digit === 1 ? 'ones' : digit === 2 ? 'tens' : digit === 3 ? 'hundreds' : `10^${digit-1}`} place.`,
      data: [...arr],
      highlighted: Array.from({ length: arr.length }, (_, i) => i),
      comparing: [],
      operations: { ...operations },
      visualizationType: 'array',
    });
  }

  // Final sorted state
  steps.push({
    description: `Radix Sort complete! Array is now fully sorted. Processed ${maxDigits} digit(s) using stable counting sort for each digit.`,
    data: [...arr],
    highlighted: Array.from({ length: arr.length }, (_, i) => i),
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}