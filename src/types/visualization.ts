export interface VisualizationStep {
  id?: number;
  description: string;
  data: number[];
  highlighted?: number[];
  comparing?: number[];
  swapped?: number[];
  sorted?: number[];
  operations: {
    comparisons: number;
    swaps: number;
  };
  // Extended properties for different algorithms
  target?: number; // For search algorithms
  found?: boolean; // For search algorithms
  searchSpace?: { left: number; right: number }; // For binary search
  pivot?: number; // For quicksort
  gap?: number; // For shell sort
  
  // Visualization mode and data
  visualizationType?: 'array' | 'heap' | 'buckets' | 'merge-tree' | 'search-space' | 'partitioning' | 'frequency' | 'tree';
  heapData?: HeapNode[];
  bucketsData?: Bucket[];
  mergeTree?: MergeNode;
  frequencyData?: FrequencyCounter[];
  partitionData?: PartitionInfo;
  searchSpaceData?: SearchSpaceInfo;
  treeData?: {
    root?: any;
    treeType: 'bst' | 'avl' | 'rb' | 'splay' | 'btree' | 'heap' | 'treap' | 'trie';
    operation?: string;
  };
}

// Additional data structures for visualizations
export interface HeapNode {
  id: string;
  value: number;
  index?: number;
  x?: number;
  y?: number;
  level?: number;
  isActive?: boolean;
  isHighlighted?: boolean;
  isComparing?: boolean;
  isRoot?: boolean;
  parentIndex?: number;
  leftChildIndex?: number;
  rightChildIndex?: number;
}

export interface Bucket {
  id: number;
  label: string;
  items: number[];
  isActive?: boolean;
  color?: string;
}

export interface MergeNode {
  data: number[];
  left?: MergeNode;
  right?: MergeNode;
  level: number;
  isMerging?: boolean;
  isComplete?: boolean;
}

export interface FrequencyCounter {
  value: number;
  count: number;
  isActive?: boolean;
}

export interface PartitionInfo {
  pivotIndex: number;
  leftPartition: number[];
  rightPartition: number[];
  pivotValue: number;
}

export interface SearchSpaceInfo {
  currentRange: { start: number; end: number };
  eliminatedIndices: number[];
  currentProbe: number;
  interpolationPoint: number;
  interpolationCalc?: {
    formula: string;
    ratio: number;
  };
}

export interface VisualizationState {
  steps: VisualizationStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number; // milliseconds between steps
}

export interface AlgorithmVisualizerProps {
  algorithmId: string;
  initialData: number[];
}

export interface ControlsProps {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onStep: (direction: 'forward' | 'backward') => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onStepChange: (step: number) => void;
}