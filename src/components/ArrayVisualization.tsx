'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { VisualizationStep } from '@/types/visualization';

interface ArrayVisualizationProps {
  step: VisualizationStep;
  width?: number;
  height?: number;
}

export default function ArrayVisualization({ 
  step, 
  width = 800, 
  height = 400 
}: ArrayVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !step.data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 20, bottom: 60, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3
      .scaleBand()
      .domain(d3.range(step.data.length).map(String))
      .range([0, innerWidth])
      .padding(0.1);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(step.data) || 100])
      .range([innerHeight, 0]);

    // Color function
    const getBarColor = (index: number) => {
      if (step.sorted?.includes(index)) return '#10b981'; // green for sorted
      if (step.swapped?.includes(index)) return '#ef4444'; // red for swapped
      if (step.comparing?.includes(index)) return '#f59e0b'; // yellow for comparing
      if (step.highlighted?.includes(index)) return '#3b82f6'; // blue for highlighted
      return '#6b7280'; // gray for default
    };

    // Bars
    g.selectAll(".bar")
      .data(step.data)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d, i) => xScale(String(i)) || 0)
      .attr("y", d => yScale(d))
      .attr("width", xScale.bandwidth())
      .attr("height", d => innerHeight - yScale(d))
      .attr("fill", (d, i) => getBarColor(i))
      .attr("stroke", "white")
      .attr("stroke-width", 1)
      .attr("rx", 2);

    // Value labels on bars
    g.selectAll(".value-label")
      .data(step.data)
      .enter()
      .append("text")
      .attr("class", "value-label")
      .attr("x", (d, i) => (xScale(String(i)) || 0) + xScale.bandwidth() / 2)
      .attr("y", d => yScale(d) - 5)
      .attr("text-anchor", "middle")
      .attr("fill", "#374151")
      .attr("font-size", "12px")
      .text(d => d);

    // Index labels
    g.selectAll(".index-label")
      .data(step.data)
      .enter()
      .append("text")
      .attr("class", "index-label")
      .attr("x", (d, i) => (xScale(String(i)) || 0) + xScale.bandwidth() / 2)
      .attr("y", innerHeight + 20)
      .attr("text-anchor", "middle")
      .attr("fill", "#6b7280")
      .attr("font-size", "10px")
      .text((d, i) => i);

  }, [step, width, height]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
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
          <div className="w-4 h-4 bg-gray-500 rounded mr-2"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
          <span>Highlighted</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
          <span>Comparing</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
          <span>Swapped</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
}