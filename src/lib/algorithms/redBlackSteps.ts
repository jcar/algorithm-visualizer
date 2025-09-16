import { VisualizationStep } from '@/types/visualization';
import { RBNode, TreeVisualizationStep } from '@/types/trees';

class RedBlackTree {
  root: RBNode | undefined;
  steps: TreeVisualizationStep[] = [];
  operations = { comparisons: 0, rotations: 0, recolorings: 0 };

  insert(value: number): TreeVisualizationStep[] {
    this.steps = [];
    this.operations = { comparisons: 0, rotations: 0, recolorings: 0 };
    
    this.steps.push({
      description: `Red-Black Insert: Starting insertion of ${value}. Will maintain RB properties: 1) Root is black, 2) No red-red parent-child, 3) Same black-height on all paths.`,
      treeType: 'rb',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operations: { ...this.operations }
    });

    // Insert new node as red (BST insertion)
    this.root = this.insertNode(this.root, value);
    
    // Fix any RB violations
    this.root = this.fixInsertViolations(this.root, value);
    
    // Root must always be black
    if (this.root) {
      if (this.root.color === 'red') {
        this.root.color = 'black';
        this.operations.recolorings++;
        
        this.steps.push({
          description: `Recolored root to black to maintain RB property. Root must always be black.`,
          treeType: 'rb',
          root: this.cloneTree(this.root),
          operation: `Insert ${value}`,
          operations: { ...this.operations }
        });
      }
    }
    
    this.steps.push({
      description: `Red-Black Insert: Successfully inserted ${value}. All RB properties maintained.`,
      treeType: 'rb',
      root: this.cloneTree(this.root),
      operation: `Insert ${value}`,
      operationData: { inserted: value },
      operations: { ...this.operations }
    });

    return this.steps;
  }

  private insertNode(node: RBNode | undefined, value: number): RBNode {
    if (!node) {
      const newNode: RBNode = {
        id: `node-${value}`,
        value,
        color: 'red', // New nodes are always red
        isNew: true
      };
      
      this.steps.push({
        description: `Created new red node with value ${value}. New nodes start as red to minimize black-height changes.`,
        treeType: 'rb',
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
        treeType: 'rb',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.left = this.insertNode(node.left, value);
    } else if (value > node.value) {
      this.steps.push({
        description: `${value} > ${node.value}, inserting in right subtree`,
        treeType: 'rb',
        root: this.cloneTree(this.root, node.id, 'comparing'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      
      node.right = this.insertNode(node.right, value);
    } else {
      this.steps.push({
        description: `${value} already exists, no insertion needed`,
        treeType: 'rb',
        root: this.cloneTree(this.root, node.id, 'highlighted'),
        operation: `Insert ${value}`,
        operations: { ...this.operations }
      });
      return node;
    }

    return node;
  }

  private fixInsertViolations(root: RBNode | undefined, insertedValue: number): RBNode | undefined {
    if (!root) return undefined;
    
    // Find the inserted node and check for violations
    const insertedNode = this.findNode(root, insertedValue);
    if (!insertedNode || !insertedNode.parent) {
      return root; // No violations to fix
    }

    // Check if we have a red-red violation
    if (insertedNode.color === 'red' && insertedNode.parent.color === 'red') {
      this.steps.push({
        description: `Red-red violation detected! Node ${insertedValue} and its parent are both red. Need to fix this.`,
        treeType: 'rb',
        root: this.cloneTree(root, insertedNode.id, 'highlighted'),
        operation: `Insert ${insertedValue}`,
        operations: { ...this.operations }
      });

      return this.fixRedRedViolation(root, insertedNode);
    }

    return root;
  }

  private fixRedRedViolation(root: RBNode, violatingNode: RBNode): RBNode {
    const parent = violatingNode.parent!;
    const grandparent = parent.parent;
    
    if (!grandparent) return root;

    // Determine uncle
    const uncle = (grandparent.left === parent) ? grandparent.right : grandparent.left;
    
    if (uncle && uncle.color === 'red') {
      // Case 1: Uncle is red - Recolor
      this.steps.push({
        description: `Uncle is red. Recoloring: parent and uncle to black, grandparent to red.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Recolor`,
        operations: { ...this.operations }
      });

      parent.color = 'black';
      uncle.color = 'black';
      if (grandparent !== root) {
        grandparent.color = 'red';
      }
      
      this.operations.recolorings += 3;
      
      this.steps.push({
        description: `Recoloring complete. May need to fix violations higher up the tree.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Recolor`,
        operations: { ...this.operations }
      });

      // Recursively fix violations up the tree
      if (grandparent !== root && grandparent.parent && grandparent.parent.color === 'red') {
        return this.fixRedRedViolation(root, grandparent);
      }
    } else {
      // Case 2: Uncle is black or null - Rotate
      this.steps.push({
        description: `Uncle is black/null. Need rotations to fix red-red violation.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Rotate`,
        operations: { ...this.operations }
      });

      return this.handleRotationCases(root, violatingNode, parent, grandparent);
    }

    return root;
  }

  private handleRotationCases(root: RBNode, node: RBNode, parent: RBNode, grandparent: RBNode): RBNode {
    // Left-Left case
    if (parent === grandparent.left && node === parent.left) {
      this.steps.push({
        description: `Left-Left case: Right rotation on grandparent, then recolor.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Rotate LL`,
        operations: { ...this.operations }
      });
      
      const newSubtreeRoot = this.rightRotate(grandparent);
      newSubtreeRoot.color = 'black';
      newSubtreeRoot.right!.color = 'red';
      this.operations.recolorings += 2;
      
      if (grandparent === root) {
        return newSubtreeRoot;
      }
    }
    // Right-Right case
    else if (parent === grandparent.right && node === parent.right) {
      this.steps.push({
        description: `Right-Right case: Left rotation on grandparent, then recolor.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Rotate RR`,
        operations: { ...this.operations }
      });
      
      const newSubtreeRoot = this.leftRotate(grandparent);
      newSubtreeRoot.color = 'black';
      newSubtreeRoot.left!.color = 'red';
      this.operations.recolorings += 2;
      
      if (grandparent === root) {
        return newSubtreeRoot;
      }
    }
    // Left-Right case
    else if (parent === grandparent.left && node === parent.right) {
      this.steps.push({
        description: `Left-Right case: Left rotation on parent, then right rotation on grandparent.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Rotate LR`,
        operations: { ...this.operations }
      });
      
      grandparent.left = this.leftRotate(parent);
      const newSubtreeRoot = this.rightRotate(grandparent);
      newSubtreeRoot.color = 'black';
      newSubtreeRoot.right!.color = 'red';
      this.operations.recolorings += 2;
      
      if (grandparent === root) {
        return newSubtreeRoot;
      }
    }
    // Right-Left case
    else if (parent === grandparent.right && node === parent.left) {
      this.steps.push({
        description: `Right-Left case: Right rotation on parent, then left rotation on grandparent.`,
        treeType: 'rb',
        root: this.cloneTree(root),
        operation: `Rotate RL`,
        operations: { ...this.operations }
      });
      
      grandparent.right = this.rightRotate(parent);
      const newSubtreeRoot = this.leftRotate(grandparent);
      newSubtreeRoot.color = 'black';
      newSubtreeRoot.left!.color = 'red';
      this.operations.recolorings += 2;
      
      if (grandparent === root) {
        return newSubtreeRoot;
      }
    }

    return root;
  }

  private rightRotate(y: RBNode): RBNode {
    const x = y.left!;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    this.operations.rotations++;

    this.steps.push({
      description: `Right rotation completed. New subtree root: ${x.value}`,
      treeType: 'rb',
      root: this.cloneTree(this.root, x.id, 'highlighted'),
      operation: `Rotation`,
      operations: { ...this.operations }
    });

    return x;
  }

  private leftRotate(x: RBNode): RBNode {
    const y = x.right!;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    this.operations.rotations++;

    this.steps.push({
      description: `Left rotation completed. New subtree root: ${y.value}`,
      treeType: 'rb',
      root: this.cloneTree(this.root, y.id, 'highlighted'),
      operation: `Rotation`,
      operations: { ...this.operations }
    });

    return y;
  }

  private findNode(node: RBNode | undefined, value: number): RBNode | undefined {
    if (!node || node.value === value) return node;
    if (value < node.value) return this.findNode(node.left, value);
    return this.findNode(node.right, value);
  }

  private cloneTree(node: RBNode | undefined, highlightId?: string, highlightType?: string): RBNode | undefined {
    if (!node) return undefined;

    const cloned: RBNode = {
      id: node.id,
      value: node.value,
      color: node.color,
      isHighlighted: highlightId === node.id && (highlightType === 'highlighted' || highlightType === 'found'),
      isComparing: highlightId === node.id && highlightType === 'comparing',
      isNew: highlightId === node.id && highlightType === 'new',
      isDeleted: highlightId === node.id && highlightType === 'deleting',
      left: this.cloneTree(node.left, highlightId, highlightType),
      right: this.cloneTree(node.right, highlightId, highlightType)
    };

    // Set parent references
    if (cloned.left) cloned.left.parent = cloned;
    if (cloned.right) cloned.right.parent = cloned;

    return cloned;
  }
}

export function generateRedBlackSteps(operations: Array<{type: 'insert' | 'delete' | 'search', value: number}>): VisualizationStep[] {
  const rbTree = new RedBlackTree();
  const allSteps: VisualizationStep[] = [];

  // Initial state
  allSteps.push({
    description: 'Red-Black Tree: Self-balancing BST with color properties ensuring O(log n) operations.',
    data: [],
    highlighted: [],
    comparing: [],
    operations: { comparisons: 0, swaps: 0 },
    visualizationType: 'tree',
    treeData: {
      root: undefined,
      treeType: 'rb',
      operation: 'Initialize'
    }
  });

  operations.forEach(op => {
    let treeSteps: TreeVisualizationStep[] = [];
    
    switch (op.type) {
      case 'insert':
        treeSteps = rbTree.insert(op.value);
        break;
      // TODO: Implement delete and search for Red-Black tree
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
          swaps: (treeStep.operations.rotations || 0) + (treeStep.operations.recolorings || 0)
        },
        visualizationType: 'tree',
        treeData: {
          root: treeStep.root,
          treeType: 'rb',
          operation: treeStep.operation || ''
        }
      });
    });
  });

  return allSteps;
}