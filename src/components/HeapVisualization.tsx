'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { HeapNode } from '@/types/visualization';

interface HeapVisualizationProps {
  nodes: HeapNode[];
  width?: number;
  height?: number;
}

export default function HeapVisualization({ 
  nodes, 
  width = 800, 
  height = 500 
}: HeapVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !nodes.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Calculate positions for heap nodes
    const levels = Math.floor(Math.log2(nodes.length)) + 1;
    const levelHeight = innerHeight / (levels + 1);
    
    // Position nodes in heap structure
    const positionedNodes = nodes.map((node, i) => {
      const level = Math.floor(Math.log2(i + 1));
      const positionInLevel = i - (Math.pow(2, level) - 1);
      const nodesInLevel = Math.pow(2, level);
      const levelWidth = innerWidth / (nodesInLevel + 1);
      
      return {
        ...node,
        x: (positionInLevel + 1) * levelWidth,
        y: (level + 1) * levelHeight,
        level: level
      };
    });

    // Draw edges first (so they appear behind nodes)
    positionedNodes.forEach((node, i) => {
      const leftChildIndex = 2 * i + 1;
      const rightChildIndex = 2 * i + 2;
      
      // Left child edge
      if (leftChildIndex < positionedNodes.length) {
        const child = positionedNodes[leftChildIndex];
        g.append("line")
          .attr("x1", node.x)
          .attr("y1", node.y)
          .attr("x2", child.x)
          .attr("y2", child.y)
          .attr("stroke", "#94a3b8")
          .attr("stroke-width", 2)
          .attr("opacity", 0.7);
      }
      
      // Right child edge
      if (rightChildIndex < positionedNodes.length) {
        const child = positionedNodes[rightChildIndex];
        g.append("line")
          .attr("x1", node.x)
          .attr("y1", node.y)
          .attr("x2", child.x)
          .attr("y2", child.y)
          .attr("stroke", "#94a3b8")
          .attr("stroke-width", 2)
          .attr("opacity", 0.7);
      }
    });

    // Draw nodes
    const nodeGroups = g.selectAll(".heap-node")
      .data(positionedNodes)
      .enter()
      .append("g")
      .attr("class", "heap-node")
      .attr("transform", d => `translate(${d.x},${d.y})`);

    // Node circles
    nodeGroups
      .append("circle")
      .attr("r", 25)
      .attr("fill", d => {
        if (d.isComparing) return "#f59e0b"; // yellow
        if (d.isHighlighted) return "#3b82f6"; // blue
        if (d.isRoot) return "#10b981"; // green
        return "#6b7280"; // gray
      })
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2);

    // Node values
    nodeGroups
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("fill", "white")
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .text(d => d.value);

    // Node indices (small labels)
    nodeGroups
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "3em")
      .attr("fill", "#64748b")
      .attr("font-size", "10px")
      .text(d => `[${d.index}]`);

  }, [nodes, width, height]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Heap Structure</h3>
        <p className="text-sm text-gray-600">
          Binary tree representation of the heap. Parent-child relationships are shown with lines.
        </p>
      </div>
      
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="w-full"
        viewBox={`0 0 ${width} ${height}`}
      />
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-500 rounded-full mr-2"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
          <span>Root/Max</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
          <span>Highlighted</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
          <span>Comparing</span>
        </div>
      </div>
    </div>
  );
}