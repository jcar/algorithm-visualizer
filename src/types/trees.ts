// Base tree node interface
export interface BaseTreeNode {
  id: string;
  value: number | string;
  x?: number;
  y?: number;
  isHighlighted?: boolean;
  isComparing?: boolean;
  isNew?: boolean;
  isDeleted?: boolean;
}

// BST Node
export interface BSTNode extends BaseTreeNode {
  left?: BSTNode;
  right?: BSTNode;
  parent?: BSTNode;
}

// AVL Tree Node
export interface AVLNode extends BaseTreeNode {
  left?: AVLNode;
  right?: AVLNode;
  parent?: AVLNode;
  height: number;
  balanceFactor: number;
}

// Red-Black Tree Node
export interface RBNode extends BaseTreeNode {
  left?: RBNode;
  right?: RBNode;
  parent?: RBNode;
  color: 'red' | 'black';
  isNil?: boolean; // For sentinel nodes
}

// Splay Tree Node
export interface SplayNode extends BaseTreeNode {
  left?: SplayNode;
  right?: SplayNode;
  parent?: SplayNode;
  accessCount?: number;
  lastAccessed?: number;
}

// B-Tree Node
export interface BTreeNode extends BaseTreeNode {
  keys: (number | string)[];
  children?: BTreeNode[];
  isLeaf: boolean;
  parent?: BTreeNode;
  isFull?: boolean;
  isUnderflow?: boolean;
}

// Binary Heap Node (for visualization)
export interface HeapTreeNode extends BaseTreeNode {
  arrayIndex: number;
  level: number;
  left?: HeapTreeNode;
  right?: HeapTreeNode;
}

// Treap Node
export interface TreapNode extends BaseTreeNode {
  left?: TreapNode;
  right?: TreapNode;
  parent?: TreapNode;
  priority: number;
  key: number;
}

// Trie Node
export interface TrieNode extends BaseTreeNode {
  char: string;
  children: Map<string, TrieNode>;
  isEndOfWord: boolean;
  parent?: TrieNode;
  depth: number;
  wordCount?: number;
}

// Tree visualization step
export interface TreeVisualizationStep {
  description: string;
  treeType: 'bst' | 'avl' | 'rb' | 'splay' | 'btree' | 'heap' | 'treap' | 'trie';
  root?: BaseTreeNode;
  operation?: string;
  operationData?: {
    inserted?: number | string;
    deleted?: number | string;
    searched?: number | string;
    rotationType?: 'LL' | 'RR' | 'LR' | 'RL' | 'zig' | 'zig-zag' | 'zig-zig';
    balanceInfo?: {
      node: string;
      oldBalance: number;
      newBalance: number;
    };
    colorChange?: {
      node: string;
      oldColor: 'red' | 'black';
      newColor: 'red' | 'black';
    };
    splitInfo?: {
      node: string;
      newSibling: string;
      promotedKey: number | string;
    };
  };
  operations: {
    comparisons: number;
    rotations?: number;
    colorChanges?: number;
    splits?: number;
    merges?: number;
  };
}

// Tree operation result
export interface TreeOperationResult {
  success: boolean;
  message: string;
  newRoot?: BaseTreeNode;
  steps: TreeVisualizationStep[];
}

// Tree state for visualization
export interface TreeState {
  root?: BaseTreeNode;
  height: number;
  nodeCount: number;
  isBalanced: boolean;
  properties: {
    [key: string]: any;
  };
}

// Animation configuration
export interface TreeAnimationConfig {
  insertDuration: number;
  deleteDuration: number;
  rotationDuration: number;
  highlightDuration: number;
  transitionEasing: string;
}