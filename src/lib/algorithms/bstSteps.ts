import { VisualizationStep } from '@/types/visualization';
import { BSTNode, TreeVisualizationStep } from '@/types/trees';

// BST Class for operations
class BST {
  root: BSTNode | undefined;
  steps: TreeVisualizationStep[] = [];
  operations = { comparisons: 0, rotations: 0 };

  insert(value: number): TreeVisualizationStep[] {
    this.steps = [];
    this.operations = { comparisons: 0, rotations: 0 };
    
    this.steps.push({
      description: `BST Insert: Starting insertion of ${value}`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operations: { ...this.operations }
    });

    this.root = this.insertNode(this.root, value, null);
    
    this.steps.push({
      description: `BST Insert: Successfully inserted ${value}. Tree height may have changed.`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operationData: { inserted: value },
      operations: { ...this.operations }
    });

    return this.steps;
  }

  private insertNode(node: BSTNode | undefined, value: number, parent: BSTNode | null): BSTNode {
    if (!node) {
      const newNode: BSTNode = {
        id: `node-${value}`,
        value,
        parent: parent || undefined,
        isNew: true
      };
      
      this.steps.push({
        description: `Creating new node with value ${value}`,
        treeType: 'bst',
        root: this.cloneTree(this.root),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      return newNode;
    }

    this.operations.comparisons++;
    
    if (value < node.value) {
      this.steps.push({
        description: `${value} < ${node.value}, going to left subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.left = this.insertNode(node.left, value, node);
    } else if (value > node.value) {
      this.steps.push({
        description: `${value} > ${node.value}, going to right subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.right = this.insertNode(node.right, value, node);
    } else {
      this.steps.push({
        description: `${value} already exists in the tree. No insertion needed.`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
    }

    return node;
  }

  search(value: number): TreeVisualizationStep[] {
    this.steps = [];
    this.operations = { comparisons: 0, rotations: 0 };
    
    this.steps.push({
      description: `BST Search: Looking for ${value}`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Search ${value}`,
      operations: { ...this.operations }
    });

    const found = this.searchNode(this.root, value);
    
    this.steps.push({
      description: `BST Search: ${found ? 'Found' : 'Not found'} ${value}`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Search ${value}`,
      operationData: { searched: value },
      operations: { ...this.operations }
    });

    return this.steps;
  }

  private searchNode(node: BSTNode | undefined, value: number): boolean {
    if (!node) {
      this.steps.push({
        description: `Reached null node. ${value} not found.`,
        treeType: 'bst',
        root: this.cloneTree(this.root),
        operation: `Search ${value}`,
        operations: { ...this.operations }
      });
      return false;
    }

    this.operations.comparisons++;

    if (value === node.value) {
      this.steps.push({
        description: `Found ${value} at current node!`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'found'),
        operation: `Search ${value}`,
        operations: { ...this.operations }
      });
      return true;
    }

    if (value < node.value) {
      this.steps.push({
        description: `${value} < ${node.value}, searching left subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Search ${value}`,
        operations: { ...this.operations }
      });
      return this.searchNode(node.left, value);
    } else {
      this.steps.push({
        description: `${value} > ${node.value}, searching right subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Search ${value}`,
        operations: { ...this.operations }
      });
      return this.searchNode(node.right, value);
    }
  }

  delete(value: number): TreeVisualizationStep[] {
    this.steps = [];
    this.operations = { comparisons: 0, rotations: 0 };
    
    this.steps.push({
      description: `BST Delete: Starting deletion of ${value}`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Delete ${value}`,
      operations: { ...this.operations }
    });

    this.root = this.deleteNode(this.root, value);
    
    this.steps.push({
      description: `BST Delete: Completed deletion of ${value}`,
      treeType: 'bst',
      root: this.cloneTree(this.root),
      operation: `Delete ${value}`,
      operationData: { deleted: value },
      operations: { ...this.operations }
    });

    return this.steps;
  }

  private deleteNode(node: BSTNode | undefined, value: number): BSTNode | undefined {
    if (!node) {
      this.steps.push({
        description: `${value} not found in tree`,
        treeType: 'bst',
        root: this.cloneTree(this.root),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });
      return undefined;
    }

    this.operations.comparisons++;

    if (value < node.value) {
      this.steps.push({
        description: `${value} < ${node.value}, searching left subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });
      node.left = this.deleteNode(node.left, value);
    } else if (value > node.value) {
      this.steps.push({
        description: `${value} > ${node.value}, searching right subtree`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });
      node.right = this.deleteNode(node.right, value);
    } else {
      // Node to be deleted found
      this.steps.push({
        description: `Found node ${value} to delete`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'deleting'),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });

      // Case 1: Node with no children
      if (!node.left && !node.right) {
        this.steps.push({
          description: `Node ${value} is a leaf, simply remove it`,
          treeType: 'bst',
          root: this.cloneTree(this.root, node.id, 'deleting'),
          operation: `Delete ${value}`,
          operations: { ...this.operations }
        });
        return undefined;
      }

      // Case 2: Node with one child
      if (!node.left) {
        this.steps.push({
          description: `Node ${value} has only right child, replace with right subtree`,
          treeType: 'bst',
          root: this.cloneTree(this.root, node.id, 'deleting'),
          operation: `Delete ${value}`,
          operations: { ...this.operations }
        });
        return node.right;
      }

      if (!node.right) {
        this.steps.push({
          description: `Node ${value} has only left child, replace with left subtree`,
          treeType: 'bst',
          root: this.cloneTree(this.root, node.id, 'deleting'),
          operation: `Delete ${value}`,
          operations: { ...this.operations }
        });
        return node.left;
      }

      // Case 3: Node with two children
      this.steps.push({
        description: `Node ${value} has two children, finding inorder successor`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'deleting'),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });

      const successor = this.findMin(node.right);
      node.value = successor.value;
      node.id = `node-${successor.value}`;

      this.steps.push({
        description: `Replacing ${value} with successor ${successor.value}`,
        treeType: 'bst',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Delete ${value}`,
        operations: { ...this.operations }
      });

      node.right = this.deleteNode(node.right, successor.value);
    }

    return node;
  }

  private findMin(node: BSTNode): BSTNode {
    while (node.left) {
      node = node.left;
    }
    return node;
  }

  private cloneTree(node: BSTNode | undefined, highlightId?: string, highlightType?: string): BSTNode | undefined {
    if (!node) return undefined;

    const cloned: BSTNode = {
      id: node.id,
      value: node.value,
      isHighlighted: highlightId === node.id && highlightType === 'found',
      isComparing: highlightId === node.id && highlightType === 'comparing',
      isNew: highlightId === node.id && highlightType === 'new',
      isDeleted: highlightId === node.id && highlightType === 'deleting',
      left: this.cloneTree(node.left, highlightId, highlightType),
      right: this.cloneTree(node.right, highlightId, highlightType)
    };

    return cloned;
  }
}

export function generateBSTSteps(operations: Array<{type: 'insert' | 'delete' | 'search', value: number}>): VisualizationStep[] {
  const bst = new BST();
  const allSteps: VisualizationStep[] = [];

  // Initial state
  allSteps.push({
    description: 'Binary Search Tree: Starting with empty tree. BST property: left child < parent < right child.',
    data: [],
    highlighted: [],
    comparing: [],
    operations: { comparisons: 0, swaps: 0 },
    visualizationType: 'tree',
    treeData: {
      root: undefined,
      treeType: 'bst',
      operation: 'Initialize'
    }
  });

  operations.forEach(op => {
    let treeSteps: TreeVisualizationStep[];
    
    switch (op.type) {
      case 'insert':
        treeSteps = bst.insert(op.value);
        break;
      case 'delete':
        treeSteps = bst.delete(op.value);
        break;
      case 'search':
        treeSteps = bst.search(op.value);
        break;
    }

    // Convert tree steps to visualization steps
    treeSteps.forEach(treeStep => {
      allSteps.push({
        description: treeStep.description,
        data: [],
        highlighted: [],
        comparing: [],
        operations: { 
          comparisons: treeStep.operations.comparisons, 
          swaps: treeStep.operations.rotations || 0 
        },
        visualizationType: 'tree',
        treeData: {
          root: treeStep.root,
          treeType: 'bst',
          operation: treeStep.operation || ''
        }
      });
    });
  });

  return allSteps;
}