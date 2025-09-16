import { VisualizationStep } from '@/types/visualization';

export function generateRadixSortSteps(initialData: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const data = [...initialData];
  let stepId = 0;
  const totalComparisons = 0;
  let totalSwaps = 0;

  // Initial state
  steps.push({
    id: stepId++,
    description: 'Starting Radix Sort (LSD). We will sort by each digit position from right to left.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Find maximum number to know number of digits
  const max = Math.max(...data);
  const maxDigits = max.toString().length;

  steps.push({
    id: stepId++,
    description: `Maximum number is ${max} with ${maxDigits} digits. We'll need ${maxDigits} passes.`,
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: [],
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  // Perform counting sort for every digit
  for (let digitPos = 0; digitPos < maxDigits; digitPos++) {
    const exp = Math.pow(10, digitPos);
    const digit = digitPos + 1;
    const digitName = digitPos === 0 ? '1s' : digitPos === 1 ? '10s' : digitPos === 2 ? '100s' : `10^${digitPos}s`;

    steps.push({
      id: stepId++,
      description: `Pass ${digit}: Sorting by ${digitName} digit (position ${digitPos + 1} from right).`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Show the digit being considered for each element
    const digits = data.map(num => Math.floor(num / exp) % 10);
    steps.push({
      id: stepId++,
      description: `${digitName} digits: [${digits.join(', ')}]. Grouping elements by these digits.`,
      data: [...data],
      highlighted: Array.from({ length: data.length }, (_, i) => i),
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Create buckets (0-9)
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    
    // Distribute elements into buckets based on current digit
    for (let i = 0; i < data.length; i++) {
      const digitValue = Math.floor(data[i] / exp) % 10;
      buckets[digitValue].push(data[i]);
      
      steps.push({
        id: stepId++,
        description: `Placing ${data[i]} (digit ${digitValue}) into bucket ${digitValue}.`,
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
      description: `Buckets filled: ${bucketDescription}`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: [],
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });

    // Collect elements back from buckets in order
    let index = 0;
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < buckets[i].length; j++) {
        const oldValue = data[index];
        data[index] = buckets[i][j];
        totalSwaps++;
        
        steps.push({
          id: stepId++,
          description: `Collecting ${buckets[i][j]} from bucket ${i} to position ${index}.`,
          data: [...data],
          highlighted: [index],
          comparing: [],
          swapped: oldValue !== data[index] ? [index] : [],
          sorted: [],
          operations: { comparisons: totalComparisons, swaps: totalSwaps }
        });
        
        index++;
      }
    }

    // Show result after this pass
    steps.push({
      id: stepId++,
      description: `Pass ${digit} complete. Array is now sorted by ${digitName} digit.`,
      data: [...data],
      highlighted: [],
      comparing: [],
      swapped: Array.from({ length: data.length }, (_, i) => i),
      sorted: [],
      operations: { comparisons: totalComparisons, swaps: totalSwaps }
    });
  }

  // Final step
  steps.push({
    id: stepId++,
    description: 'Radix Sort complete! All elements are now in sorted order.',
    data: [...data],
    highlighted: [],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: data.length }, (_, idx) => idx),
    operations: { comparisons: totalComparisons, swaps: totalSwaps }
  });

  return steps;
}