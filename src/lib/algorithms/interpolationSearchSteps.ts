import { VisualizationStep } from '@/types/visualization';

export function generateInterpolationSearchSteps(data: number[], providedTarget?: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const arr = [...data].sort((a, b) => a - b); // Ensure sorted for interpolation search
  const operations = { comparisons: 0, swaps: 0 };
  
  // Choose an educational target if none provided
  let target = providedTarget;
  if (target === undefined) {
    // Create scenarios that demonstrate interpolation search behavior
    const scenarios = [
      // Target near the beginning (but not first)
      arr[0] + Math.floor((arr[1] - arr[0]) * 0.7),
      // Target near the end (but not last) 
      arr[arr.length - 1] - Math.floor((arr[arr.length - 1] - arr[arr.length - 2]) * 0.3),
      // Target in middle-ish area but not exactly middle
      arr[0] + Math.floor((arr[arr.length - 1] - arr[0]) * 0.3),
      // Target that's 75% through the value range
      arr[0] + Math.floor((arr[arr.length - 1] - arr[0]) * 0.75),
      // A value that doesn't exist but is in range
      Math.floor((arr[Math.floor(arr.length * 0.25)] + arr[Math.floor(arr.length * 0.75)]) / 2)
    ];
    
    // Pick a scenario that will be interesting (multiple steps)
    target = scenarios[Math.floor(Math.random() * scenarios.length)];
    
    // Ensure target is within reasonable bounds
    target = Math.max(arr[0] - 5, Math.min(arr[arr.length - 1] + 5, target));
  }
  
  let low = 0;
  let high = arr.length - 1;
  const eliminatedIndices: number[] = [];

  // Initial state
  steps.push({
    description: `Interpolation Search: Looking for target ${target} in sorted array. Uses interpolation formula to estimate position based on value distribution.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'search-space',
    target,
    searchSpaceData: {
      currentRange: { start: low, end: high },
      eliminatedIndices: [...eliminatedIndices],
      currentProbe: -1,
      interpolationPoint: -1,
      interpolationCalc: {
        formula: `pos = low + [(target - arr[low]) / (arr[high] - arr[low])] × (high - low)`,
        ratio: 0,
      },
    },
  });

  let iteration = 0;
  const maxIterations = Math.ceil(Math.log2(arr.length)) + 5; // Prevent infinite loops

  while (low <= high && iteration < maxIterations) {
    iteration++;
    
    // Check if the range is valid for interpolation
    if (arr[low] === arr[high]) {
      steps.push({
        description: `Values at boundaries are equal (${arr[low]}). Cannot use interpolation formula.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: low, end: high },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: low,
          interpolationPoint: low,
        },
      });
      
      // Fall back to simple comparison
      operations.comparisons++;
      if (arr[low] === target) {
        steps.push({
          description: `Target ${target} found at index ${low}!`,
          data: [...arr],
          highlighted: [low],
          comparing: [],
          operations: { ...operations },
          visualizationType: 'array',
        });
        return steps;
      }
      break;
    }

    // Check if target is outside the range
    if (target < arr[low] || target > arr[high]) {
      steps.push({
        description: `Target ${target} is outside range [${arr[low]}, ${arr[high]}]. Not found.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: low, end: high },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: -1,
          interpolationPoint: -1,
        },
      });
      break;
    }

    // Calculate interpolated position
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const interpolatedPos = low + Math.floor(ratio * (high - low));
    
    // Ensure pos is within bounds
    const pos = Math.max(low, Math.min(high, interpolatedPos));
    
    // Compare with binary search midpoint
    const binaryMid = Math.floor((low + high) / 2);
    
    // Show interpolation calculation
    const formula = `pos = ${low} + [(${target} - ${arr[low]}) / (${arr[high]} - ${arr[low]})] × (${high} - ${low})`;
    const calculationSteps = [
      `pos = ${low} + [${target - arr[low]} / ${arr[high] - arr[low]}] × ${high - low}`,
      `pos = ${low} + ${ratio.toFixed(3)} × ${high - low}`,
      `pos = ${low} + ${(ratio * (high - low)).toFixed(1)}`,
      `pos = ${interpolatedPos} → ${pos} (bounded)`,
      `Binary search would choose: ${binaryMid} | Interpolation chose: ${pos}`
    ].join(' → ');

    steps.push({
      description: `Interpolation formula calculation: ${formula}`,
      data: [...arr],
      highlighted: [],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'search-space',
      target,
      searchSpaceData: {
        currentRange: { start: low, end: high },
        eliminatedIndices: [...eliminatedIndices],
        currentProbe: pos,
        interpolationPoint: pos,
        interpolationCalc: {
          formula: calculationSteps,
          ratio: ratio,
        },
      },
    });
    
    // Show comparison with binary search
    const interpolationDistance = Math.abs(arr[pos] - target);
    const binaryDistance = Math.abs(arr[binaryMid] - target);
    const betterChoice = interpolationDistance <= binaryDistance ? 'interpolation' : 'binary search';
    
    steps.push({
      description: `Comparison: Interpolation chose index ${pos} (value ${arr[pos]}, distance ${interpolationDistance}). Binary search would choose ${binaryMid} (value ${arr[binaryMid]}, distance ${binaryDistance}). ${betterChoice} made a better guess this time.`,
      data: [...arr],
      highlighted: [pos, binaryMid],
      comparing: [],
      operations: { ...operations },
      visualizationType: 'search-space',
      target,
      searchSpaceData: {
        currentRange: { start: low, end: high },
        eliminatedIndices: [...eliminatedIndices],
        currentProbe: pos,
        interpolationPoint: binaryMid, // Show binary search choice as interpolation point
      },
    });

    // Compare with target
    operations.comparisons++;
    
    steps.push({
      description: `Checking interpolated position ${pos}: arr[${pos}] = ${arr[pos]} vs target ${target}`,
      data: [...arr],
      highlighted: [],
      comparing: [pos],
      operations: { ...operations },
      visualizationType: 'search-space',
      target,
      searchSpaceData: {
        currentRange: { start: low, end: high },
        eliminatedIndices: [...eliminatedIndices],
        currentProbe: pos,
        interpolationPoint: pos,
      },
    });

    if (arr[pos] === target) {
      // Found target - add performance summary
      const binarySearchIterations = Math.ceil(Math.log2(arr.length));
      const performanceNote = iteration <= binarySearchIterations ? 
        `Found in ${iteration} iterations vs ~${binarySearchIterations} for binary search - better performance!` :
        `Found in ${iteration} iterations vs ~${binarySearchIterations} for binary search - worse performance this time.`;
        
      steps.push({
        description: `Target ${target} found at index ${pos}! ${performanceNote} Interpolation excels with uniformly distributed data.`,
        data: [...arr],
        highlighted: [pos],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'array',
      });
      return steps;
    }

    if (arr[pos] < target) {
      // Target is in the right half
      // Eliminate left half including pos
      for (let i = low; i <= pos; i++) {
        eliminatedIndices.push(i);
      }
      low = pos + 1;
      
      steps.push({
        description: `${arr[pos]} < ${target}, so target must be in right half. Eliminating indices ${low - pos - 1} to ${pos}.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: low, end: high },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: low <= high ? Math.floor((low + high) / 2) : -1,
          interpolationPoint: -1,
        },
      });
    } else {
      // Target is in the left half
      // Eliminate right half including pos
      for (let i = pos; i <= high; i++) {
        eliminatedIndices.push(i);
      }
      high = pos - 1;
      
      steps.push({
        description: `${arr[pos]} > ${target}, so target must be in left half. Eliminating indices ${pos} to ${high + pos - high}.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: low, end: high },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: low <= high ? Math.floor((low + high) / 2) : -1,
          interpolationPoint: -1,
        },
      });
    }

    // Show updated search space
    if (low <= high) {
      steps.push({
        description: `New search range: [${low}, ${high}]. Preparing for next interpolation.`,
        data: [...arr],
        highlighted: [],
        comparing: [],
        operations: { ...operations },
        visualizationType: 'search-space',
        target,
        searchSpaceData: {
          currentRange: { start: low, end: high },
          eliminatedIndices: [...eliminatedIndices],
          currentProbe: -1,
          interpolationPoint: -1,
        },
      });
    }
  }

  // Target not found - add summary
  const binarySearchIterations = Math.ceil(Math.log2(arr.length));
  const performanceNote = iteration <= binarySearchIterations ? 
    `Interpolation search used ${iteration} iterations vs ~${binarySearchIterations} for binary search - better performance!` :
    `Interpolation search used ${iteration} iterations vs ~${binarySearchIterations} for binary search - worse performance this time.`;
    
  steps.push({
    description: `Target ${target} not found in the array. ${performanceNote} Interpolation works best with uniformly distributed data.`,
    data: [...arr],
    highlighted: [],
    comparing: [],
    operations: { ...operations },
    visualizationType: 'array',
  });

  return steps;
}