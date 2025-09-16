'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { BaseTreeNode, AVLNode, RBNode, BTreeNode } from '@/types/trees';

interface TreeVisualizationProps {
  root?: BaseTreeNode;
  treeType: 'bst' | 'avl' | 'rb' | 'splay' | 'btree' | 'heap' | 'treap' | 'trie';
  width?: number;
  height?: number;
  operation?: string;
}

export default function TreeVisualization({ 
  root, 
  treeType,
  width = 800, 
  height = 600,
  operation 
}: TreeVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !root) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 50, right: 50, bottom: 50, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Create D3 hierarchy
    const hierarchy = d3.hierarchy(root, (d: any) => {
      if (treeType === 'btree') {
        return (d as BTreeNode).children || null;
      }
      return [d.left, d.right].filter(Boolean);
    });

    // Create tree layout
    const treeLayout = d3.tree<BaseTreeNode>()
      .size([innerWidth, innerHeight * 0.8]);

    treeLayout(hierarchy);

    // Draw links first (so they appear behind nodes)
    const links = hierarchy.links();
    
    g.selectAll(".link")
      .data(links)
      .enter()
      .append("path")
      .attr("class", "link")
      .attr("d", (d3.linkVertical() as any)
        .x((d: any) => d.x)
        .y((d: any) => d.y))
      .attr("fill", "none")
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 2)
      .attr("opacity", 0.7);

    // Draw nodes
    const nodes = hierarchy.descendants();
    
    const nodeGroups = g.selectAll(".node")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "node")
      .attr("transform", (d: any) => `translate(${d.x},${d.y})`);

    // Node styling based on tree type
    if (treeType === 'btree') {
      drawBTreeNodes(nodeGroups);
    } else {
      drawStandardTreeNodes(nodeGroups, treeType);
    }

    // Add operation indicator if provided
    if (operation) {
      g.append("text")
        .attr("x", innerWidth / 2)
        .attr("y", -20)
        .attr("text-anchor", "middle")
        .attr("fill", "#374151")
        .attr("font-size", "14px")
        .attr("font-weight", "bold")
        .text(`Operation: ${operation}`);
    }


  }, [root, treeType, width, height, operation]);

  function drawBTreeNodes(nodeGroups: any) {
    nodeGroups.each(function(d: any) {
      const group = d3.select(this);
      const node = d.data as BTreeNode;
      const keyCount = node.keys.length;
      const nodeWidth = Math.max(60, keyCount * 40 + 20);
      const nodeHeight = 40;

      // Node background
      group.append("rect")
        .attr("x", -nodeWidth / 2)
        .attr("y", -nodeHeight / 2)
        .attr("width", nodeWidth)
        .attr("height", nodeHeight)
        .attr("rx", 5)
        .attr("fill", node.isHighlighted ? "#3b82f6" : node.isFull ? "#f59e0b" : "#e5e7eb")
        .attr("stroke", "#374151")
        .attr("stroke-width", 2);

      // Key separators
      for (let i = 1; i < keyCount; i++) {
        group.append("line")
          .attr("x1", -nodeWidth / 2 + i * (nodeWidth / keyCount))
          .attr("y1", -nodeHeight / 2)
          .attr("x2", -nodeWidth / 2 + i * (nodeWidth / keyCount))
          .attr("y2", nodeHeight / 2)
          .attr("stroke", "#374151")
          .attr("stroke-width", 1);
      }

      // Keys
      node.keys.forEach((key, index) => {
        group.append("text")
          .attr("x", -nodeWidth / 2 + (index + 0.5) * (nodeWidth / keyCount))
          .attr("y", 5)
          .attr("text-anchor", "middle")
          .attr("fill", "#374151")
          .attr("font-size", "12px")
          .attr("font-weight", "bold")
          .text(key);
      });
    });
  }

  function drawStandardTreeNodes(nodeGroups: any, type: string) {
    // Standard circular nodes
    nodeGroups
      .append("circle")
      .attr("r", 20)
      .attr("fill", (d: any) => getNodeColor(d.data, type))
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2);

    // Node values
    nodeGroups
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("fill", "white")
      .attr("font-size", "12px")
      .attr("font-weight", "bold")
      .text((d: any) => d.data.value);

    // Additional annotations based on tree type
    if (type === 'avl') {
      nodeGroups
        .append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "2.5em")
        .attr("fill", "#6b7280")
        .attr("font-size", "10px")
        .text((d: any) => {
          const node = d.data as AVLNode;
          return `h:${node.height} bf:${node.balanceFactor}`;
        });
    }

    if (type === 'rb') {
      // Add color indicators for Red-Black trees
      nodeGroups
        .append("circle")
        .attr("r", 25)
        .attr("fill", "none")
        .attr("stroke", (d: any) => {
          const node = d.data as RBNode;
          return node.color === 'red' ? "#ef4444" : "#374151";
        })
        .attr("stroke-width", 3);
    }

    if (type === 'treap') {
      // Show priority for treap
      nodeGroups
        .append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "-2em")
        .attr("fill", "#7c3aed")
        .attr("font-size", "10px")
        .attr("font-weight", "bold")
        .text((d: any) => `p:${d.data.priority}`);
    }
  }

  function getNodeColor(node: BaseTreeNode, type: string): string {
    if (node.isHighlighted) return "#3b82f6"; // blue
    if (node.isComparing) return "#f59e0b"; // yellow
    if (node.isNew) return "#10b981"; // green
    if (node.isDeleted) return "#ef4444"; // red

    switch (type) {
      case 'rb':
        return (node as RBNode).color === 'red' ? "#fca5a5" : "#374151";
      case 'avl':
        const avlNode = node as AVLNode;
        return Math.abs(avlNode.balanceFactor) > 1 ? "#f59e0b" : "#6b7280";
      case 'splay':
        return "#7c3aed"; // purple for splay trees
      case 'treap':
        return "#06b6d4"; // cyan for treaps
      default:
        return "#6b7280"; // gray for BST
    }
  }

  const getTreeTypeName = (type: string) => {
    switch (type) {
      case 'bst': return 'Binary Search Tree';
      case 'avl': return 'AVL Tree';
      case 'rb': return 'Red-Black Tree';
      case 'splay': return 'Splay Tree';
      case 'btree': return 'B-Tree';
      case 'heap': return 'Binary Heap';
      case 'treap': return 'Treap';
      case 'trie': return 'Trie';
      default: return 'Tree';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {getTreeTypeName(treeType)}
        </h3>
        <p className="text-sm text-gray-600">
          Interactive tree structure visualization with specialized annotations.
        </p>
      </div>
      
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="w-full"
        viewBox={`0 0 ${width} ${height}`}
      />
      
      {/* Tree-specific legends */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-500 rounded-full mr-2"></div>
          <span>Normal Node</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
          <span>Highlighted</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
          <span>Comparing</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
          <span>New/Inserted</span>
        </div>
        {treeType === 'rb' && (
          <>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-300 rounded-full mr-2 border-2 border-red-500"></div>
              <span>Red Node</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gray-700 rounded-full mr-2"></div>
              <span>Black Node</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}