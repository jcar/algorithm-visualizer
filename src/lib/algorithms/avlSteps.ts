import { VisualizationStep } from '@/types/visualization';
import { AVLNode, TreeVisualizationStep } from '@/types/trees';

class AVLTree {
  root: AVLNode | undefined;
  steps: TreeVisualizationStep[] = [];
  operations = { comparisons: 0, rotations: 0 };

  insert(value: number): TreeVisualizationStep[] {
    this.steps = [];
    this.operations = { comparisons: 0, rotations: 0 };
    
    this.steps.push({
      description: `AVL Insert: Starting insertion of ${value}. Will maintain balance automatically.`,
      treeType: 'avl',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operations: { ...this.operations }
    });

    this.root = this.insertNode(this.root, value);
    
    this.steps.push({
      description: `AVL Insert: Successfully inserted ${value}. Tree remains balanced.`,
      treeType: 'avl',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operationData: { inserted: value },
      operations: { ...this.operations }
    });

    return this.steps;
  }

  private insertNode(node: AVLNode | undefined, value: number): AVLNode {
    // Step 1: Perform normal BST insertion
    if (!node) {
      const newNode: AVLNode = {
        id: `node-${value}`,
        value,
        height: 1,
        balanceFactor: 0,
        isNew: true
      };
      
      this.steps.push({
        description: `Creating new AVL node with value ${value}, height 1, balance factor 0`,
        treeType: 'avl',
        root: this.cloneTree(this.root),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      return newNode;
    }

    this.operations.comparisons++;
    
    if (value < node.value) {
      this.steps.push({
        description: `${value} < ${node.value}, inserting in left subtree`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.left = this.insertNode(node.left, value);
    } else if (value > node.value) {
      this.steps.push({
        description: `${value} > ${node.value}, inserting in right subtree`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.right = this.insertNode(node.right, value);
    } else {
      // Duplicate values not allowed
      this.steps.push({
        description: `${value} already exists, no insertion needed`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      return node;
    }

    // Step 2: Update height and balance factor
    this.updateHeight(node);
    const oldBalance = node.balanceFactor;
    node.balanceFactor = this.getBalance(node);
    
    if (oldBalance !== node.balanceFactor) {
      this.steps.push({
        description: `Updated node ${node.value}: height=${node.height}, balance factor=${node.balanceFactor}`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${value}`,
        operationData: {
          balanceInfo: {
            node: node.id,
            oldBalance: oldBalance,
            newBalance: node.balanceFactor
          }
        },
        operations: { ...this.operations }
      });
    }

    // Step 3: Check if this node became unbalanced
    if (Math.abs(node.balanceFactor) > 1) {
      this.steps.push({
        description: `Node ${node.value} is unbalanced (balance factor: ${node.balanceFactor}). Need to rotate.`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });

      return this.rebalance(node, value);
    }

    return node;
  }

  private rebalance(node: AVLNode, insertedValue: number): AVLNode {
    const balance = node.balanceFactor;

    // Left Left Case
    if (balance > 1 && node.left && insertedValue < node.left.value) {
      this.steps.push({
        description: `Left-Left case detected. Performing right rotation on node ${node.value}.`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${insertedValue}`,
        operationData: { rotationType: 'LL' },
        operations: { ...this.operations }
      });
      
      return this.rightRotate(node);
    }

    // Right Right Case
    if (balance < -1 && node.right && insertedValue > node.right.value) {
      this.steps.push({
        description: `Right-Right case detected. Performing left rotation on node ${node.value}.`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${insertedValue}`,
        operationData: { rotationType: 'RR' },
        operations: { ...this.operations }
      });
      
      return this.leftRotate(node);
    }

    // Left Right Case
    if (balance > 1 && node.left && insertedValue > node.left.value) {
      this.steps.push({
        description: `Left-Right case detected. Performing left rotation on left child, then right rotation on node ${node.value}.`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${insertedValue}`,
        operationData: { rotationType: 'LR' },
        operations: { ...this.operations }
      });
      
      node.left = this.leftRotate(node.left!);
      return this.rightRotate(node);
    }

    // Right Left Case
    if (balance < -1 && node.right && insertedValue < node.right.value) {
      this.steps.push({
        description: `Right-Left case detected. Performing right rotation on right child, then left rotation on node ${node.value}.`,
        treeType: 'avl',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${insertedValue}`,
        operationData: { rotationType: 'RL' },
        operations: { ...this.operations }
      });
      
      node.right = this.rightRotate(node.right!);
      return this.leftRotate(node);
    }

    return node;
  }

  private rightRotate(y: AVLNode): AVLNode {
    const x = y.left!;
    const T2 = x.right;

    // Perform rotation
    x.right = y;
    y.left = T2;

    this.operations.rotations++;

    // Update heights and balance factors
    this.updateHeight(y);
    this.updateHeight(x);
    y.balanceFactor = this.getBalance(y);
    x.balanceFactor = this.getBalance(x);

    this.steps.push({
      description: `Right rotation completed. New root of subtree: ${x.value}`,
      treeType: 'avl',
      root: this.cloneTree(this.root, x.id, 'highlighted'),
      operation: `Rotation`,
      operations: { ...this.operations }
    });

    return x;
  }

  private leftRotate(x: AVLNode): AVLNode {
    const y = x.right!;
    const T2 = y.left;

    // Perform rotation
    y.left = x;
    x.right = T2;

    this.operations.rotations++;

    // Update heights and balance factors
    this.updateHeight(x);
    this.updateHeight(y);
    x.balanceFactor = this.getBalance(x);
    y.balanceFactor = this.getBalance(y);

    this.steps.push({
      description: `Left rotation completed. New root of subtree: ${y.value}`,
      treeType: 'avl',
      root: this.cloneTree(this.root, y.id, 'highlighted'),
      operation: `Rotation`,
      operations: { ...this.operations }
    });

    return y;
  }

  private getHeight(node: AVLNode | undefined): number {
    return node ? node.height : 0;
  }

  private updateHeight(node: AVLNode): void {
    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }

  private getBalance(node: AVLNode): number {
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  private cloneTree(node: AVLNode | undefined, highlightId?: string, highlightType?: string): AVLNode | undefined {
    if (!node) return undefined;

    const cloned: AVLNode = {
      id: node.id,
      value: node.value,
      height: node.height,
      balanceFactor: node.balanceFactor,
      isHighlighted: highlightId === node.id && (highlightType === 'highlighted' || highlightType === 'found'),
      isComparing: highlightId === node.id && highlightType === 'comparing',
      isNew: highlightId === node.id && highlightType === 'new',
      isDeleted: highlightId === node.id && highlightType === 'deleting',
      left: this.cloneTree(node.left, highlightId, highlightType),
      right: this.cloneTree(node.right, highlightId, highlightType)
    };

    return cloned;
  }
}

export function generateAVLSteps(operations: Array<{type: 'insert' | 'delete' | 'search', value: number}>): VisualizationStep[] {
  const avl = new AVLTree();
  const allSteps: VisualizationStep[] = [];

  // Initial state
  allSteps.push({
    description: 'AVL Tree: Self-balancing BST. Maintains |balance factor| ≤ 1 for all nodes through rotations.',
    data: [],
    highlighted: [],
    comparing: [],
    operations: { comparisons: 0, swaps: 0 },
    visualizationType: 'tree',
    treeData: {
      root: undefined,
      treeType: 'avl',
      operation: 'Initialize'
    }
  });

  operations.forEach(op => {
    let treeSteps: TreeVisualizationStep[] = [];
    
    switch (op.type) {
      case 'insert':
        treeSteps = avl.insert(op.value);
        break;
      // TODO: Implement delete and search for AVL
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
          treeType: 'avl',
          operation: treeStep.operation || ''
        }
      });
    });
  });

  return allSteps;
}