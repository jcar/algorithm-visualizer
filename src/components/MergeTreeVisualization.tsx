'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { MergeNode } from '@/types/visualization';

interface MergeTreeVisualizationProps {
  mergeTree: MergeNode;
  width?: number;
  height?: number;
}

export default function MergeTreeVisualization({ 
  mergeTree, 
  width = 800, 
  height = 600 
}: MergeTreeVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !mergeTree) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Calculate tree layout
    const root = d3.hierarchy(mergeTree, d => d.left && d.right ? [d.left, d.right] : null);
    const treeLayout = d3.tree<MergeNode>()
      .size([innerWidth, innerHeight * 0.8]);

    treeLayout(root);

    // Draw edges first (so they appear behind nodes)
    const links = root.links();
    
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
    const nodes = root.descendants();
    
    const nodeGroups = g.selectAll(".node")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "node")
      .attr("transform", d => `translate(${d.x},${d.y})`);

    // Node backgrounds
    nodeGroups
      .append("rect")
      .attr("x", d => -d.data.data.length * 6)
      .attr("y", -15)
      .attr("width", d => d.data.data.length * 12)
      .attr("height", 30)
      .attr("rx", 5)
      .attr("fill", d => {
        if (d.data.isComplete) return "#10b981"; // green for completed merges
        if (d.data.isMerging) return "#f59e0b"; // yellow for currently merging
        if (d.data.level === 0) return "#3b82f6"; // blue for leaf nodes
        return "#6b7280"; // gray for internal nodes
      })
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2)
      .attr("opacity", 0.8);

    // Array elements within nodes
    nodeGroups.each(function(d) {
      const group = d3.select(this);
      const data = d.data.data;
      
      data.forEach((value: number, index: number) => {
        group.append("text")
          .attr("x", (index - data.length / 2 + 0.5) * 12)
          .attr("y", 4)
          .attr("text-anchor", "middle")
          .attr("fill", "white")
          .attr("font-size", "10px")
          .attr("font-weight", "bold")
          .text(value);
      });
    });

    // Level labels
    const levels = Array.from(new Set(nodes.map(d => d.data.level)));
    levels.forEach(level => {
      g.append("text")
        .attr("x", -30)
        .attr("y", nodes.find(d => d.data.level === level)?.y || 0)
        .attr("text-anchor", "middle")
        .attr("fill", "#6b7280")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text(`L${level}`);
    });

    // Merge indicators for active merging
    nodeGroups
      .filter(d => Boolean(d.data.isMerging))
      .append("text")
      .attr("x", 0)
      .attr("y", 45)
      .attr("text-anchor", "middle")
      .attr("fill", "#f59e0b")
      .attr("font-size", "12px")
      .attr("font-weight", "bold")
      .text("MERGING");

  }, [mergeTree, width, height]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Merge Sort Tree</h3>
        <p className="text-sm text-gray-600">
          Divide-and-conquer visualization showing recursive splits and merging process.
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
          <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
          <span>Original Subarrays</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-500 rounded mr-2"></div>
          <span>Split Nodes</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
          <span>Currently Merging</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>Merge Complete</span>
        </div>
      </div>
    </div>
  );
}