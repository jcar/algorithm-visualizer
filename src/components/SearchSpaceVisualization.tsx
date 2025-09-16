'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { SearchSpaceInfo } from '@/types/visualization';

interface SearchSpaceVisualizationProps {
  data: number[];
  searchSpace: SearchSpaceInfo;
  target?: number;
  width?: number;
  height?: number;
}

export default function SearchSpaceVisualization({ 
  data,
  searchSpace,
  target,
  width = 800, 
  height = 400
}: SearchSpaceVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 40, bottom: 80, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Create scales
    const xScale = d3.scaleBand()
      .domain(d3.range(data.length).map(String))
      .range([0, innerWidth])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data) || 100])
      .range([innerHeight, 0]);

    // Draw eliminated areas first (so they appear behind)
    searchSpace.eliminatedIndices.forEach(index => {
      g.append("rect")
        .attr("x", xScale(String(index)) || 0)
        .attr("y", 0)
        .attr("width", xScale.bandwidth())
        .attr("height", innerHeight)
        .attr("fill", "#fca5a5")
        .attr("opacity", 0.3);
    });

    // Draw active search space
    if (searchSpace.currentRange.start <= searchSpace.currentRange.end) {
      const searchWidth = (searchSpace.currentRange.end - searchSpace.currentRange.start + 1) * (xScale.bandwidth() + xScale.step() * xScale.paddingInner());
      g.append("rect")
        .attr("x", xScale(String(searchSpace.currentRange.start)) || 0)
        .attr("y", 0)
        .attr("width", searchWidth)
        .attr("height", innerHeight)
        .attr("fill", "#93c5fd")
        .attr("opacity", 0.2)
        .attr("stroke", "#3b82f6")
        .attr("stroke-width", 2)
        .attr("stroke-dasharray", "5,5");
    }

    // Draw bars
    data.forEach((value, index) => {
      const isEliminated = searchSpace.eliminatedIndices.includes(index);
      const isCurrentProbe = index === searchSpace.currentProbe;
      const isInSearchSpace = index >= searchSpace.currentRange.start && index <= searchSpace.currentRange.end && !isEliminated;
      
      let color = '#6b7280'; // default gray
      if (isEliminated) color = '#ef4444'; // red
      else if (isCurrentProbe) color = '#f59e0b'; // yellow
      else if (isInSearchSpace) color = '#3b82f6'; // blue
      
      g.append("rect")
        .attr("x", xScale(String(index)) || 0)
        .attr("y", yScale(value))
        .attr("width", xScale.bandwidth())
        .attr("height", innerHeight - yScale(value))
        .attr("fill", color)
        .attr("stroke", "white")
        .attr("stroke-width", 1);

      // Value labels
      g.append("text")
        .attr("x", (xScale(String(index)) || 0) + xScale.bandwidth() / 2)
        .attr("y", yScale(value) - 5)
        .attr("text-anchor", "middle")
        .attr("fill", "#374151")
        .attr("font-size", "11px")
        .text(value);

      // Index labels
      g.append("text")
        .attr("x", (xScale(String(index)) || 0) + xScale.bandwidth() / 2)
        .attr("y", innerHeight + 15)
        .attr("text-anchor", "middle")
        .attr("fill", "#6b7280")
        .attr("font-size", "10px")
        .text(index);
    });

    // Draw search space indicators
    if (searchSpace.currentRange.start <= searchSpace.currentRange.end) {
      // Left boundary
      g.append("line")
        .attr("x1", xScale(String(searchSpace.currentRange.start)) || 0)
        .attr("y1", -10)
        .attr("x2", xScale(String(searchSpace.currentRange.start)) || 0)
        .attr("y2", -30)
        .attr("stroke", "#059669")
        .attr("stroke-width", 3);
        
      g.append("text")
        .attr("x", xScale(String(searchSpace.currentRange.start)) || 0)
        .attr("y", -35)
        .attr("text-anchor", "middle")
        .attr("fill", "#059669")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text("L");

      // Right boundary
      const rightX = (xScale(String(searchSpace.currentRange.end)) || 0) + xScale.bandwidth();
      g.append("line")
        .attr("x1", rightX)
        .attr("y1", -10)
        .attr("x2", rightX)
        .attr("y2", -30)
        .attr("stroke", "#059669")
        .attr("stroke-width", 3);
        
      g.append("text")
        .attr("x", rightX)
        .attr("y", -35)
        .attr("text-anchor", "middle")
        .attr("fill", "#059669")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text("R");
    }

    // Draw current probe pointer
    if (searchSpace.currentProbe !== undefined && searchSpace.currentProbe >= 0) {
      const probeX = (xScale(String(searchSpace.currentProbe)) || 0) + xScale.bandwidth() / 2;
      g.append("line")
        .attr("x1", probeX)
        .attr("y1", -10)
        .attr("x2", probeX)
        .attr("y2", -30)
        .attr("stroke", "#f59e0b")
        .attr("stroke-width", 3);
        
      g.append("text")
        .attr("x", probeX)
        .attr("y", -35)
        .attr("text-anchor", "middle")
        .attr("fill", "#f59e0b")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text("P");
    }

    // Show target line if provided
    if (target !== undefined) {
      g.append("line")
        .attr("x1", 0)
        .attr("y1", yScale(target))
        .attr("x2", innerWidth)
        .attr("y2", yScale(target))
        .attr("stroke", "#dc2626")
        .attr("stroke-width", 2)
        .attr("stroke-dasharray", "3,3");
        
      g.append("text")
        .attr("x", innerWidth - 5)
        .attr("y", yScale(target) - 5)
        .attr("text-anchor", "end")
        .attr("fill", "#dc2626")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text(`Target: ${target}`);
    }

    // Show interpolation calculation if available
    if (searchSpace.interpolationCalc) {
      // Split the formula by → to show calculation steps
      const formulaParts = searchSpace.interpolationCalc.formula.split(' → ');
      
      formulaParts.forEach((part, index) => {
        g.append("text")
          .attr("x", innerWidth / 2)
          .attr("y", innerHeight + 30 + (index * 15))
          .attr("text-anchor", "middle")
          .attr("fill", index === 0 ? "#7c3aed" : "#059669")
          .attr("font-size", index === 0 ? "11px" : "10px")
          .attr("font-weight", index === formulaParts.length - 1 ? "bold" : "normal")
          .text(part);
      });
      
      // Show ratio information if available
      if (searchSpace.interpolationCalc.ratio !== undefined) {
        g.append("text")
          .attr("x", innerWidth / 2)
          .attr("y", innerHeight + 30 + (formulaParts.length * 15) + 10)
          .attr("text-anchor", "middle")
          .attr("fill", "#6b7280")
          .attr("font-size", "9px")
          .text(`Interpolation ratio: ${searchSpace.interpolationCalc.ratio.toFixed(3)}`);
      }
    }

  }, [data, searchSpace, target, width, height]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Search Space Visualization</h3>
        <p className="text-sm text-gray-600">
          Blue area: active search space. Red areas: eliminated. Yellow: current probe position.
          {searchSpace.interpolationCalc && (
            <span className="block mt-1 text-purple-600 font-medium">
              Interpolation formula calculations shown below the chart.
            </span>
          )}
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
          <span>Active Search Space</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
          <span>Eliminated</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
          <span>Current Probe</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>L/R Boundaries</span>
        </div>
        {searchSpace.interpolationCalc && (
          <div className="flex items-center">
            <div className="w-4 h-4 bg-purple-500 rounded mr-2"></div>
            <span>Interpolation Formula</span>
          </div>
        )}
      </div>
    </div>
  );
}